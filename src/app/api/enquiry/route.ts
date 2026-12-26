import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import {
  ALLOWED_UPLOAD_TYPES,
  MAX_UPLOAD_FILE_BYTES,
  MAX_UPLOAD_FILES,
  enquirySchema,
} from "@/lib/enquiry-schema";
import {
  appendLeadToGoogleSheet,
  getSheetsIntegrationStatus,
} from "@/lib/google-sheets";

// In-memory idempotency guard & basic per-IP throttling for single-instance protection
// (Replace with Redis/KV in multi-region high-volume production if required.)
const processedKeys = new Map<string, number>();
const ipHits = new Map<string, { count: number; resetAt: number }>();

function cleanupCaches(now: number) {
  for (const [k, ts] of processedKeys.entries()) {
    if (now - ts > 1000 * 60 * 30) processedKeys.delete(k);
  }
  for (const [ip, entry] of ipHits.entries()) {
    if (now > entry.resetAt) ipHits.delete(ip);
  }
}

export async function GET() {
  const status = getSheetsIntegrationStatus();
  return NextResponse.json({
    service: "Arise Green Solutions Enquiry API",
    googleSheetsConfigured: status.configured,
    mode: status.mode,
  });
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  cleanupCaches(now);

  // Basic rate limit: 10 submissions per IP per 10 minutes
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const hit = ipHits.get(ip);
  if (hit && now < hit.resetAt && hit.count >= 10) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many enquiries sent from this connection. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }
  if (!hit || now >= hit.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + 1000 * 60 * 10 });
  } else {
    hit.count += 1;
  }

  let rawPayload: unknown;
  let uploadedFiles: File[] = [];

  const contentType = request.headers.get("content-type") || "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const payloadStr = formData.get("payload");
      if (typeof payloadStr !== "string") {
        return NextResponse.json(
          { ok: false, message: "Missing enquiry payload." },
          { status: 400 }
        );
      }
      rawPayload = JSON.parse(payloadStr);
      uploadedFiles = formData
        .getAll("files")
        .filter((entry): entry is File => entry instanceof File && entry.size > 0);
    } else {
      rawPayload = await request.json();
    }
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload format." },
      { status: 400 }
    );
  }

  // Validate fields via Zod
  const parsed = enquirySchema.safeParse(rawPayload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Bot & spam heuristics (honeypot + minimum human interaction time)
  if (data.honeypot && data.honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected by spam filter." },
      { status: 400 }
    );
  }
  if (data.formOpenedAt && now - data.formOpenedAt < 1800) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment to review your details before submitting." },
      { status: 429 }
    );
  }

  // Duplicate submission guard
  if (data.idempotencyKey && processedKeys.has(data.idempotencyKey)) {
    return NextResponse.json(
      {
        ok: false,
        message: "This enquiry has already been submitted. Refresh the page if you wish to send a new enquiry.",
      },
      { status: 409 }
    );
  }

  // Validate attached files
  if (uploadedFiles.length > MAX_UPLOAD_FILES) {
    return NextResponse.json(
      { ok: false, message: `Maximum ${MAX_UPLOAD_FILES} files allowed.` },
      { status: 400 }
    );
  }
  for (const file of uploadedFiles) {
    if (!ALLOWED_UPLOAD_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
      return NextResponse.json(
        { ok: false, message: `Unsupported file type: ${file.name}` },
        { status: 400 }
      );
    }
    if (file.size > MAX_UPLOAD_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, message: `File exceeds 5 MB limit: ${file.name}` },
        { status: 400 }
      );
    }
  }

  // Check Google Sheets configuration BEFORE claiming success
  const sheetsStatus = getSheetsIntegrationStatus();
  if (!sheetsStatus.configured) {
    return NextResponse.json(
      {
        ok: false,
        code: "SHEETS_NOT_CONFIGURED",
        message:
          "Your enquiry passed all validations, however live Google Sheets storage is not yet configured on this server. No false confirmation has been issued — add the required environment variables (see SETUP.md) to activate live lead storage.",
        missingVars: sheetsStatus.missingVars,
      },
      { status: 503 }
    );
  }

  const submissionId = `AGS-${now.toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  // Upload attachments if Vercel Blob token is configured; otherwise note filenames safely
  const uploadedLinks: string[] = [];
  if (uploadedFiles.length > 0) {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      for (const file of uploadedFiles) {
        try {
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
          const blob = await put(
            `enquiries/${submissionId}/${safeName}`,
            file,
            { access: "public" }
          );
          uploadedLinks.push(blob.url);
        } catch (err) {
          console.error("[Enquiry Upload Error]", submissionId, err);
        }
      }
    } else {
      uploadedLinks.push(
        ...uploadedFiles.map(
          (f) => `[Pending storage config] ${f.name} (${Math.round(f.size / 1024)} KB)`
        )
      );
    }
  }

  try {
    await appendLeadToGoogleSheet(data, uploadedLinks, submissionId);
    if (data.idempotencyKey) {
      processedKeys.set(data.idempotencyKey, now);
    }
    return NextResponse.json({
      ok: true,
      submissionId,
      message:
        "Thank you for contacting Arise Green Solutions. Your enquiry has been received and securely logged for our team to review.",
    });
  } catch (error) {
    console.error("[Google Sheets Append Error]", submissionId, error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not store your enquiry due to a server configuration issue. Please try again later or reach out directly via email.",
      },
      { status: 502 }
    );
  }
}
