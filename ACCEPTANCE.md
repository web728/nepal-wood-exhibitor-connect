# Pre-launch acceptance checklist
- Install dependencies, run unit tests, build and start; test on mobile and desktop.
- Seed admin; verify invalid login, throttling, logout and session expiry; test HTTPS cookies and reverse proxy.
- Create one shell and one bare exhibitor, verify duplicate email/stall rejection, sign in separately.
- Shell: fascia, no extras/power/branding, acknowledgement; verify ready. Add extras and power, verify prices and saved state after reload.
- Bare: power, fabricator, design upload, approval, change request, resubmission. Verify file download and cross-account access denial by changing IDs.
- Verify invalid file type/size and negative quantities rejected. Verify database persistence after server restart.
- Verify CSV opens correctly and formula-like company names are escaped. Test reminders.
- Resolve technical source conflicts, taxes, deposits, currency, full guidelines, branding inventory. Add password reset, audit trail, file scanning, automated notifications if required. Test backups and restore.
- Run dependency audit, security review, concurrency and load tests before production. No real data until passed.

V2 staging checks: create email-only account; verify welcome email and retry after SMTP failure; redeem link once, reject replay/expired link; verify two separate exhibitor accounts cannot access each other's requirements or files; save company details; assign stall; send selected and all-pending reminders, verify recipient isolation and failures; check Gmail sender and inbox delivery; verify unchanged design retains approval; verify new design resets approval. Test mobile and production HTTPS behind proxy. 

## V3 reports acceptance
- Admin downloads each of ten XLSX options; open in Excel and verify headers, filters, numeric amounts and nine master tabs.
- Confirm latest saved MongoDB values appear, missing declarations differ from no requirement, and shell/bare/pending filters are correct.
- Confirm exhibitor receives HTTP 403 for every report endpoint; logged-out requests receive 401.
- Confirm formula-like company names remain literal text, phone leading zeros survive, and empty database yields header-only sheets.
- Verify email onboarding, cross-account isolation and uploads on staging before live use.

## V4 guide acceptance
- Open all ten Important Information topics as both shell and bare exhibitors on mobile.
- Verify hotel, travel, courier, fabrication and freight contacts against the reference manual; confirm suspect email spellings and current availability.
- Organizer resolves conflicting height, possession, deposit threshold and tax before launch.
- Verify that payment instructions and any additional profile or vendor fields required by the organizer are collected before production use.
