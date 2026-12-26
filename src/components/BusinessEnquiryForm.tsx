"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Paperclip,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CONTACT_METHODS,
  ENQUIRY_CONDITIONS,
  ENQUIRY_FREQUENCIES,
  ENQUIRY_REQUIREMENTS,
  ENQUIRY_UNITS,
  MATERIAL_CATEGORIES,
} from "@/lib/site-data";
import {
  ALLOWED_UPLOAD_TYPES,
  MAX_UPLOAD_FILE_BYTES,
  MAX_UPLOAD_FILES,
} from "@/lib/enquiry-schema";

interface BusinessEnquiryFormProps {
  defaultRequirement?: string;
  defaultMaterial?: string;
}

interface SubmissionFeedback {
  type: "success" | "error" | "not_configured";
  message: string;
  submissionId?: string;
  missingVars?: string[];
}

export function BusinessEnquiryForm({
  defaultRequirement,
  defaultMaterial,
}: BusinessEnquiryFormProps) {
  const initialReq = ENQUIRY_REQUIREMENTS.includes(
    defaultRequirement as (typeof ENQUIRY_REQUIREMENTS)[number]
  )
    ? (defaultRequirement as (typeof ENQUIRY_REQUIREMENTS)[number])
    : "Collection";

  const initialMaterials =
    defaultMaterial &&
    MATERIAL_CATEGORIES.some((c) =>
      c.toLowerCase().includes(defaultMaterial.toLowerCase().split(" ")[0])
    )
      ? [
          MATERIAL_CATEGORIES.find((c) =>
            c.toLowerCase().includes(defaultMaterial.toLowerCase().split(" ")[0])
          )!,
        ]
      : [];

  const [formOpenedAt] = useState(() => Date.now());
  const [idempotencyKey, setIdempotencyKey] = useState(() =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `ags-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  );

  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [selectedMaterials, setSelectedMaterials] = useState<string[]>(initialMaterials);
  const [productType, setProductType] = useState(defaultMaterial || "");
  const [estimatedQuantity, setEstimatedQuantity] = useState("");
  const [unit, setUnit] = useState<(typeof ENQUIRY_UNITS)[number]>("KG");
  const [condition, setCondition] =
    useState<(typeof ENQUIRY_CONDITIONS)[number]>("Mixed Scrap");
  const [requirement, setRequirement] =
    useState<(typeof ENQUIRY_REQUIREMENTS)[number]>(initialReq);
  const [requirementOther, setRequirementOther] = useState("");
  const [frequency, setFrequency] =
    useState<(typeof ENQUIRY_FREQUENCIES)[number]>("One-Time");
  const [recurringCadence, setRecurringCadence] = useState("Quarterly");

  const [description, setDescription] = useState("");
  const [preferredContact, setPreferredContact] =
    useState<(typeof CONTACT_METHODS)[number]>("Email");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  const totalUploadMB = useMemo(
    () => (files.reduce((acc, f) => acc + f.size, 0) / (1024 * 1024)).toFixed(2),
    [files]
  );

  const toggleMaterial = (category: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
    if (fieldErrors.materialCategories) {
      setFieldErrors((prev) => ({ ...prev, materialCategories: "" }));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const incoming = Array.from(event.target.files ?? []);
    if (incoming.length === 0) return;

    const nextFiles = [...files];
    for (const file of incoming) {
      if (nextFiles.length >= MAX_UPLOAD_FILES) {
        setFileError(`Maximum ${MAX_UPLOAD_FILES} files can be attached per enquiry.`);
        break;
      }
      if (!ALLOWED_UPLOAD_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
        setFileError(
          `"${file.name}" is not a supported file type. Allowed: JPG, PNG, WebP, PDF, DOCX, XLSX.`
        );
        continue;
      }
      if (file.size > MAX_UPLOAD_FILE_BYTES) {
        setFileError(`"${file.name}" exceeds the 5 MB per-file limit.`);
        continue;
      }
      nextFiles.push(file);
    }
    setFiles(nextFiles);
    event.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setFileError("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);
    setFieldErrors({});

    const localErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) localErrors.fullName = "Full name is required.";
    if (organisation.trim().length < 2)
      localErrors.organisation = "Organisation name is required.";
    if (!/^[+]?[\d\s\-()]{7,20}$/.test(phone.trim()))
      localErrors.phone = "Enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      localErrors.email = "Enter a valid business email.";
    if (city.trim().length < 2) localErrors.city = "City is required.";
    if (state.trim().length < 2) localErrors.state = "State is required.";
    if (selectedMaterials.length === 0)
      localErrors.materialCategories = "Select at least one material category.";
    if (productType.trim().length < 2)
      localErrors.productType = "Specify the product or material type.";
    if (!Number.isFinite(Number(estimatedQuantity)) || Number(estimatedQuantity) <= 0)
      localErrors.estimatedQuantity = "Enter a positive quantity.";
    if (description.trim().length < 10)
      localErrors.description = "Please add at least 10 characters describing your enquiry.";
    if (!consent)
      localErrors.consent = "Please agree to the Privacy Policy to submit.";

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFeedback({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append(
        "payload",
        JSON.stringify({
          fullName,
          organisation,
          designation,
          phone,
          email,
          city,
          state,
          materialCategories: selectedMaterials,
          productType,
          estimatedQuantity,
          unit,
          condition,
          requirement,
          requirementOther,
          frequency,
          recurringCadence,
          description,
          preferredContact,
          consent,
          honeypot,
          formOpenedAt,
          idempotencyKey,
        })
      );

      for (const file of files) {
        formData.append("files", file);
      }

      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        ok?: boolean;
        submissionId?: string;
        code?: string;
        message?: string;
        missingVars?: string[];
        fieldErrors?: Record<string, string>;
      };

      if (response.ok && data.ok) {
        setFeedback({
          type: "success",
          submissionId: data.submissionId,
          message:
            data.message ||
            "Thank you. Your business enquiry has been securely recorded and our team will reach out shortly.",
        });
        setFullName("");
        setOrganisation("");
        setDesignation("");
        setPhone("");
        setEmail("");
        setCity("");
        setState("");
        setSelectedMaterials([]);
        setProductType("");
        setEstimatedQuantity("");
        setDescription("");
        setFiles([]);
        setConsent(false);
        setIdempotencyKey(
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `ags-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
        );
      } else if (data.code === "SHEETS_NOT_CONFIGURED") {
        setFeedback({
          type: "not_configured",
          message:
            data.message ||
            "The enquiry form validation passed, but live Google Sheets storage is not yet configured with production credentials on this server.",
          missingVars: data.missingVars,
        });
      } else {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFeedback({
          type: "error",
          message:
            data.message ||
            "Unable to submit your enquiry right now. Please try again or contact us directly.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        message: "A network error occurred while submitting. Please check your connection and retry.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (name: string) =>
    `w-full bg-ivory-pure border px-4 py-3 text-sm text-charcoal placeholder:text-muted/65 outline-none transition-colors ${
      fieldErrors[name]
        ? "border-red-700 focus:border-red-700"
        : "border-charcoal/18 focus:border-emerald"
    }`;

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-ivory-pure border border-charcoal/14 p-6 sm:p-10 space-y-10"
    >
      {/* Honeypot field for bot filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Leave blank</label>
        <input
          id="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* SECTION A */}
      <fieldset className="space-y-6">
        <legend className="flex items-center gap-3 pb-4 border-b border-charcoal/12 w-full">
          <span className="font-mono text-xs px-2 py-0.5 bg-forest text-ivory">A</span>
          <span className="font-display text-xl font-medium text-charcoal">
            Contact Information
          </span>
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rohan Mehta"
              className={inputClass("fullName")}
            />
            {fieldErrors.fullName && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="organisation" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Company / Organisation Name *
            </label>
            <input
              id="organisation"
              type="text"
              required
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="e.g. Acme Technologies Pvt. Ltd."
              className={inputClass("organisation")}
            />
            {fieldErrors.organisation && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.organisation}</p>
            )}
          </div>

          <div>
            <label htmlFor="designation" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Designation
            </label>
            <input
              id="designation"
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g. Procurement Manager"
              className={inputClass("designation")}
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Mobile Number *
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className={inputClass("phone")}
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.phone}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Business Email *
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={inputClass("email")}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="city" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              City *
            </label>
            <input
              id="city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Bengaluru"
              className={inputClass("city")}
            />
            {fieldErrors.city && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.city}</p>
            )}
          </div>

          <div>
            <label htmlFor="state" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              State *
            </label>
            <input
              id="state"
              type="text"
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="e.g. Karnataka"
              className={inputClass("state")}
            />
            {fieldErrors.state && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.state}</p>
            )}
          </div>
        </div>
      </fieldset>

      {/* SECTION B */}
      <fieldset className="space-y-6">
        <legend className="flex items-center gap-3 pb-4 border-b border-charcoal/12 w-full">
          <span className="font-mono text-xs px-2 py-0.5 bg-forest text-ivory">B</span>
          <span className="font-display text-xl font-medium text-charcoal">
            Material Information
          </span>
        </legend>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-3">
            E-Waste or Metal Category (Select all that apply) *
          </p>
          <div className="flex flex-wrap gap-2">
            {MATERIAL_CATEGORIES.map((category) => {
              const selected = selectedMaterials.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleMaterial(category)}
                  aria-pressed={selected}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    selected
                      ? "bg-forest text-ivory border-forest"
                      : "bg-ivory text-charcoal/85 border-charcoal/18 hover:border-emerald"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          {fieldErrors.materialCategories && (
            <p className="mt-2 text-xs text-red-700">{fieldErrors.materialCategories}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label htmlFor="productType" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Specific Product / Material Type *
            </label>
            <input
              id="productType"
              type="text"
              required
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              placeholder="e.g. Retired Dell laptops, copper power cables, server racks"
              className={inputClass("productType")}
            />
            {fieldErrors.productType && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.productType}</p>
            )}
          </div>

          <div>
            <label htmlFor="estimatedQuantity" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Estimated Quantity *
            </label>
            <input
              id="estimatedQuantity"
              type="number"
              min="0.1"
              step="any"
              required
              value={estimatedQuantity}
              onChange={(e) => setEstimatedQuantity(e.target.value)}
              placeholder="e.g. 500"
              className={inputClass("estimatedQuantity")}
            />
            {fieldErrors.estimatedQuantity && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.estimatedQuantity}</p>
            )}
          </div>

          <div>
            <label htmlFor="unit" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Measurement Unit *
            </label>
            <select
              id="unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as (typeof ENQUIRY_UNITS)[number])}
              className={inputClass("unit")}
            >
              {ENQUIRY_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="condition" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Material Condition *
            </label>
            <select
              id="condition"
              value={condition}
              onChange={(e) =>
                setCondition(e.target.value as (typeof ENQUIRY_CONDITIONS)[number])
              }
              className={inputClass("condition")}
            >
              {ENQUIRY_CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="requirement" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Service Requirement *
            </label>
            <select
              id="requirement"
              value={requirement}
              onChange={(e) =>
                setRequirement(e.target.value as (typeof ENQUIRY_REQUIREMENTS)[number])
              }
              className={inputClass("requirement")}
            >
              {ENQUIRY_REQUIREMENTS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {requirement === "Other" && (
            <div className="sm:col-span-2">
              <label htmlFor="requirementOther" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
                Please Specify Requirement
              </label>
              <input
                id="requirementOther"
                type="text"
                value={requirementOther}
                onChange={(e) => setRequirementOther(e.target.value)}
                placeholder="Describe the required service"
                className={inputClass("requirementOther")}
              />
            </div>
          )}

          <div>
            <p className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
              Frequency *
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ENQUIRY_FREQUENCIES.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`py-3 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                    frequency === f
                      ? "bg-forest text-ivory border-forest"
                      : "bg-ivory text-charcoal border-charcoal/18 hover:border-emerald"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {frequency === "Recurring" && (
            <div>
              <label htmlFor="recurringCadence" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
                Preferred Schedule
              </label>
              <select
                id="recurringCadence"
                value={recurringCadence}
                onChange={(e) => setRecurringCadence(e.target.value)}
                className={inputClass("recurringCadence")}
              >
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Annual">Annual</option>
                <option value="Custom">Custom Schedule</option>
              </select>
            </div>
          )}
        </div>
      </fieldset>

      {/* SECTION C */}
      <fieldset className="space-y-6">
        <legend className="flex items-center gap-3 pb-4 border-b border-charcoal/12 w-full">
          <span className="font-mono text-xs px-2 py-0.5 bg-forest text-ivory">C</span>
          <span className="font-display text-xl font-medium text-charcoal">
            Additional Details & Uploads
          </span>
        </legend>

        <div>
          <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
            Description of the Enquiry *
          </label>
          <textarea
            id="description"
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Share pickup timeline, site access notes, asset inventory details or partnership goals..."
            className={inputClass("description")}
          />
          {fieldErrors.description && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.description}</p>
          )}
        </div>

        {/* File Uploads */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="attachments" className="block text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85">
              Upload Photographs or Supporting Documents (Optional)
            </label>
            <span className="text-[11px] text-muted">
              Max {MAX_UPLOAD_FILES} files · 5 MB each
            </span>
          </div>

          <label
            htmlFor="attachments"
            className="flex flex-col sm:flex-row items-center justify-between gap-3 border border-dashed border-charcoal/30 bg-ivory p-5 cursor-pointer hover:border-emerald transition-colors"
          >
            <span className="flex items-center gap-3 text-sm text-charcoal/80">
              <Paperclip className="w-4 h-4 text-emerald shrink-0" />
              <span>Attach JPG, PNG, WebP, PDF, DOCX or XLSX files</span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-forest underline underline-offset-4">
              Choose Files
            </span>
            <input
              id="attachments"
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp,.pdf,.docx,.xlsx"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {fileError && (
            <p className="text-xs text-red-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {fileError}
            </p>
          )}

          {files.length > 0 && (
            <div className="space-y-2">
              {files.map((file, idx) => (
                <div
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 px-3.5 py-2 bg-ivory border border-charcoal/12 text-xs"
                >
                  <span className="truncate text-charcoal">{file.name}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-muted">
                      {(file.size / 1024).toFixed(0)} KB
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      aria-label={`Remove ${file.name}`}
                      className="text-charcoal/60 hover:text-red-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              <p className="text-[11px] text-muted">
                Total attached: {totalUploadMB} MB ({files.length}/{MAX_UPLOAD_FILES})
              </p>
            </div>
          )}
        </div>

        {/* Preferred Contact Method */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal/85 mb-2">
            Preferred Contact Method *
          </p>
          <div className="grid grid-cols-3 gap-2">
            {CONTACT_METHODS.map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setPreferredContact(method)}
                className={`py-3 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                  preferredContact === method
                    ? "bg-forest text-ivory border-forest"
                    : "bg-ivory text-charcoal border-charcoal/18 hover:border-emerald"
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-charcoal/80">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-forest shrink-0"
            />
            <span>
              I confirm the information provided is accurate and agree to the{" "}
              <Link
                href="/privacy-policy"
                className="text-emerald font-semibold underline underline-offset-2"
              >
                Privacy Policy
              </Link>{" "}
              regarding the processing of this business enquiry. *
            </span>
          </label>
          {fieldErrors.consent && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.consent}</p>
          )}
        </div>
      </fieldset>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`p-5 border text-sm leading-relaxed ${
            feedback.type === "success"
              ? "bg-emerald/10 border-emerald text-forest-deep"
              : feedback.type === "not_configured"
              ? "bg-copper/15 border-copper text-charcoal"
              : "bg-red-50 border-red-300 text-red-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <div className="space-y-2">
              <p className="font-medium">{feedback.message}</p>
              {feedback.submissionId && (
                <p className="font-mono text-xs">
                  Reference ID: <strong>{feedback.submissionId}</strong>
                </p>
              )}
              {feedback.missingVars && feedback.missingVars.length > 0 && (
                <p className="text-xs font-mono text-charcoal/80">
                  Required server env vars: {feedback.missingVars.join(", ")}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submit Bar */}
      <div className="pt-4 border-t border-charcoal/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-muted flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
          Protected against spam & formula injection. Confirmation appears only after confirmed storage.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-forest text-ivory px-8 py-4 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-emerald disabled:opacity-60 transition-colors cursor-pointer shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Business Enquiry
              <ArrowUpRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
