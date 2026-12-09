# Interface update verification — 2026-12-07

Proposed application release43c7e5f99cbba552cb98bd00dd05ef71a2ced688, archive SHA2562f27f91def08c7d88329ea0d224314acfcadfe98982495ad7447817a2b8864ef. Remote development branch synchronized. Canonical source preserved; untracked Itineraries/ excluded from explicit release file list and untouched.

Changes: hero logo moved above Travel with Purpose and left-aligned using hero-specific CSS compensating transparent PNG inset; official asset unchanged. Success feedback for admin Send Private Invitation is Private invite sent after successful API response. Vendor partnership page includes owner's exact Become a Give Holidays Travel Partner heading and three supplied paragraphs. Retains prior committed verification field reset/focus fix and autocomplete=one-time-code; user explicitly chose code/browser autofill rather than Google sign-in. Browser/OS autofill availability is not guaranteed and no Gmail inbox-reading integration was added.

Merged remote9c0a506 destination photography without losing requested hero alignment or unrelated work. Tests: npm run check passed all27 tests, infrastructure/assets, TypeScript and lint. Production build/private boundary scan passed. No backend/schema changes.

Staging runs this SHA using isolated existing staging configuration. Browser verified vendor heading/copy and form; admin email-to-code transition yields empty input, active focus and one-time-code autocomplete. Hero browser preview verified visible logo aligned with pill/headline. Private invitation feedback inspected in source/build; no real supplier invitations sent. Screenshots remain private in .local/verification. No production database mutations or live release change.

Important content dependency: supplied vendor introduction promises download of current vendor agreement. No standalone approved vendor-agreement download currently exists; existing portal supports uploads, guided proposals, and generated proposal PDFs. Owner informed; approved source document and private download implementation still needed to fulfill that promise. Legal execution gate remains unchanged.

Production currently reports1b4540fc1d3dbf310a17bcecad818d82b28fc465. Await exact-release approval before switching to this prepared SHA. No migrations, DNS or Nginx changes needed. Retain current production artifact/pointer for rollback.

## Published — 2026-12-08

Owner approved the proposed release with “push.” Published43c7e5f99cbba552cb98bd00dd05ef71a2ced688 after confirming staging readiness and artifact SHA256. Installed locked runtime dependencies and atomically switched /srv/giveholidays/current, retaining previous pointer in root-only pre-interface-release.txt. Production restart/readiness passed. External HTTPS readiness reports exact SHA; served JavaScript contains new vendor heading, hero logo and OTP autofill attributes; anonymous admin API remains401. No database migration, DNS, TLS or Nginx change. Previous artifact retained for rollback. Standalone approved vendor-agreement download remains pending as disclosed. Untracked Itineraries/ preserved.
