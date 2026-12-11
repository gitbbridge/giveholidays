# Hotel partnerships verification — 2026-12-10

Canonical source: C:\Users\inboxblake\development\CAL\Giveholidays.com
Branch: codex/development
Implementation commit: ee018b09e28f8dc10055d8841117ea67301a2ff7
Baseline: f346cd80e8b23d754f3b2ecf8feaa0125ebd8844

## Scope

Expanded the public hotel partnership page using the owner's supplied copy. Added /hotel-partnerships to the client and production server route list; retained /hotel-partners. Updated canonical metadata and sitemap. New page styles are scoped. Existing shared header/footer, homepage, public inquiry component/API, private agreements, authentication and databases were not modified.

Calls to action: Become a Supplier Partner, Contact Our Contracting Team and Complete Supplier Rate Agreement lead to the existing inquiry form. Discover How It Works leads to the six-step process. Existing explanation of contact review/private invitations is retained above the form. No public agreement access is introduced.

## Executed checks

- npm run build: passed public/private Vite builds, frontend/backend TypeScript compilation and private-boundary scan.
- Targeted ESLint on src/PartnershipPage.tsx, src/partnership-copy.ts and src/App.tsx: passed.
- git diff --check: passed.
- node --import tsx --test tests/inquiries.test.ts: all 8 passed, using isolated test storage/transport.
- Browser at local preview: all supplied sections and FAQs render; inquiry CTA reaches #supplier-inquiry and the existing form is present; no captured console errors.
- Browser mobile viewport 390x844: heading renders, no horizontal overflow, /hotel-partners alias works and canonical URL is https://giveholidays.com/hotel-partnerships. Restored viewport afterward.

## Limits and release state

No real inquiry was submitted from the browser, no production data was touched and no email was sent. No staging or production deployment occurred. Live service/form receipt requires staging verification before release. Production release requires owner approval of the exact release under AGENTS.md. Existing untracked Itineraries/ was preserved and excluded.


## Supplier agreement destination — 2026-12-10

Implementation commit: 071899aeb60f8498ee1abde3fa000e057bd4657d. Complete Supplier Rate Agreement now links to https://partner.giveholidays.com/give-holidays-supplier-agreement-form. Verified the rendered browser link, TypeScript check and whitespace check. This supersedes the earlier inquiry-anchor destination for this button only. Production deployment remains pending exact-release approval.



## Supplier inquiry wording — 2026-12-10

Implementation commit: 10cf678c5b6839a2ad95c256c36f2be0ebdca99a. Replaced the three portal-invitation paragraphs above the public inquiry form with a short invitation to provide details for a contracting-team follow-up, or use Complete Supplier Rate Agreement above to submit proposed terms. Rendered copy verified in local browser; git diff --check passed. Copy-only change; no automated tests added or repeated. Supersedes the previous introduction text. Production publication remains pending.



## Supplier partner button — 2026-12-10

Implementation commit: 1a5604c1ff94feda3003dd3b2fb072dbfe39b1a5. Become a Supplier Partner now links to https://partner.giveholidays.com/give-holidays-supplier-agreement-form, matching Complete Supplier Rate Agreement. Verified the rendered browser href and git diff --check. This supersedes the previous inquiry-anchor destination for the hero supplier CTA. Production deployment remains pending.


## Production deployment verified — 2026-12-10

Owner authorization: user requested push, then explicitly requested deployment of the pushed release.
Deployed application SHA: 7ed2292dc842f28b26a5ecb4954507b071b79199.
Official remote codex/development was verified synchronized at this SHA before packaging.
Artifact SHA-256: 13a6392a08769839fa7d95b6b6ad2d1d4cd2331b79a64e99de68cb08db65dfb0.
Staging public bundle archive SHA-256: 191dbbc8010db1fc774bc38725e6055f3c881a72c4e7f6f7d894c6be689c2f92.

- Built both frontends/backend and passed private-boundary scan from the canonical checkout.
- Packaging used the existing packager with its status check scoped to tracked files in an ignored helper: the unrelated untracked Itineraries/ folder was preserved and excluded from all release paths. No application source/deployment checkout was created elsewhere.
- Uploaded only release artifacts to the existing server. Installed locked production dependencies in new SHA-named release directories, preserving persistent configuration/data/private storage.
- Isolated staging readiness and both public partnership routes passed. Browser verified exact heading, both agreement destinations, updated inquiry text and no captured console errors.
- Production current symlink atomically switched after staging passed. Previous target retained in /root/giveholidays-launch-backup/pre-partnership-production-release.txt. Automatic rollback was prepared but not needed.
- Production HTTPS /api/ready reports exact SHA and ready=true; /, /hotel-partnerships, /hotel-partners, /admin-entry and /privacy-policy return 200. Anonymous /cara, /admin and /api/private/me remain 401. Both application services are active.
- Live browser confirmed expanded heading, both supplier agreement URLs, existing inquiry form, no TEST MODE banner and no horizontal overflow.
- No real submissions, external mail, agreement actions, database migrations, production data tests, DNS changes or TLS changes occurred.

Production URL: https://giveholidays.com/hotel-partnerships.
Previous production release retained: 9b89d7d34afda4d3d295421d9016163f1a1e6a01.
This deployment supersedes prior pending-release notes above. Post-deployment documentation commits do not change the deployed application SHA.
