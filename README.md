<div align="center">
  <img src="lite/website/icon-192.png" width="80" height="80" alt="">
  <h1>Grade Calculator</h1>
  <p><strong>Plan your WAM, track assessment marks and find the exam score you need.</strong></p>
  <p>Lite 1.5.5 &nbsp; · &nbsp; English and Chinese &nbsp; · &nbsp; No account required</p>
  <h3><a href="https://unrivaled-biscotti-cce74a.netlify.app/">Open Grade Calculator ↗</a></h3>
  <p><a href="#quick-start">Quick start</a> &nbsp; · &nbsp; <a href="#worked-example">Worked example</a> &nbsp; · &nbsp; <a href="#wam-planning">WAM planning</a> &nbsp; · &nbsp; <a href="#backups">Backups</a> &nbsp; · &nbsp; <a href="#development">Development</a></p>
</div>

---

Grade Calculator is a lightweight web app for students using Monash-style weighted average marks. Use it for a quick estimate or save your units and update them as marks come in. The calculator runs in your browser and can work offline after the first successful load and cache setup.

## Quick start

| What do you want to know? | Open | What to enter |
| :--- | :--- | :--- |
| Can I reach my target WAM next semester? | **Calculators → WAM** | Current WAM, completed and planned units by level, then your target WAM |
| How am I doing in a unit? | **My units → New unit**, then **Unit Grade** | Each assessment's weight, mark and maximum mark |
| What do I need on the exam? | **Calculators → Final Exam** | Coursework average, coursework weight, exam weight and target grade |

**Language and appearance.** English is the default. Use the language button at the top of the app or **Settings → Language** to switch between English and Chinese. The choice applies across the calculators, unit list and settings. Choose **System**, **Light** or **Dark** under **Appearance**.

**Using Lite as an app.** Open the [website](https://unrivaled-biscotti-cce74a.netlify.app/) directly. If your browser offers an install icon in the address bar, you can use it to open Lite in its own window. The same calculator works in a regular tab. The older DMG and EXE files in GitHub Releases belong to the desktop edition.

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

The WAM calculator uses the counts you enter. It does not automatically include every unit saved in **My units**. Include only units that count towards your official WAM.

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

## Version and privacy

Open **Settings → About** for the installed version, release date, GitHub repository, feedback and privacy information. **Check for updates** compares this copy with the version deployed to the same website. Changes in GitHub become available after deployment.

Scores display up to three decimal places. For example, 76.500 appears as 76.5 and 76.818 remains unchanged.

## Backups

Grades and preferences are stored locally. A different browser, profile, device or standalone app may have separate storage. There is no account-based sync.

1. On the original device, open **Settings → Data & storage → Export backup** and select **Export**.
2. Keep the JSON file somewhere private. It can contain marks, unit names, calculator inputs, preferences and a cached catalogue.
3. On the destination, export any records you want to keep before continuing.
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

The optional [unit catalogue](https://github.com/monashcoding/TheBetterHandbookAPI) needs a connection for a fresh download. Try **Reload**, import a catalogue CSV or type a custom unit name. A CSV contains catalogue entries. Use a JSON backup to restore your marks.

</details>

<details>
<summary>Why do I see an older version or a different language?</summary>

Open the live site online, close older calculator tabs and reopen the app. Check **Settings → Language** in the window you are using. The hosted website is deployed separately from GitHub. Avoid clearing site data before exporting a backup.

</details>

## Development

The current Lite source is in [lite/website](lite/website). It uses HTML, CSS and JavaScript without a build step. The root Electron project and its desktop workflow are retained for the earlier edition.

<details>
<summary>Run Lite locally and test it</summary>

From the repository root, use Node.js 24 for tests and Python 3 for a local static server.

```sh
cd lite
node --test check.cjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
```

Open [localhost:8080](http://localhost:8080/). The static server does not apply Netlify proxy rules. Test offline behaviour after the service worker has activated.

| File | Responsibility |
| :--- | :--- |
| [index.html](lite/website/index.html) | Calculators, bilingual interface, unit records and backups |
| [manifest.webmanifest](lite/website/manifest.webmanifest) | App name, icons and standalone window settings |
| [sw.js](lite/website/sw.js) | Offline cache and version updates |
| [_headers](lite/website/_headers) | Netlify response headers |
| [_redirects](lite/website/_redirects) | Catalogue proxy and redirects from former download pages |
| [check.cjs](lite/check.cjs) | Calculation, language, backup and offline asset tests |

</details>

<details>
<summary>Deploy the Lite website to Netlify</summary>

Publish only the contents of **lite/website**. For a manual upload, run the following from the repository root on macOS or Linux.

```sh
(cd lite/website && zip -r ../../Grade-Calculator-Lite.zip .)
```

Check that index.html, the manifest, icons, sw.js, _headers and _redirects are at the archive root. Upload the archive to the existing Netlify project. For each deployment, increment the version in version.json, the HTML version meta tag and sw.js together. Online navigation requests the current deployed homepage. Open windows check for updates every minute while visible and when brought back online or into focus. Reloads wait for editing to finish. Offline navigation uses the last cached copy. Verify the production URL, both languages, a sample calculation and offline reopening.

</details>

---

Independent student project. Grade Calculator is unaffiliated with Monash University. Check your official course rules, assessment hurdles and transcript for academic decisions.
