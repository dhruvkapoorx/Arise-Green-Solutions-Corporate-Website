# Arise Green Solutions — Setup & Launch Guide

This Next.js + TypeScript + Tailwind CSS + GSAP + Framer Motion codebase is production-ready and honestly configured so **no fake credentials, fake metrics, fake certificates, or fake form success messages** are shipped.

---

## 1. Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

To verify TypeScript and production bundling:

```bash
npm run typecheck
npm run build
```

---

## 2. Google Sheets Lead Integration (Required for Live Form Storage)

The `/api/enquiry` route validates every submission with Zod, screens bots (honeypot, interaction timing, IP rate limiting, duplicate `idempotencyKey`), neutralises spreadsheet formula injection, and appends a row to Google Sheets with these exact 21 columns:

`Submission ID | Date | Time | Full Name | Organisation | Designation | Phone | Email | City | State | Material Category | Product Type | Quantity | Unit | Condition | Service Required | Frequency | Description | Uploaded File Links | Preferred Contact Method | Lead Status`

Default Lead Status: **`New`**.

Until live credentials are added, submitting the form returns an honest `503 SHEETS_NOT_CONFIGURED` notice rather than faking success.

### Option A — Google Sheets API (Recommended)
1. Create a Google Sheet with a tab named `Leads`.
2. In **Google Cloud Console**, enable the **Google Sheets API** and create a **Service Account**.
3. Generate a JSON key for that Service Account.
4. Share your Google Sheet with the Service Account email address as **Editor**.
5. Copy `.env.example` to `.env.local` (and add the same variables in Vercel Project Settings):
   - `GOOGLE_SHEETS_SPREADSHEET_ID`
   - `GOOGLE_SHEETS_TAB_NAME=Leads`
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` (keep `\n` escaped in one line)

### Option B — Google Apps Script Webhook (Alternative)
1. Inside your Google Sheet, go to **Extensions → Apps Script** and deploy a Web App accepting `POST` JSON `{ secret, headers, row }`.
2. Set:
   - `GOOGLE_APPS_SCRIPT_WEBHOOK_URL`
   - `GOOGLE_APPS_SCRIPT_SECRET`

---

## 3. File Uploads Storage

The Business Enquiry Form accepts up to **5 files** (`JPG`, `PNG`, `WebP`, `PDF`, `DOCX`, `XLSX`, max **5 MB each**).
- Add **`BLOB_READ_WRITE_TOKEN`** (from Vercel Blob) to persist uploaded files and write their public URLs into the Google Sheet.
- Without `BLOB_READ_WRITE_TOKEN`, file metadata is logged safely as `[Pending storage config] filename (KB)` without dropping the enquiry.

---

## 4. Company Info & Pre-Launch Checklist (Action Required)

Update these values in `src/lib/site-data.ts` before publishing publicly:

- [ ] **Primary Business Email:** Confirm whether `rsboxmanufacturing@outlook.com` is the final public inbox.
- [ ] **Secondary Email:** Confirm whether `malikdanish.8376@gmail.com` should remain hidden or displayed publicly.
- [ ] **Phone Number:** Replace `[ADD VERIFIED BUSINESS NUMBER]`.
- [ ] **WhatsApp Number:** Replace `[ADD VERIFIED WHATSAPP NUMBER]` and wire the live `https://wa.me/...` link.
- [ ] **Registered / Office Address:** Replace `[ADD VERIFIED REGISTERED / OFFICE ADDRESS]` and embed a verified map only after confirmation.
- [ ] **Social Media URLs:** Add verified LinkedIn, Instagram, Facebook links.
- [ ] **Certifications (`COMPLIANCE_PLACEHOLDERS`):** Verify current validity, entity name, issuing authority, reference numbers and attach PDFs for IEC, LMPC, EPR and CPCB/SPCB (CTE, CTO & Authorisation).
- [ ] **Portfolio Projects (`PROJECTS_CMS`):** Replace or hide the three `[Sample Slot]` case studies before live production.
- [ ] **Logo:** Replace `src/components/BrandMark.tsx` with the finalised official logo asset if updated.
- [ ] **Legal Pages:** Have Privacy Policy and Terms & Conditions reviewed with entity jurisdiction details.

---

## 5. Deployment (Vercel)

1. Push this codebase to a GitHub repository.
2. Import the repository in **Vercel**.
3. Configure environment variables from `.env.example`.
4. Deploy — Next.js App Router, `sitemap.xml`, `robots.txt`, Open Graph tags and security headers are preconfigured in `next.config.ts`.
