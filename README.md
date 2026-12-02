# The IAM Lab Platform

Official corporate platform, technical publications showcase, and content management application for **The IAM Lab** (`theiamlab.com`), an international Identity and Access Management (IAM) consulting and education organisation operating from the United Kingdom, Nigeria, and online worldwide.

Engineered and maintained by **MUJTEKNIFY LIMITED**.

---

## Core Capabilities

### Public Website
- **Homepage (`/`)**: Hero overview, interactive horizontal **Platforms We Work With** showcase (Microsoft Entra ID, Active Directory, Okta, SailPoint, Saviynt, CyberArk), six-pillar service overview, Enterprise Capabilities, Professional Mentorship Pathways, Selar Books showcase, Talent & Partnerships, Operating Principles, and direct contact routes.
- **For Organisations (`/for-organisations`)**: Scoped IAM strategy and assessments, identity governance, Joiner-Mover-Leaver (JML) lifecycle automation with PowerShell and Microsoft Graph, access management (SSO/MFA/Conditional Access), privileged access management, and agentic AI operations.
- **For Professionals (`/for-professionals`)**: Structured training and mentorship tracks including IAM Analyst Mentorship, Coaching & Interview Preparation, and the IAM Architect Pathway.
- **Books & Technical Guides (`/books`)**: Scenario-led digital publications integrated with the official bookstore (`https://selar.com/m/TheIAMLab`), featuring reader adoption stats and practitioner reviews.
- **Talent & Partnerships (`/talent-and-partnerships`)**: IAM workforce recruitment intake and strategic vendor/consultancy collaboration routes.
- **About (`/about`)**: Practitioner mission, vision, operating principles, industries supported, and international remote delivery footprint.
- **Contact (`/contact`)**: Validated enquiry form with category routing, optional Google reCAPTCHA (v2/v3) protection, PostgreSQL persistence, SMTP email notifications, and direct communication channels.
- **Legal (`/privacy`, `/terms`, `/cookies`)**: Privacy Notice, Terms and Refund Policy, and Cookie Notice.

### Enterprise Content & Enquiry Console (`/admin`)
- Built on **Payload CMS 3.x** with PostgreSQL-backed media storage, Website Pages section management, Global Site Settings (brand logos, navigation menu, phone/WhatsApp contacts, social media channels, Selar store URL, and reCAPTCHA configuration), Client Enquiries communication desk with SMTP replies, and internal Notification Centre.

---

## Technology Stack

- **Framework**: Next.js (App Router, Turbopack)
- **Language**: TypeScript & React
- **Styling & Motion**: Tailwind CSS, Framer Motion, Lucide Icons
- **CMS & API**: Payload CMS 3.x (`@payloadcms/next`, `@payloadcms/db-postgres`, `@payloadcms/richtext-lexical`)
- **Database**: PostgreSQL (Supabase pooled connection)
- **Email & Security**: Nodemailer (SMTP) & Google reCAPTCHA v2/v3 verification
- **Hosting**: Vercel (Production deployment from `main`)

---

## Local Development

```bash
npm install
npm run dev
```

Ensure `.env.local` is configured based on `.env.example` with `DATABASE_URI`, `PAYLOAD_SECRET`, `SMTP_*`, and `RECAPTCHA_SECRET_KEY`.

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
node scripts/audit-images.mjs
npm run build
```

### Database Utility Scripts

- `scripts/migrate-schema.mjs` — Synchronizes schema columns, enums, and settings defaults.
- `scripts/seed-pages.mjs` — Seeds published page documents.
- `scripts/seed-media.mjs` — Registers brand image assets into the CMS media collection.
- `scripts/seed-site-settings.mjs` — Seeds baseline global site settings.
