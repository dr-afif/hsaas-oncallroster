# HSAAS On-Call Roster changelog

This history is reconstructed from Git commits reachable from `gh-pages`.
The older version numbers below are recorded milestones in the repository.
They do not establish when each hosting provider published the changes.

## 2.5.0 (December 7, 2026)

- Compact header on Home, Contacts, and Files, with theme-aware HSAAS artwork and an account card for sign-in details, app version, creator credit, and logout.
- Restored Home department shortcuts. The pills follow the visible roster card as the user scrolls.
- Home search matches full department names, and phone and WhatsApp actions have accessible names.
- All three account cards read the release number from `version.js`.

## After 2.4.0 (changes without a new version label)

- Improved PWA install guidance, navigation startup, service-worker caching, and data-source indicators.
- Updated deployment configuration and Supabase environment handling.
- Fixed the Files loading overlay and empty-folder handling, restored its loader animation, and corrected the Contacts cache variable reference. The first Files patch was reverted before the replacement landed.
- References: [cache and navigation](https://github.com/dr-afif/hsaas-oncallroster/commit/b49eec4), [Files and Contacts replacement fix](https://github.com/dr-afif/hsaas-oncallroster/pull/4).

## 2.4.0 (May 22, 2026)

- Added a custom PWA installation experience and updated the manifest and cached assets.
- Reference: [6ce4dcb](https://github.com/dr-afif/hsaas-oncallroster/commit/6ce4dcb).

## 2.3.0 (May 11, 2026)

- Introduced the version bump utility and updated configuration, asset versions, and cache metadata.
- Reference: [f1275f4](https://github.com/dr-afif/hsaas-oncallroster/commit/f1275f4).

## 2.2.0 (May 8, 2026)

- Updated the cache version and added a user guide. Nearby changes introduced temporary access and improved the login, signup, and access-denied layouts on phones.
- Reference: [4ff06eb](https://github.com/dr-afif/hsaas-oncallroster/commit/4ff06eb).

## Earlier 2.0-era changes

- Recorded configuration and deployment fixes at 2.0.2, 2.0.3, and 2.0.4.
- Updated file previews, contact display, WhatsApp sharing, and role and shift labels.
- Added search clearing, department quick-jump pills, and back-to-top navigation in the April development history. Some of this UI changed again on later branch updates.
- References: [2.0.4 version bump](https://github.com/dr-afif/hsaas-oncallroster/commit/0aa9ba7), [quick-jump navigation](https://github.com/dr-afif/hsaas-oncallroster/commit/286eb58), [back-to-top and version display](https://github.com/dr-afif/hsaas-oncallroster/commit/768bc6b).
