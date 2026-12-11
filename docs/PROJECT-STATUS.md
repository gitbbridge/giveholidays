# Project continuity — 2026-11-11

Canonical directory: C:\Users\inboxblake\development\CAL\Giveholidays.com
Official repository: https://github.com/gitbbridge/giveholidays
Development branch: codex/development. Current SHA: git rev-parse HEAD.
Production SHA: unknown; no deployment from this repository.

## Authorization and protected source

Blake approved infrastructure setup and reconfirmed the canonical directory. The public recreation was completed and visually verified before CARA implementation. Public checkpoint commit: 5cae05cd10ee4601cf2d3c491f75854b40948b79. Preserve its design and source wording. The original logo and screenshot remain unchanged, with checksums enforced. The owner-supplied source ZIP supplied the public components, exact Arial styles and original photos.

The approved CARA requirements are GiveHolidays_CARA_Approved_Requirements.txt in the project root, ignored because this repository is public. SHA-256: 663b573de30bb9a353d64cc05b251596737fcab0575534b34c6697e001ba9d1d. The later security update requires private invitations; earlier public CARA form instructions are superseded. Actual approved messages and clause checklist are prepared in ignored .local/private-content/cara.json. Do not publish them in Git, public bundles, static assets, screenshots or release archives.

## Implemented

Public site: faithful source port, responsive navigation, locally hosted original photos and unchanged logo, Gather relationship, public hotel inquiry, supplied legal routes, metadata/sitemap, independent form API and transactional notification outbox.

Private system: email-verified administrator allowlist (initial blake@giveholidays.com), cryptographically secure expiring single-use hotel invitations, email challenges, revocation, hashed server sessions, HttpOnly/SameSite cookies, CSRF/origin checks, role authorization, hotel isolation and forced database row-level policies. Private frontend assets are built separately and served only after authorization.

CARA: upload and guided online options; property/contact/room fields; all four seasonal rate structures with date ranges and room-specific values; allocations with explicit units; unavailable versus restricted dates and recurrence; booking, payment, cancellation, amenities and breakfast options; private approved messaging and proposed clauses; autosaved versioned drafts; editable review; immutable submission snapshots; branded proposal PDFs; no automatic signature/acceptance. Administrator review, invitation controls, notes, revision requests, statuses, private document/PDF downloads, contract export and audit records are implemented. Approval for signature/execution is blocked pending legal approval, and execution additionally requires scanned existing executed evidence plus explicit confirmation.

Security/operations: file signatures and size limits, private persistent storage, quarantine and ClamAV integration, encrypted notification jobs/retries, separate local test mailbox, transactional migrations, build privacy check, release packaging with exact SHA, readiness/version reporting, service/Nginx examples, backup and isolated restore scripts, rollback procedure.

## Verification and limits

See docs/verification/RESULTS.md. Local compile, lint, build, isolated security/SQL/notification tests, backup restore, browser public forms and a full private 12-step fictional proposal/PDF walkthrough were executed. Private evidence remains ignored in .local/verification. There is no production-ready or live claim.

The production PostgreSQL service/role/migrations, actual SMTP receipt, real malware scanner, staging domain/isolation, server backup restoration, FASTPANEL/Nginx/TLS, and DNS routing remain unverified. Legal review is not approved; LEGAL_REVIEW_APPROVED=false. Full audit reports development-tool minimatch advisories; production dependency audit is clean.

## Next task

Owner review of the website and portal preview; obtain authorized SSH/FASTPANEL access and SMTP details (requested asynchronously), inspect the existing destination, configure isolated staging and run external integration checks. Only after those pass should a concrete exact-SHA production release be proposed for approval. Do not change DNS or disable the old live site prematurely.

## Mail infrastructure update — 2026-11-11

SSH access verified. VPS mail certificate installed and admin@giveholidays.com created; existing blake mailbox preserved. TLS and SMTP/IMAP authentication passed without sending mail. Owner authorized full VPS MX migration, but Namecheap browser automation failed even after window restoration; DNS still routes inbound mail to Private Email. See verification/MAIL-INFRASTRUCTURE.md for completed checks, pending DNS records and rollback. Website/staging deployment remains pending; no repository release is live.

## Mail DNS migration completed — 2026-11-11

Supersedes the preceding browser blocker: owner opened Namecheap in the in-app browser. Custom MX now points to mail.giveholidays.com; VPS SPF, matching dkim selector and non-enforcing DMARC published. All records verified on both authoritative nameservers and 1.1.1.1. Existing VPS blake mailbox and historical Namecheap mail retained. End-to-end message delivery and historical mail migration remain pending. No website release deployed.

Mail delivery test: owner-authorized message reached blake@auctionintel.us and owner confirmed receipt. SMTP 587 TLS and unauthenticated relay rejection passed from local computer. Recipient is hosted on same VPS; external-provider delivery remains untested. Port 25 timed out from local computer; inbound reply not yet found. See mail verification report for exact scope and limits.

Return-path update: the owner's reply is now verified in admin@giveholidays.com INBOX, matching the original test Message-ID. Bidirectional mail test passed via authenticated SMTP and read-only IMAP. Roundcube UI not tested; off-server delivery remains unverified.

External Gmail test: Google's receiving MX accepted the owner-authorized test with 250 2.0.0 OK; Exim marked Completed. Inbox placement and Gmail return-path confirmation remain pending.

## Staging ready for exact release approval — 2026-11-11

https://staging.giveholidays.com runs release 1b4540fc1d3dbf310a17bcecad818d82b28fc465 with isolated PostgreSQL, private storage, redirected test email, TEST MODE and valid TLS. Local27 tests/build, staged public form/SMTP, admin/hotel OTP, invitation revocation, RLS/access boundaries, full proposal/PDF, actual scanned file upload/download, legal gate and real PostgreSQL backup/restore passed. See verification/STAGING-RELEASE.md for scope/limits and artifact checksum. Node/PostgreSQL/ClamAV installed. Production artifact prepared but not running; production database/apex/www routing unchanged. Await exact-SHA approval per AGENTS.md, then execute cutover and verify. No repository application release is live on apex yet.

Disk cleanup: safely recovered1.73 GB on VPS from old journals and caches; usage46%,10.8 GB available. Critical services and staging readiness verified. Local test folders preserved after policy blocked their deletion. Exact-release production approval still pending.

## LIVE — 2026-11-11

Owner approved and deployed application SHA1b4540fc1d3dbf310a17bcecad818d82b28fc465 at https://giveholidays.com. Apex/www trusted TLS, canonical redirects, correct release/readiness, public routes and anonymous private-access rejection verified; browser loads approved website without warning or test banner. Production uses separate database, roles, secrets and storage; no test fixtures. FASTPANEL certificate17 expires2027-02-09; forced DNS renewal currently needs fresh records or automation before expiry. Initial VPS backups saved; scheduled encrypted off-server backups and legal review pending. See verification/PRODUCTION-RELEASE.md for complete deployment, verification and rollback record. This supersedes earlier not-live/approval-pending statements.

## Hero logo alignment and invite confirmation — 2026-12-07

Owner requested the hero logo left-aligned immediately above Travel with Purpose. Moved the existing unchanged Brand image above the label and changed only hero-specific CSS to block layout with transparent PNG inset compensation, including mobile inset. Browser preview confirmed visible logo left edge aligns with pill/headline; production build and TypeScript passed. Also completed the previously requested Private invite sent message after a successful invitation API response; failures retain the error flow. Existing OTP field reset/focus fix remains included. No backend/schema or branding asset changes. Production deployment requires exact-release approval; staging verification follows. Unrelated untracked Itineraries/ directory preserved and excluded from release contents.

Staging update43c7e5f99cbba552cb98bd00dd05ef71a2ced688 verified: left-aligned hero logo above label, new vendor introduction, invitation success feedback, and prior OTP field reset/focus. All27 checks/tests and build passed; vendor copy/OTP transition browser-verified. Production unchanged pending exact-SHA approval. Supplied copy's standalone vendor-agreement download remains a documented dependency requiring approved document and implementation. See verification/INTERFACE-UPDATE.md. Untracked Itineraries/ preserved.

LIVE update2026-12-08: approved release43c7e5f99cbba552cb98bd00dd05ef71a2ced688 published and externally verified. Includes hero alignment, vendor introduction, OTP reset/focus/autofill and invitation confirmation. Previous production artifact retained; no migrations/configuration changes. Vendor-agreement download still requires approved document and implementation.

## Photography update — 2026-12-08

Release 9b89d7d34afda4d3d295421d9016163f1a1e6a01 replaces the four landing photos with the owner's supplied originals: spa hero, Moraine Lake About, beach villas Nonprofits, and reception terrace Travel Partners. Existing rounded frames preserved with cover cropping and descriptive alt text. Build, approved-asset checks and diff whitespace checks passed. Staging readiness reports this exact SHA; browser verified all four images loaded and checked hero/nonprofit/partner framing. Artifact SHA256: 66b9fecbadeadecb88d8b5c4efac8dd3b19c13af0cbf41977baa1695bb89386d. Production remains at 43c7e5f99cbba552cb98bd00dd05ef71a2ced688 pending exact-release approval. No schema/configuration changes. Unrelated untracked Itineraries/ preserved.

LIVE photography update — 2026-12-08: Owner approved release 9b89d7d34afda4d3d295421d9016163f1a1e6a01 with “please push and update.” Verified staging exact SHA and artifact checksum before deployment. Production switched atomically with previous release retained and rollback readiness guard. External HTTPS readiness reports the approved SHA; all four new photo URLs return 200, anonymous admin API returns 401, and live browser confirms updated hero within its rounded frame without TEST MODE. No database migrations or configuration changes. GitHub synchronized; untracked Itineraries/ preserved.

2026-12-08 asset addition: release 462b668a838a90ff7fecc13ed107f9165d976240 adds unchanged owner-supplied gh_logo.png and mya_ellis_headshot.png. Build passed. Files uploaded individually to existing staging public assets for direct preview; production unchanged pending exact-release approval. Untracked Itineraries/ preserved.

## Hotel partnerships expansion — 2026-12-10

Implemented owner-supplied public hospitality partnership copy at /hotel-partnerships; /hotel-partners remains supported. Existing branding, shared navigation/footer and inquiry API are preserved. All four calls to action navigate to the inquiry form or How It Works section; contract submissions continue through the private invitation workflow. Contracting contact is mya@giveholidays.com as supplied.

Implementation commit: ee018b09e28f8dc10055d8841117ea67301a2ff7 on codex/development. Full build/private-boundary check, targeted ESLint, diff whitespace checks and 8 inquiry tests passed. Browser verified desktop/mobile rendering, no horizontal overflow at 390px, existing URL alias, canonical URL, inquiry anchor, form presence and no browser console errors. Verification: docs/verification/HOTEL-PARTNERSHIPS-2026-12-10.md.

Local preview: http://127.0.0.1:5186/hotel-partnerships. Production/staging not deployed for this change; exact-release approval and staging/release verification remain pending. Unrelated untracked Itineraries/ remains untouched.


## Supplier agreement destination — 2026-12-10

Implementation commit: 071899aeb60f8498ee1abde3fa000e057bd4657d. Complete Supplier Rate Agreement now links to https://partner.giveholidays.com/give-holidays-supplier-agreement-form. Verified the rendered browser link, TypeScript check and whitespace check. This supersedes the earlier inquiry-anchor destination for this button only. Production deployment remains pending exact-release approval.



## Supplier inquiry wording — 2026-12-10

Implementation commit: 10cf678c5b6839a2ad95c256c36f2be0ebdca99a. Replaced the three portal-invitation paragraphs above the public inquiry form with a short invitation to provide details for a contracting-team follow-up, or use Complete Supplier Rate Agreement above to submit proposed terms. Rendered copy verified in local browser; git diff --check passed. Copy-only change; no automated tests added or repeated. Supersedes the previous introduction text. Production publication remains pending.



## Supplier partner button — 2026-12-10

Implementation commit: 1a5604c1ff94feda3003dd3b2fb072dbfe39b1a5. Become a Supplier Partner now links to https://partner.giveholidays.com/give-holidays-supplier-agreement-form, matching Complete Supplier Rate Agreement. Verified the rendered browser href and git diff --check. This supersedes the previous inquiry-anchor destination for the hero supplier CTA. Production deployment remains pending.


## LIVE hotel partnerships expansion — 2026-12-10

Owner authorized deployment of the pushed release. Production and staging now run 7ed2292dc842f28b26a5ecb4954507b071b79199. The expanded page is live at https://giveholidays.com/hotel-partnerships; /hotel-partners remains working. Both supplier agreement buttons link to https://partner.giveholidays.com/give-holidays-supplier-agreement-form. The shortened inquiry introduction is included.

Full production build/private-boundary scan passed. SHA-addressed artifact checksum verified before staging and production. Staging browser checks passed before production cutover. Production readiness reports the exact release; homepage, both partnership routes, admin entry and privacy route return 200. Anonymous private pages/APIs remain 401. Live browser confirmed content, both agreement URLs, contact-form presence, no test banner and no horizontal overflow. Prior production release 9b89d7d34afda4d3d295421d9016163f1a1e6a01 remains retained for rollback. No database migrations, production data writes, test inquiries, email, DNS or TLS changes were performed. This supersedes pending-deployment statements for this feature. Details: docs/verification/HOTEL-PARTNERSHIPS-2026-12-10.md.
