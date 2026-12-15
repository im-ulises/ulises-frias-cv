# Private job workspace (MVP)

Route: /job-workspace. Not linked from the public navigation.

- Local-only, passphrase-protected encrypted vault (AES-GCM with per-save random IV, PBKDF2-SHA256 600,000 iterations).
- Explicit save/lock, encrypted backup and restore. Data is not synced or sent to a server. No password recovery. Local storage may be cleared; back up regularly.
- Import the existing XLSX Opportunities/Tracker sheet via CSV export (English or Spanish Company/Empresa header). Imported rows are Research, not verified. No personal opportunity list is committed.
- Track company, role, status, application and follow-up dates, contact, channel, visa, salary, description, notes and CV version. 150-application goal.
- CV builder uses documented profile evidence and the existing resume renderer for browser print/PDF. AI-assisted tailoring via a copyable prompt; manual review and edits. No API keys or autonomous submission. Outreach drafts are manual.
- Before merging/deploying: verify TypeScript/build, mobile and desktop print layout, backup round-trip, and configure Cloudflare Access to require owner identity for /job-workspace (including preview deployments as needed). Client vault encryption is not server-side authentication; noindex does not restrict access. No sensitive data should be embedded in assets.
- Test: create vault with 12+ char passphrase; add prospect; mark Applied and check follow-up; customize and preview CV; save and lock; unlock with correct password, reject wrong password; export backup; restore in clean browser; import quoted CSV. Check public portfolio and two base CVs remain unchanged.