<div align="center">
  <img src="lite/website/icon-192.png" width="80" height="80" alt="">
  <h1>Grade Calculator</h1>
  <p><strong>Plan your WAM, track assessment marks and find the exam score you need.</strong></p>
  <p>Group of Eight · 2.0.0 preview &nbsp; · &nbsp; English and Chinese &nbsp; · &nbsp; No account required</p>
  <h3><a href="https://unrivaled-biscotti-cce74a.netlify.app/">Live site · 1.5.5 ↗</a></h3>
  <p><a href="#quick-start">Quick start</a> &nbsp; · &nbsp; <a href="#worked-example">Worked example</a> &nbsp; · &nbsp; <a href="#wam-planning">WAM planning</a> &nbsp; · &nbsp; <a href="#backups">Backups</a> &nbsp; · &nbsp; <a href="#development">Development</a></p>
</div>

---

**Preview branch.** [Rules and sources](lite/RULES.md) · [Coverage and validation](lite/VALIDATION.md) · [Run locally](#development)

Grade Calculator estimates course marks, exam targets and academic averages for students at eight Australian universities. It runs in your browser without registration. The live site is separate from this preview. Do not upload the preview over a production deployment.

**Open the preview** by serving the website directory as described below. The prepared review package includes a partial course index. The repository contains the collection tools. Public redistribution of the compiled indexes still needs review. The older Lite archive on the original branch belongs to the previous release.

## Quick start

1. Search the university picker using a name or abbreviation. Select a card to save the choice. Switch in **Settings → Change university**. Each university has its own units, assessments, planner and active page.
2. Check **Settings → Calculation rules** and **Course database**. Verify your assessment rules and course credits in the handbook. No result here can override a hurdle or progression decision.
3. Enter a code or title under **My units**. Partial matches appear after exact and prefix matches. Select a result or type a custom name. Confirm actual credits, especially for a legacy title. The year and teaching period are optional as a pair. Save to return to the list.
4. Select a saved unit to open the calculator. Use the per-unit target slider to see the average needed across all remaining work. Zero counts as a result. Leave missing marks blank.


| What do you want to know? | Open | What to enter |
| :--- | :--- | :--- |
| Can I reach my target WAM next semester? | **Calculators → WAM** | Current WAM, completed and planned eligible load, then your target WAM |
| How am I doing in a unit? | **My units → New unit**, then **Unit Grade** | Each assessment's weight, mark and maximum mark |
| What do I need on the exam? | **Calculators → Final Exam** | Coursework average, coursework weight, exam weight and target grade |

**Language and appearance.** English is the default. Use the language button at the top of the app or **Settings → Language** to switch between English and Chinese. The choice applies across the calculators, unit list and settings. Choose **System**, **Light** or **Dark** under **Appearance**.

**Try a different score.** Drag any of the three WAM sliders or the three Final Exam sliders. Sliders move in 0.1-point increments. Type a value for precision up to three decimal places. Editing the exam mark shows the predicted unit grade. Editing the unit grade or selecting a grade preset returns to the required exam mark.

## Worked example

Suppose you want **70 overall** and your final exam is worth half the unit. You have two marks so far.

### 1. Save the unit

Open **My units**, choose **New unit**, then search by unit code or title. You can also type a custom name. Add a year and semester if you take similarly named units in different terms. Select **Add to My Units** and open the unit in **Unit Grade**.

To remove a unit, select **Delete** beside **Edit** in **My units**. Check the name and teaching period before confirming. This also removes its assessment marks.

### 2. Record your marks

| Assessment | Weight | Mark | Out of | Points earned |
| :--- | ---: | ---: | ---: | ---: |
| Quiz | 20% | 16 | 20 | 16 |
| Report | 30% | 21 | 30 | 21 |
| Final exam | 50% | Leave blank | 100 | Pending |

The quiz contributes 20 × 16 / 20 = 16 points. The report contributes 30 × 21 / 30 = 21 points.

| Result in Unit Grade | Value | Meaning |
| :--- | ---: | :--- |
| Graded weight | 50% | Half of the unit has been marked. |
| Points earned | 37 | You have secured 37 points towards the final mark. |
| Graded weighted average | 74% | You earned 37 of the 50 points available so far. |

> [!TIP]
> Leave an unreleased mark blank. Entering zero tells the calculator that the assessment has been graded and earned no points.

### 3. Find the required exam score

Open **Final Exam**, select the saved unit under **Import from My Units** and choose **Import**. In this example, the calculator brings in **74** as the non-exam average and **50** as its weight. Enter **50** for the exam weight and **70** for the target.

You need 70 − 37 = 33 more points. The exam contributes up to 50 points, so you need **33 / 50 × 100 = 66%** on the exam.

Import works best when all coursework has been graded and only the final exam remains. Check that the two weights total 100%. If coursework marks change, import again. A separate exam hurdle can raise the minimum you actually need.

## WAM planning

Use the published cumulative average and the eligible load behind it. With no prior load, enter zero for both current average and completed load. For universities other than Monash, use total credits in the indicated unit. Select the same cohort and course scope as the original calculation. UQ has no WAM tile.

**Monash example.** The WAM calculator uses the counts you enter. It does not automatically include every unit saved in **My units**. Include only units that count towards your official WAM.

| Unit level | Weight per 6 credit points | Example |
| :--- | ---: | :--- |
| Level 1 | 0.5 | Eight 6-credit units contribute a combined weight of 4. |
| Level 2 or higher | 1.0 | Four 6-credit units contribute a combined weight of 4. |

Convert credit values proportionally. For a 12-credit Level 2 unit, enter **2** in the Level 2+ field. Apply the same rule to completed and planned units.

- **Forecast your result.** Enter the next semester weighted average to calculate the final cumulative WAM.
- **Set a target.** Edit the final cumulative WAM to calculate the next semester average you need.

For a current WAM of **65** with the completed and planned weights above, the two periods count equally.

| If you enter | The calculator returns |
| :--- | :--- |
| Next semester average of 75 | Final WAM of **70** |
| Target final WAM of 72 | Required next semester average of **79** |

<details>
<summary>How the calculation works</summary>

Let C be the combined weight of completed units and N the combined weight of planned units.

- Projected WAM = (current WAM × C + next average × N) / (C + N)
- Required next average = (target WAM × (C + N) − current WAM × C) / N

The reverse calculation requires a positive planned weight. A required average above 100 means the target is unreachable with the planned workload. A rounded starting WAM can produce a small difference from an official result.

</details>

## GPA planning

Open the GPA section under **Calculators** if available. Enter one row per counted attempt, its final grade and actual credits. Use **Previous** for earlier terms and **This term** for the term subtotal. Both groups count toward the cumulative result. Exclude pending results. Avoid double counting transferred study. There is no automatic import of unfinished unit predictions.

Choose Australian GPA or Malaysian CGPA for Monash. For Adelaide transitions, choose the original university and enter credits in the original system. For example, enter 4.5 for a standard UniSA course. For future work enter Adelaide University units.

Enter future load and a predicted GPA to see the resulting cumulative GPA. Edit the target to solve for the required average. This is a continuous bound. A single course can only earn a listed grade. For example, a required 5.2 on a scale with adjacent grades 5 and 6 means a single future course needs at least 6. There is no unique conversion to a percentage.

## Version and privacy

Open **Settings → About** for the installed version, release date, GitHub repository, feedback and privacy information. **Check for updates** compares this copy with the version deployed to the same website. Changes in GitHub become available after deployment.

Scores display up to three decimal places. For example, 76.500 appears as 76.5 and 76.818 remains unchanged.

## Backups

Grades and preferences are stored locally. A different browser, profile, device or standalone app may have separate storage. There is no account-based sync.

1. On the original device, open **Settings → Data & storage → Export backup** and select **Export**.
2. Keep the JSON file somewhere private. It can contain marks, unit names, calculator inputs, preferences and any imported CSV catalogue.
3. On the destination, choose the same university and export any records you want to keep before continuing.
4. Select **Restore backup → Import**, choose the JSON file and confirm. Reopen a saved unit to check the marks.

> [!WARNING]
> Restoring replaces current records. Clearing browser site data can erase saved work. Export a backup first and never attach a personal backup to a public issue.

## Troubleshooting

<details>
<summary>Why does my unit average look different from my points earned?</summary>

The average covers graded work only. Points earned measure its contribution to the entire unit. In the example above, 74% on half the unit contributes 37 points.

</details>

<details>
<summary>Why is the unit catalogue unavailable?</summary>

The prepared preview uses one local JSON file per university. Some catalogues are incomplete or unavailable. CSV headers are code, title and optionally credits and level. Try **Reload**, import a catalogue CSV or type a custom unit name. A CSV contains catalogue entries. Use a JSON backup to restore your marks.

</details>

<details>
<summary>Why do I see an older version or a different language?</summary>

Open the live site online, close older calculator tabs and reopen the app. Check **Settings → Language** in the window you are using. The hosted website is deployed separately from GitHub. Avoid clearing site data before exporting a backup.

</details>

## Development

Download the source ZIP from **Code → Download ZIP** on the preview branch and extract it, or extract the prepared source archive. From the directory containing this README, run the following commands with Python 3.10+ and Node 20+.

```sh
cd lite
python -m http.server 8000 --bind 127.0.0.1 --directory website
```

Open [localhost](http://127.0.0.1:8000/). A new origin starts with empty records. To test a migration, use a private copy of a backup. Never commit backups, marks, sessions or credentials.

The standalone web ZIP contains the contents of the website directory at its root. Serve it from an isolated test origin. No compilation or dependency install is required for the website. For tests and refreshing data see [Validation](lite/VALIDATION.md).

This is an independent project with no endorsement from the universities.
