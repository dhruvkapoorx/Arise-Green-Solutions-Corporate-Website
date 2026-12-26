import { z } from "zod";
import {
  CONTACT_METHODS,
  ENQUIRY_CONDITIONS,
  ENQUIRY_FREQUENCIES,
  ENQUIRY_REQUIREMENTS,
  ENQUIRY_UNITS,
} from "./site-data";

export const MAX_UPLOAD_FILES = 5;
export const MAX_UPLOAD_FILE_BYTES = 5 * 1024 * 1024; // 5 MB per file
export const ALLOWED_UPLOAD_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
] as const;

const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  organisation: z.string().trim().min(2, "Please enter your company or organisation name.").max(160),
  designation: z.string().trim().max(100).optional().default(""),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid mobile or business phone number."),
  email: z.string().trim().email("Please enter a valid business email address.").max(160),
  city: z.string().trim().min(2, "Please enter your city.").max(80),
  state: z.string().trim().min(2, "Please enter your state.").max(80),

  materialCategories: z
    .array(z.string().trim().min(1))
    .min(1, "Select at least one e-waste or metal category.")
    .max(14),
  productType: z.string().trim().min(2, "Describe the specific product or material type.").max(200),
  estimatedQuantity: z
    .string()
    .trim()
    .refine(
      (val) => {
        const num = Number(val);
        return Number.isFinite(num) && num > 0;
      },
      { message: "Enter a valid positive quantity." }
    ),
  unit: z.enum(ENQUIRY_UNITS),
  condition: z.enum(ENQUIRY_CONDITIONS),
  requirement: z.enum(ENQUIRY_REQUIREMENTS),
  requirementOther: z.string().trim().max(160).optional().default(""),
  frequency: z.enum(ENQUIRY_FREQUENCIES),
  recurringCadence: z.string().trim().max(100).optional().default(""),

  description: z.string().trim().min(10, "Please share a brief enquiry summary (at least 10 characters).").max(2500),
  preferredContact: z.enum(CONTACT_METHODS),
  consent: z.literal(true, {
    message: "Please confirm you agree to our Privacy Policy before submitting.",
  }),

  // Spam protection fields
  honeypot: z.string().max(0).optional().default(""),
  formOpenedAt: z.number().optional(),
  idempotencyKey: z.string().trim().min(8).max(80).optional(),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export function sanitizeCell(value: string): string {
  // Neutralize spreadsheet formula injection (=, +, -, @, tab, CR)
  const trimmed = value.replace(/\r?\n/g, " ").trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}
