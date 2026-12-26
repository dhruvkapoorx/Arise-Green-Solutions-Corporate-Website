import { google } from "googleapis";
import { sanitizeCell, type EnquiryPayload } from "./enquiry-schema";

export const SHEET_HEADERS = [
  "Submission ID",
  "Date",
  "Time",
  "Full Name",
  "Organisation",
  "Designation",
  "Phone",
  "Email",
  "City",
  "State",
  "Material Category",
  "Product Type",
  "Quantity",
  "Unit",
  "Condition",
  "Service Required",
  "Frequency",
  "Description",
  "Uploaded File Links",
  "Preferred Contact Method",
  "Lead Status",
] as const;

export interface SheetsIntegrationStatus {
  configured: boolean;
  mode: "google-sheets-api" | "apps-script-webhook" | "unconfigured";
  missingVars: string[];
}

export function getSheetsIntegrationStatus(): SheetsIntegrationStatus {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;

  if (spreadsheetId && serviceEmail && privateKey) {
    return { configured: true, mode: "google-sheets-api", missingVars: [] };
  }

  if (appsScriptUrl) {
    return { configured: true, mode: "apps-script-webhook", missingVars: [] };
  }

  const missingVars: string[] = [];
  if (!spreadsheetId) missingVars.push("GOOGLE_SHEETS_SPREADSHEET_ID");
  if (!serviceEmail) missingVars.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  if (!privateKey) missingVars.push("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY");
  return { configured: false, mode: "unconfigured", missingVars };
}

export interface AppendLeadResult {
  submissionId: string;
  mode: "google-sheets-api" | "apps-script-webhook";
}

export async function appendLeadToGoogleSheet(
  payload: EnquiryPayload,
  uploadedLinks: string[],
  submissionId: string
): Promise<AppendLeadResult> {
  const status = getSheetsIntegrationStatus();
  if (!status.configured || status.mode === "unconfigured") {
    throw new Error(
      `Google Sheets integration is not configured yet. Missing environment variables: ${status.missingVars.join(", ")}`
    );
  }

  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const timeStr = now.toISOString().slice(11, 19) + " UTC";

  const serviceValue =
    payload.requirement === "Other" && payload.requirementOther
      ? `Other: ${payload.requirementOther}`
      : payload.requirement;

  const frequencyValue =
    payload.frequency === "Recurring" && payload.recurringCadence
      ? `Recurring (${payload.recurringCadence})`
      : payload.frequency;

  const rowValues = [
    submissionId,
    dateStr,
    timeStr,
    payload.fullName,
    payload.organisation,
    payload.designation || "",
    payload.phone,
    payload.email,
    payload.city,
    payload.state,
    payload.materialCategories.join(", "),
    payload.productType,
    payload.estimatedQuantity,
    payload.unit,
    payload.condition,
    serviceValue,
    frequencyValue,
    payload.description,
    uploadedLinks.length > 0 ? uploadedLinks.join(" | ") : "None",
    payload.preferredContact,
    "New",
  ].map(sanitizeCell);

  if (status.mode === "apps-script-webhook") {
    const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL!;
    const webhookSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET || "";
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: webhookSecret,
        headers: SHEET_HEADERS,
        row: rowValues,
      }),
    });

    if (!response.ok) {
      throw new Error(`Apps Script webhook responded with status ${response.status}.`);
    }
    const result = await response.json().catch(() => null);
if (!result?.ok) {
  throw new Error("Apps Script did not save the row.");
}

    return { submissionId, mode: "apps-script-webhook" };
  }

  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY!.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  const sheetName = process.env.GOOGLE_SHEETS_TAB_NAME || "Leads";

  // Ensure header row exists on row 1
  const existingHeader = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!A1:U1`,
  });

  if (!existingHeader.data.values || existingHeader.data.values.length === 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1:U1`,
      valueInputOption: "RAW",
      requestBody: {
        values: [Array.from(SHEET_HEADERS)],
      },
    });
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:U`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [rowValues],
    },
  });

  return { submissionId, mode: "google-sheets-api" };
}
