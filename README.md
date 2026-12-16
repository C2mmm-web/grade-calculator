<div align="center">
  <img src="lite/website/icon-192.png" width="72" height="72" alt="">
  <h1>Grade Calculator</h1>
  <p>Track assessment marks, work out the exam score you need and plan your WAM or GPA.</p>
  <h3><a href="https://grade-calculator-dha.pages.dev/">Open Grade Calculator ↗</a></h3>
  <p>Eight Australian universities · English, Simplified Chinese and Traditional Chinese · No account or download required</p>
</div>

[iPhone and iPad](#iphone-and-ipad) · [Android](#android) · [Mac and Windows](#mac-and-windows)

## Start here

Open the [web app](https://grade-calculator-dha.pages.dev/) on a phone, tablet or computer. Search for your university by name or abbreviation and select its card. The app remembers your choice.

**Languages** · The app supports three languages. Tap the language button at the top right to cycle through **English → Simplified Chinese → Traditional Chinese**. You can also tap **Settings → Language**. The app remembers your choice across universities.

| I want to… | Where to go |
| :--- | :--- |
| Check which rules apply to my degree | [University comparison](#choose-the-right-calculator) |
| Find a subject, organise a semester or delete a unit | [My Units](#my-units) |
| Track marks and plan for unfinished work | [Unit Grade](#unit-grade) |
| Find the exam mark I need or test a possible score | [Final Exam](#final-exam) |
| Forecast my cumulative average or work backwards from a target | [WAM](#wam) |
| Calculate term and cumulative grade points | [GPA](#gpa) |
| Find missing courses or import a catalogue | [Course database](#course-database) |
| Switch universities, move records or check for updates | [Settings and backups](#settings-and-backups) |

**For a quick calculation**, open **Calculators** and choose a tool. You can use Final Exam, WAM or GPA without creating a unit. To keep an assessment history, start in **My Units**.

## Install or add a shortcut

You can use [Grade Calculator](https://grade-calculator-dha.pages.dev/) in your browser or add an icon for one-tap access. No app store, installer or GitHub download is required. Open the calculator link in the browser you want to use before following the steps below.

> **Already tracking grades?** Export each university's data first in **Settings → Data & storage → Export backup → Export**. A web app may use separate storage. If your units are missing, select the same university and import the backup. Restoring replaces that university's records in the destination.

### iPhone and iPad

**Safari**

1. Open [Grade Calculator](https://grade-calculator-dha.pages.dev/) in Safari and tap **Share**. If the button is hidden, tap **More (…)** first.
2. Scroll down and tap **Add to Home Screen**. If it is missing, tap **Edit Actions** and add it.
3. Turn on **Open as Web App** if available, then tap **Add**.
4. Tap the Grade Calculator icon on your Home Screen to launch it.

**Chrome** · Tap **Share** beside the address bar, choose **Add to Home Screen**, then tap **Add**.

### Android

**Chrome**

1. Open [Grade Calculator](https://grade-calculator-dha.pages.dev/) and tap **⋮** beside the address bar.
2. Choose **Install and create shortcut** or **Add to Home screen**, depending on your Chrome version.
3. Tap **Install** and confirm. If you only see **Create shortcut**, choose it and tap **Add**. A shortcut may open in a browser tab.

### Mac and Windows

| Browser | How to install |
| :--- | :--- |
| **Safari** on macOS Sonoma 14 or later | In the Mac menu bar, choose **File → Add to Dock**. Confirm the name and click **Add**. |
| **Chrome** on Mac or Windows | Click the **Install** icon at the right of the address bar. If it is hidden, choose **⋮ → Cast, save, and share → Install page as app**. Click **Install**. |
| **Edge** on Mac or Windows | Choose **… → More tools → Apps → Install this site as an app**. Confirm with **Install**. |
| **Firefox** on Windows | Click the **Web apps** button in the address bar and follow the prompt to pin the site. Requires Firefox 143 or later, or 150 or later for the Microsoft Store edition. |

**Keep the icon handy** · With the app open, right-click its icon. On Mac, choose **Options → Keep in Dock**. On Windows, choose **Pin to taskbar**. Firefox on Mac can open the site in a tab. Use Safari, Chrome or Edge for a separate app window.

## Choose the right calculator

**Switch universities in Settings → Change university.** Each university keeps its own units, marks and calculator inputs. Switch back to pick up where you left off.

Every university has **Unit Grade** and **Final Exam**. Available planners include weighted average mark (WAM) and grade point average (GPA).

| University | WAM | GPA scale | What to enter |
| :--- | :---: | :---: | :--- |
| UNSW Sydney | Yes | N/A | Enter total eligible units of credit (UOC). Faculty honours calculations may differ. |
| The University of Melbourne | Yes | N/A | Enter each subject's actual points. A 25-point subject counts twice as much as a 12.5-point subject. |
| The University of Sydney | Yes | N/A | Use eligible credit points for the standard WAM. Check faculty rules if levels carry different weights. |
| Australian National University | Yes | 7 | Use course units and final grades. For GPA, distinguish a withdrawn fail (WN) from a withdrawal without failure (WD). |
| Monash University | Yes | 4 | Split WAM inputs by level. First-year undergraduate units carry half weight. Select Australian GPA or Malaysian CGPA for grade points. |
| The University of Queensland | N/A | 7 | Enter published grades and unit values. Use the course profile for percentage targets. |
| The University of Western Australia | Yes | 7 | Weight marks and grade points by eligible credit points. Check special grades and course-specific exclusions with [UWA](https://www.uwa.edu.au/students/your-studies/exams-assessments-and-results/results-and-progressions). |
| Adelaide University | Yes | 7 | For transition GPA, select the original institution and enter original units. For WAM, enter converted Adelaide University units. |

The table shows which planners are available and the maximum GPA. **N/A** means the app does not offer that planner. See [calculation rules and university sources](https://github.com/C2mmm-web/grade-calculator/blob/cloudflare-release/lite/RULES.md) for exclusions, grade thresholds and exceptions.

**UWA** · The standard formulas and grade values match [UWA India’s published guidance](https://india.uwa.edu.au/current-students/assessment/results-and-progression). Applicability to every Australian program and cohort remains unverified.

### Entering credits

Use your transcript or handbook to identify eligible study. These checks catch typing errors in the calculator. They do not establish which units count for your degree.

| University | Accepted inputs in this build |
| :--- | :--- |
| UNSW Sydney | Whole UOC. [Some courses span terms](https://www.handbook.unsw.edu.au/undergraduate/specialisations/2026/solaah). Count their credits once. |
| Melbourne | Multiples of 6.25 points, including 12.5 and 18.75. See the [subject handbook](https://handbook.unimelb.edu.au/2027/subjects/audi90002). |
| Sydney | Whole credit points, including [2-point units](https://www.sydney.edu.au/units/EDMT5533). |
| ANU | Whole units, including [3-unit courses](https://programsandcourses.anu.edu.au/2026/course/POGO8132). |
| Monash | WAM takes whole six-credit equivalents by level. For GPA and My Units enter actual credits in [multiples of six](https://publicpolicydms.monash.edu/Monash/documents/1935769). |
| UQ | Whole units or 3.2 for applicable [UQ College courses](https://my.uq.edu.au/files/37376/uos_2025_2.pdf). Future totals can combine those values. Check eligibility separately. |
| UWA | Multiples of six for weighted study. [LAWS5160 in 2026](https://www.handbooks.uwa.edu.au/year2026/unitdetails?code=LAWS5160) carries zero points. |
| Adelaide University | Whole units in the new system. For [transition GPA](https://adelaide.edu.au/students/manage-study/assessments-exams/grade-point-average-and-weighted-average-mark/), choose the awarding institution before typing original units, such as 3 for the University of Adelaide or 4.5 for UniSA. |

You can record zero-credit units in My Units. Exclude these from weighted calculations. Enter zero for an unused WAM level. The planner flags unsupported values without rounding them. Unusually large values trigger a reminder to check the total. If your official record falls outside the supported inputs, report the unit code and handbook year without sharing your grades.

## My Units

Use this page to keep one record per unit and teaching period. The list shows how much of each unit has been marked, the average on that work and a reference grade where available.

1. Select **+ New unit**. Start typing a code or part of an English title. Search only covers the selected university.
2. Choose a result and check the name, credits and level against your handbook. For a custom unit, type your own name and enter the credit value manually.
3. Set **Year** and **Semester** together. Choose Semester 1, Semester 2 or Other teaching period. Leave both empty to keep the unit under **Unassigned**.
4. Select **Add to My Units** to return to the list. Select the saved unit when you are ready to enter marks.

Use **Edit** to correct details or move a unit to another period. The same name can appear in different periods. **Delete** asks for confirmation and removes the unit and its assessments. You can do this directly from the list.

## Unit Grade

**How am I doing so far, and what do I need on the remaining work?**

Open a saved unit or go to **Calculators → Unit Grade**. Use the unit selector to switch records. You can also create a unit here and save it to My Units. Both pages use the same record. Changes to saved assessments are stored automatically in this browser.

Under **Assessment / Quiz / Exam**, select **+ Add assessment** for each task. Enter its weight as a percentage of the whole unit, the mark received and the maximum possible mark. Use **×** to remove a row. The remaining rows renumber automatically.

| Assessment | Weight | Mark | Maximum | Score | Points earned toward the unit |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Assessment 1 | 20% | 16 | 20 | 80% | 16 |
| Assessment 2 | 30% | 21 | 30 | 70% | 21 |
| Assessment 3 | 50% | Pending | 100 | Pending | Pending |

Leave the third mark **blank** until it is released. Entering **0** records a graded attempt worth zero points.

- **Graded weight** is 50%. The first two tasks account for half the unit.
- **Points earned** is 37 out of 100. Each task contributes its mark divided by its maximum, multiplied by its weight.
- **Graded weighted average** is 74%, calculated as `37 ÷ 50 × 100`. A reference grade at this stage describes only the marked work.
- **Target unit grade** lets you type a goal or move the slider. A goal of 70 needs another 33 points, so the remaining 50% must average **66%**. This can cover several outstanding tasks.

If a result looks wrong, check that the maximum is positive, the mark falls between zero and the maximum, and all weights together stay within 100%. Once all 100% is marked, points earned give the overall numerical result. Check separate pass requirements before interpreting it as a final grade.

## Final Exam

**What is the lowest exam mark that will get me to my target?**

1. Open **Calculators → Final Exam**. Under **Import from My Units**, choose the unit and select **Import**. Import requires some graded work and less than 100% graded weight. Repeat the import after new marks arrive. For a manual calculation, enter the non-exam weighted average out of 100. In the example above, enter **74**, not the 37 points already earned.
2. Check the non-exam weight and enter the actual exam weight from the unit outline. The weights must total 100%. Import leaves the exam weight for you to confirm.
3. Enter a **Target unit grade**, drag its slider or choose a grade shortcut. For example, Monash offers P 50, C 60, D 70 and HD 80. UNSW uses PS 50, CR 65, DN 75 and HD 85. At UQ, check the course profile for your target.
4. Read the **minimum final exam mark** out of 100. With 74% coursework and a 50% exam, a target of 70 requires **66%**.

> **Still waiting on coursework?** If 50% has been marked and the exam is worth 40%, another 10% is outstanding. Wait for that result or include an explicit prediction in the non-exam average before using a 60/40 split.

**Try the reverse calculation.** Type **80** in the exam mark field or move its slider. The predicted unit grade becomes **77** (37 + 40). Edit the target again to return to the minimum-mark calculation.

Even a perfect exam gives **87** in this example, so 90 is unreachable. If the calculation says zero is enough, check the unit outline for a compulsory exam or a separate minimum exam score.

## WAM

**What will my weighted average mark be after next semester?**

Open **Calculators → WAM**. Use the same credit basis for completed and future study. The planner takes your current average and eligible study load directly. In-progress My Units marks are kept separate.

1. **Current cumulative WAM** · Copy your latest cumulative average.
2. **Completed load** · Count only the study included in that average. Check the rules for failed attempts, repeats and transferred credit.
3. **Future load** · Usually this is next semester. To plan two or three semesters together, add their eligible credits across the entire period.
4. **Future weighted average** · Enter the average you expect across that same period. Weight each mark by its eligible load. For example, 12 UOC at 80 and 24 UOC at 65 average **70**.
5. **Final cumulative WAM** · Read the forecast, or type a target here to solve for the required future average. Your current WAM stays fixed. Change the load to test another plan.

**UNSW example.** With 48 UOC completed at 75 and another 24 UOC expected at 84, the forecast is `(48 × 75 + 24 × 84) ÷ 72 = 78`. Entering 78 as the target returns **84** as the required average.

**Monash example.** Enter six-credit equivalents separately by level. A 12-credit Level 2 unit counts as two Level 2+ units. Ten Level 1 units and two Level 2+ units give a completed weight of `10 × 0.5 + 2 = 7`. With a current WAM of 75 and four future Level 2+ units.

| Change this field | Result |
| :--- | :--- |
| Expected average of 80 | Final WAM of **76.818** |
| Target WAM of 78 | Required average of **83.25** |
| Target WAM of 85 | Unreachable even with 100 on all four units. The maximum is about **84.091**. |

## GPA

**How does this term affect my cumulative grade point average?**

Expand **GPA** on the Calculators page where available. At Monash, select the Australian GPA or Malaysian CGPA scheme before entering results.

1. Select **+ Add result** for each completed attempt. Choose **Previous** or **This term**, the published grade and the actual credit value. Use **Excluded** only when the applicable rules exclude that result. Remove a mistaken row with **×**.
2. For an Adelaide transition record, select the institution that awarded each result and enter its original unit value.
3. Read the term GPA for this term alone and the cumulative GPA for all included rows. Each current result counts once. Avoid adding it again under Previous.
4. Enter a future study load and **Future GPA** to forecast the cumulative result. Edit **Target GPA** to find the future average needed instead.

**UQ example.** A previous 2-unit course at grade 6 and a current 4-unit course at grade 5 give a term GPA of **5** and a cumulative GPA of **5.333**. To finish at 5.5 after another 2 units, you need a grade of **6** in that course.

A required average outside the scale is unreachable. Even within the scale, available grades and course sizes limit the combinations you can achieve. A GPA target has no unique percentage equivalent.

### Precision and rounding

Use sliders to explore scenarios and type for finer control up to three decimal places. The app hides trailing zeros and rounds minimum requirements upward where needed. If an exam awards only whole marks, round up to the next attainable score. University transcript rounding and hurdle rules still apply.

## Course database

In **Settings → Data & storage**, open **Course database** to check the selected university, source, record count, handbook year, update information and known gaps. [Catalogue coverage](https://github.com/C2mmm-web/grade-calculator/blob/cloudflare-release/lite/catalogues/README.md) varies. A historical or 2027 listing does not guarantee an offering in your semester.

- Use **Reload** if search fails. Open **Official Handbook** to check availability or an uncertain credit value. Custom units work even when the catalogue is unavailable.
- Use **Import CSV** for a local course list. Start with `code,title,credits,level`. Code and title are required. Credits and level are optional. Import the list under the correct university.
- A course CSV supplies search entries. To move personal marks, use a JSON backup.

## Settings and backups

**Changing sites?** Export each university from your previous site in the browser or installed app where you entered your marks. Back up any existing records on the new site before importing. Each site has separate storage.

**General** · Use **Change university** to switch workspaces. Return to the original university to see its records and calculator inputs. Language and appearance are shared. Choose light, dark or system appearance without re-entering marks.

**Data & storage** · Grades stay in the current browser profile on this site. Anyone sharing that profile can access them. Another browser, device or site address has separate storage. Clearing site data can erase records.

1. Select the university you want to back up. Select **Export** next to **Export backup** and save the JSON file privately. Repeat for each university.
2. On the destination device, open the same site and select the matching university. Export any existing records there first.
3. Choose **Import** next to **Restore backup**, select the backup and check the overwrite prompt. **Restoring replaces the selected university's records.** Older single-university backups belong under Monash.
4. Open My Units and check the assessments before removing your original copy. Changes do not sync across devices.

**Reset page** clears the current calculator's inputs. On Unit Grade, check the selected unit before confirming a reset of its assessments. Use **Delete** in My Units to remove the entire record.

**About** · Check the running version and last update date. Use **Check for updates** while online to compare your version with the deployed website. Open **Calculation rules** for the selected university's sources and **Changelog** for release notes. GitHub, Feedback and Privacy Policy are also available here.

## Project information

**Web build 2.0.5** · Check **Settings → About** for your version. Cloudflare Pages automatically publishes [the complete eight-university website](https://github.com/C2mmm-web/grade-calculator/tree/cloudflare-release/lite/website) from the `cloudflare-release` branch.

[Report an issue](https://github.com/C2mmm-web/grade-calculator/issues) · [Developer notes](https://github.com/C2mmm-web/grade-calculator/blob/cloudflare-release/lite/VALIDATION.md)

Independent student project. Estimates are unofficial. University rules take precedence.
