# Preview validation

Build 2.0.0, 15 December 2026. Production inspection found 1.5.5, matching the Lite HTML in commit 1762b7d except hosting markup. The original 13 checks passed before changes. The existing responsive panels, tabs, local storage, offline worker, exam simulator and JSON recovery were retained. No native downloads are part of this release.

## 2026 course inventory

Counts refer to the prepared local review archives. Each file identifies school and year once. Rows contain code, English title, credit value, level or career when found, and a source URL. A course page does not establish current availability at a specific campus. Coverage is partial throughout. No full catalogue or redistribution clearance is claimed. Bulk data is excluded from the public source branch.

| School | Searchable | With official credit data | With level or career | Source and gaps |
| --- | ---: | ---: | ---: | --- |
| Monash | 4,066 | 137 | 137 | [Sitemap](https://handbook.monash.edu/sitemap.xml) yielded 5,224 candidate codes. 3,929 other titles from the [legacy catalogue](https://github.com/monashcoding/TheBetterHandbookAPI) matched a 2026 code only. Title and credits need confirmation. |
| Melbourne | 0 | 0 | 0 | [Handbook](https://handbook.unimelb.edu.au/2026/subjects) returned access verification. Archived fee links did not supply usable data. All subjects missing. |
| Sydney | 430 | 430 | 0 | [18 source pages](syd.urls), mainly arts and education. 27 repeats and two rejected rows. Other faculties largely absent. |
| UNSW | 135 | 135 | 135 | [Sitemap](https://www.handbook.unsw.edu.au/sitemap.xml) yielded 5,977 candidates. Initial pages, predominantly postgraduate, and a programming course. |
| ANU | 499 | 499 | 499 | [Course search](https://programsandcourses.anu.edu.au/) returned a total of 500 across 50 pages. One invalid entry rejected. This result window cannot establish whole-catalogue coverage. |
| UQ | 1,708 | 1,708 | 1,708 | [Course search](https://programs-courses.uq.edu.au/) across 28 subject queries. 249 duplicates and 667 rejected candidates, including missing 2026 offer links. Other subject areas missing. |
| UWA | 2,557 | 2,557 | 0 | [2026 non-award fee list](https://www.fees.uwa.edu.au/Browse/UnitFee?courseCode=0008N&feeType=DNA&feeYear=2026). Other courses and academic levels unverified. |
| Adelaide | 111 | 111 | 111 | [Course sitemap](https://adelaide.edu.au/sitemap.xml) yielded 8,684 unversioned candidates. Only the first subset with 2026 metadata was processed. Candidate count does not equal the current catalogue size. |

Page-by-page collection of the large inventories stopped before completion. Missing rows do not imply discontinued courses. Course level and career are separate concepts. A career label alone cannot establish a Monash year weight. No credit values were assigned from typical loads. Subject-table URLs may resolve to a newer offering. Check the year before relying on a link. Individual destination URLs have not all been opened.

## Verification

From the lite directory in the prepared source package run the following commands. Python Playwright and Chromium are test-only dependencies. Set CHROMIUM to a custom browser executable when needed.

```sh
node --test check.cjs
python -m pip install playwright
python -m playwright install chromium
python browser.py
```

26 Node tests passed with the prepared databases. Tests cover formulas, boundaries, unequal credits, GPA profiles, invalid input, raw marks, empty and zero results, excess weights, catalogues, backup schema, deletion, locale, sliders and simulated network and worker behavior. [Official examples](RULES.md) reproduced include Monash GPA 229.8 / 78 = 2.946, Melbourne WAM 77.2 and Adelaide transition GPA 198 / 42 displayed as 4.71. Other cases include synthetic calculation inputs. The tests do not certify policy interpretation.

Chromium passed the local browser script. It used a 375 pixel viewport on all eight profiles and 768 and 1280 pixels for Monash navigation and width checks. It exercised the picker, scoped persistence, legacy storage fixture, FIT1045 search, manual entry, editing, deletion, unit target, exam import with blank exam weight, forecasts, language and theme controls, JSON export and restore, update check and parameterized entry. No page exceptions occurred. Physical devices, Safari, Firefox, assistive technologies, real accounts, simultaneous editing, interrupted upgrades and production rollout were not tested.

## Local data and recovery

The first Monash initialization copies grade.calculator.v1 into grade.go8.mon only if the destination is absent. The old key remains intact. A tagged backup must match the selected school. Legacy untagged backups are accepted for Monash only. The app validates structure and asks before replacing records. Old bundled catalogue caches are superseded by the local index. Reimport any custom CSV separately. Export each school separately. Language and theme are shared. Records are visible to anyone using the same origin and browser profile. Local storage has a quota. Keep a private backup before changing sites.

## Refresh procedure

Review site terms and access rules first. Use a fresh working copy per year. Keep each cache with its original URL ordering. Review the Sydney URL list, UQ subject prefixes and UWA fee-year availability before running. The Melbourne adapter requires a permitted source and has no active collector. Scripts use Python 3.10+ and curl. Stop on access restrictions. Inspect results before distribution.

```sh
python refresh.py 2026
python collect.py 2026
python extra.py 2026
python assemble.py 2026
```

The first step builds sitemap lists and downloads the UWA fee table. The second can take many hours and resumes cached pages. The third reads selected tables and subject searches. The last assembles the available subset and reports counts, rejections, duplicates and conflicts. A separately licensed legacy code,title CSV can be supplied as mon.csv to reproduce the fallback. Keep historical data in separate working directories. Update the year in the UI and catalogue cache key, then increment the HTML, worker and version markers together. The scripts are partial collectors. No complete clean-room rerun was performed.

## Release gate

Keep the preview off the production origin pending current UWA verification, exceptional and historical grading review, course coverage and permission checks, and production migration testing. Verify the new build in staging before switching the existing Netlify site. Ordinary and parameterized navigation prefer the same network homepage, with cached assets used when offline. A disconnected client cannot obtain a new deployment. A successful update check compares the same origin only.
