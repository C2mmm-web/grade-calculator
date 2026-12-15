# Course data refresh for Grade Calculator

15 December 2026 | Review build for go8-preview

Only the seven requested school indexes change. The website still requests each school separately. No changes to the UI, formula code, storage keys or service worker. The old UI has a hard-coded 2026 label and static coverage notes. Use the year on each row and this report. Imported CSV catalogues and stale offline caches may take precedence over a new package.

## Results

| School | Prior | Gross additions | Prior missing | Unique | 2027 | 2026 fallback | Positive credits | 2027 reference |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Melbourne | 0 | 5231 | 0 | 5231 | 5173 | 58 | 100% | 5173 |
| Sydney | 430 | 5412 | 0 | 5842 | 5826 | 16 | 100% | 5870 |
| UNSW | 135 | 5073 | 3 | 5205 | 5053 | 152 | 100% | 5636 |
| ANU | 499 | 2581 | 0 | 3080 | 2959 | 121 | 100% | 2980 |
| UQ | 1708 | 1865 | 0 | 3573 | 3436 | 137 | 100% | 3441 |
| UWA | 2557 | 773 | 0 | 3330 | 3323 | 7 | 100% | 3377 |
| Adelaide | 111 | 8507 | 0 | 8618 | 8618 | 0 | 100% | 8684 |

The previous ZIP was unavailable. Earlier coverage was reconstructed from the preview collection scripts, API responses and sorted sitemap prefixes. Additions represent code differences from that reconstruction, not a byte comparison with the old archive. Total 34,879 unique school and code pairs. 34,388 dated 2027 and 491 dated 2026 only. 29,442 gross additions, three previously indexed UNSW codes unavailable and 29,439 net additions. Use the merge utility against the original directory to preserve earlier valid entries. Zero credits can be legitimate. They are recorded separately in quality files and excluded from this weighted-grade dataset. All searchable rows have positive numeric credits. This does not guarantee correctness or completeness.

## Coverage limits

- Melbourne. PickMySubjects supplies 5,173 records labelled 2027 out of 5,231 YAML files. Another 57 cite 2026. MAST20018 cites 2025 and also appears in the 2026 snapshot without a teaching period. The 2025 source is kept separately. The denominator here is the third-party 2027 set. No independent complete university list was accessible. The historic Unimelb-Helper file had 6,524 keys. Its historical data was not promoted to 2027.
- Sydney. Traversed the public faculty handbooks for both levels. Collected 1,873 or more pages. The reference counts distinct candidates in parsed credit tables. Prerequisite mentions are not evidence of a current course. Some links redirect, some cells lack usable credits and tables may be absent. Four codes had conflicting credits, including three zero versus positive discrepancies. The older planner database includes a test record and stale links and was excluded.
- UNSW. [Handbook index](https://www.handbook.unsw.edu.au/sitemap.xml) contained 6,046 course URLs and 5,636 codes for 2027. The DevSoc raw undergraduate archive was matched to official URLs. Read all 170 linked 2027 subject timetable pages and 165 prior-year pages. A [program listing](https://www.handbook.unsw.edu.au/postgraduate/programs/2027/8144) supplied ARCH7214 and ARCH7215. Some multi-level codes link to the shared timetable. The 4,176 historic CSV codes do not establish current status. Missing 583 codes against the 2027 sitemap, including zero credits, untimetabled subjects and postgraduate gaps. AGSM9370, ARCH7219 and ARCH7227 lacked independently confirmed year-specific credits in the reconstruction. Additional individual handbook requests returned HTTP 403.
- ANU. Checked the [public search](https://programsandcourses.anu.edu.au/) using letter, discipline and number partitions, subdividing capped numeric queries. Included 2,959 of 2,980 observed codes for 2027. Research career labels are retained for actual course records. The figure is bounded by search indexing. No session does not imply cancellation.
- UQ. [Programs and Courses](https://programs-courses.uq.edu.au/) searches included the two published semesters, faculty filters and 28 keyword searches, with title blocks compared to reported result counts. The 2027 summer filter was unavailable. Only year-specific offers were accepted. The reference is observed offering codes including five zero-credit codes. Historical Jacson profiles lack a reliable credit field and were not treated as a complete list.
- UWA. [2027 unit search](https://www.handbooks.uwa.edu.au/search?type=units) supplied 3,377 codes, 54 zero credits excluded. Seven earlier entries come only from the [2026 fee list](https://www.fees.uwa.edu.au/Browse/UnitFee?courseCode=0008N&feeType=DNA&feeYear=2026). No restricted detail pages were crawled.
- Adelaide. Compared 8,681 rows for 2027 in the Computer Science Club database with 8,684 unversioned [sitemap](https://adelaide.edu.au/sitemap.xml) candidates. Excluded 62 zero-credit rows and one unmatched slug. 3,825 accepted future entries have term information. Other entries have no confirmed offering. Do not interpret the all-year denominator as a 2027 total. The older review database had 5,520 records for 2026. No historical predecessor-university rules or offerings were merged. Direct course detail verification encountered HTTP 403.

## Data and implementation

The website/data directory contains one JSON object per school. The top-level school identifier and metadata apply to every row. Each course carries a code, title, credits, level where supported, official URL, year, period, status and source key. A catalogue listing alone is not an offer. The archive retains prior year variants separately. Some official links are constructed using the published course URL patterns. They were not individually checked. Quality files include the Sydney table links, duplicates, exclusions, source revision URLs and differences from candidate inventories.

The import utility takes an extracted package folder and a local website/data directory. It validates all inputs before writing, keeps prior positive-credit records missing from the package and never touches Monash or browser storage. Run on a staging copy first.

```sh
python3 apply_catalogues.py /path/to/extracted/package /path/to/lite/website/data
```

## Rights and attribution

Melbourne data adapted from [PickMySubjects contributors](https://github.com/pickmysubjects/pickmysubjects.github.io/tree/07abc6bbbed5aee6063fb3113d79f929378259a4/data). Selected fields, normalized names and credits, deduplicated by year and code. Melbourne files remain under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Keep attribution and this licence for adapted distributions. Do not use commercially without permission.

UNSW course facts are credited to UNSW Sydney and DevSoc. Adelaide course facts are credited to Adelaide University and the Adelaide University Computer Science Club. Sydney, ANU, UQ and UWA facts belong to their respective source institutions. Only factual metadata was retained. A software licence does not grant rights to underlying university content. Public bulk redistribution has not been cleared. Keep these data files for private non-commercial review pending permissions. See [UNSW](https://www.unsw.edu.au/copyright-disclaimer), [Adelaide](https://adelaide.edu.au/about/copyright/) and [ANU](https://www.anu.edu.au/copyright). No third-party scraper code is embedded in the website.

## Repository audit


- [pickmysubjects/pickmysubjects.github.io](https://github.com/pickmysubjects/pickmysubjects.github.io/tree/07abc6bbbed5aee6063fb3113d79f929378259a4) AGPL code. Data has separate CC BY-NC-SA terms. Parsed YAML, offerings, points and snapshots.
- [TheEpicCowOfLife/Unimelb-Helper](https://github.com/TheEpicCowOfLife/Unimelb-Helper/tree/55bd53ff53a98c78a802669459e690575308511b) No root licence located. Reviewed subjects.json and historical scraper.
- [scareni/usyd-handbook-scraper](https://github.com/scareni/usyd-handbook-scraper/tree/03aa732951027ad5c54873f2f77abb7807348752) GPL v3. Read handbook traversal and table extraction.
- [jwhardwick/Course-Planner-Vuejs](https://github.com/jwhardwick/Course-Planner-Vuejs/tree/2c8af7fd6b2d2ef4722759dd899130417b0e7b9e) No root licence located. Inspected SQLite SubjectInfo and server queries.
- [devsoc-unsw/graphql-api](https://github.com/devsoc-unsw/graphql-api/tree/20f7ef3e96eb077f2ea485376746f31d88a5cb3e) No root licence located. Hasura configuration and scraper notes, no independent course dump.
- [devsoc-unsw/circles](https://github.com/devsoc-unsw/circles/tree/bf1a7719adf7cbdd478d743e6d5bf6236ddb149a) AGPL v3. Read archived course JSON, study-level filter and browse API configuration.
- [devsoc-unsw/unilectives](https://github.com/devsoc-unsw/unilectives/tree/1de1269db3ef7780d6b9a524b2600b3dffa48c27) AGPL v3. Migration fetches Circles courses, not an independent catalogue.
- [ywuhub/UNSW-Courses-Scraper](https://github.com/ywuhub/UNSW-Courses-Scraper/tree/dfd8693d7a26b8bbcea36c06287645995f718be7) No root licence located. Parsed historical offerings CSV.
- [smcclab/anu-pandc](https://github.com/smcclab/anu-pandc/tree/514db7f04b5bf987a99c82726de8818859c1624d) MIT. Read GetCourses paging and prefix filtering.
- [kaihirota/ANU-Programs-and-Courses-Scraper](https://github.com/kaihirota/ANU-Programs-and-Courses-Scraper/tree/0a01bb65a1730de29a383d907f8f7be06d601d43) No root licence located. Historical API JSON and crawler provided prefix leads only.
- [kaihirota/ANU-GraphAPI](https://github.com/kaihirota/ANU-GraphAPI/tree/8a0ee0be0f2a8bcf8b370124e13af19c8c585230) No root licence located. Neo4j and GraphQL configuration, no standalone current database.
- [uq-course-profiles/jacson](https://github.com/uq-course-profiles/jacson/tree/534f51e52293f4ef8737070d669364f0d80999d6) No root licence located. Archived public profiles and course URL builder.
- [tomquirk/uq-catalogue-api](https://github.com/tomquirk/uq-catalogue-api/tree/1a856d8b8e5fe8a94986d6c687e885bae642067b) MIT. Historical program and semester search scripts.
- [compsci-adl/courses-api](https://github.com/compsci-adl/courses-api/tree/731f28972e3e1ebb95026f932c6a669e7ceac261) MIT code. Read SQLite, year filter, official URL mapping and scraper.
- [compsci-adl/mycoursereviews](https://github.com/compsci-adl/mycoursereviews/tree/f4549b06f3fecf50c93a7eff45221a5bef09e42d) MIT code. Cross-checked older SQLite schema and year distribution.
