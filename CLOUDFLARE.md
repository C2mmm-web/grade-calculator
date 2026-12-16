# Cloudflare Pages

Production URL https://grade-calculator-dha.pages.dev/

The production branch is cloudflare-release in C2mmm-web/grade-calculator. Pages automatically publishes lite/website from the repository root without a build command. Other branches have automatic preview builds disabled.

Before pushing, run node --test check.cjs from lite with the eight catalogues present. Check the licence files, version markers, service worker and all school searches. After publishing compare the deployed commit, version.json and the home page with and without query parameters. Verify every school JSON file loads with a JSON content type.

Retain the old Netlify site for recovery. Local browser storage is separate by origin. Export each university on the old origin, back up any existing destination records, and import into the matching university on the new origin. Import replaces that university's records. Never commit user backups.
