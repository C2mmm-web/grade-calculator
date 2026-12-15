# Grade Calculator

Grade Calculator helps students plan a semester, track assessment marks and find out what they need on a final exam. It uses a Monash-style weighted average mark (WAM) model. You can try a different target without changing a saved assessment, or keep a separate assessment list for each unit.

This is an independent student project with an English interface. It has no university login or automatic transcript import. Use your official results and unit guides to check which units count, how marks are rounded and whether any hurdle requirements apply.

[Open the web app](https://unrivaled-biscotti-cce74a.netlify.app/) · [Desktop download guide](#download-the-desktop-app) · [Check build progress](https://github.com/C2mmm-web/grade-calculator/actions)

The hosted site is deployed separately and may be older than the source on this branch.

## Choose how to use it

| Option | Best for | Getting started |
| --- | --- | --- |
| Browser | Trying a calculation immediately | Open the web app in a regular browser window. |
| Installed web app (PWA) | A home screen or desktop shortcut with offline access to cached pages | Visit the site online first, then follow the browser instructions below. |
| Desktop app | A standalone window with a bundled calculator | Download a matching DMG or EXE from a published release. |

**Before switching devices, browsers or editions, export a backup.** Each installation can have its own local data. There is no account-based sync.

## Download the desktop app

Only published builds are available for download. If GitHub says there are no releases, use the web app until a build passes all checks. In the repository, choose **Actions** to view build results or **Releases** to find installers.

1. Open [Releases](https://github.com/C2mmm-web/grade-calculator/releases). Test builds are marked **Pre-release**. Read the release notes and choose the build you want.
2. Expand **Assets** under that release. Choose exactly one installer from the table below. The source code archives contain project files. The Netlify archive is for website deployment.
3. Download **SHA256SUMS.txt** from the same release if you want to verify the file.
4. If no release has the four installers, check [Actions](https://github.com/C2mmm-web/grade-calculator/actions). A queued or partially completed run does not guarantee a published release. You can use the web app while waiting.

| Computer | How to identify it | Asset |
| --- | --- | --- |
| Mac with Apple silicon | Apple menu > About This Mac shows an Apple M-series chip | Grade-Calculator-Mac-arm64.dmg |
| Intel Mac | About This Mac lists an Intel processor | Grade-Calculator-Mac-x64.dmg |
| Windows with Intel or AMD | Settings > System > About > System type shows an x64-based processor | Grade-Calculator-Windows-x64.exe |
| Windows on Arm | System type shows an ARM-based processor running 64-bit Windows | Grade-Calculator-Windows-arm64.exe |

### Verify a download

Run the relevant command from the folder containing the installer. Substitute the exact filename if you chose another architecture.

**macOS Terminal**

```sh
shasum -a 256 Grade-Calculator-Mac-arm64.dmg
```

**Windows PowerShell**

```powershell
Get-FileHash .\Grade-Calculator-Windows-x64.exe -Algorithm SHA256
```

Compare the entire hash with the line for that filename in SHA256SUMS.txt. Letter case is irrelevant. If the values differ, discard the download. A matching hash checks file integrity. It cannot establish the publisher's identity.

### Install and update

**macOS**. Open the DMG, drag Grade Calculator to Applications, eject the mounted image and launch the app from Applications.

**Windows**. Open the EXE, review the destination folder and complete the setup wizard. Start Grade Calculator from the Start menu or desktop shortcut.

**Test build limitations**. macOS builds use ad hoc signing and lack Apple notarization. Windows builds are unsigned. If your system blocks installation, keep its protections enabled and use the browser version. A successful build does not establish compatibility with every device.

To update, export a backup, close the app and install the newer build for the same architecture. Confirm your saved units and marks before deleting the backup.

## Install the web app

Open the [calculator](https://unrivaled-biscotti-cce74a.netlify.app/) online. Use the installation option in Settings if available, or use your browser menu.

- **iPhone or iPad**. In Safari, choose Share > Add to Home Screen and confirm.
- **Android**. In Chrome, choose Install app or Add to Home screen.
- **Mac**. In Safari on macOS 14 or later, choose File > Add to Dock.

Open the installed app once while connected. Cached calculator pages can work offline. New catalogue downloads, updates and external links need a connection. Clearing site data can remove both cached files and saved marks.

## Use the calculators

### WAM planning

Enter your current cumulative WAM, then count your completed and planned units separately. Include only units that count towards WAM. Each entry represents six credits. A 12-credit unit counts as two entries at its own level.

The calculator assigns a weight of 0.5 to each Level 1 entry and 1 to each Level 2 or higher entry. For each period, add half the Level 1 count to the higher-level count.

- **Forecast**. Enter your expected weighted average for the next semester to see your projected cumulative WAM.
- **Work backwards**. Edit the final cumulative WAM field to calculate the required next-semester average. The last field you edit controls the calculation.

For example, eight completed Level 1 units have a total weight of 4. Four planned Level 2 units also have a weight of 4. Starting at 65 and averaging 75 next semester gives (65 × 4 + 75 × 4) / 8 = **70**. With the same unit counts, a target of 72 requires **79** next semester.

A result above 100 means the target is out of reach with the planned workload. With no planned units, the current WAM cannot change. A rounded starting WAM can introduce a small difference from an official calculation.

### My Units and Unit Grade

1. Open **My Units** and add a unit. Search by code or name, or enter a custom name if the catalogue is unavailable.
2. Optionally assign a year and semester to help organise your list.
3. Select the unit in **Unit Grade**. Add a row for each assessment and enter its percentage weight, mark earned and maximum mark.
4. Leave an unreleased mark blank. Enter zero only when the confirmed result is zero. Check that the complete assessment plan adds up to 100%.

A quiz worth 20% scored at 16/20 contributes **16 percentage points**. A report worth 30% scored at 21/30 contributes **21 points**. Together you have earned 37 points out of the 50 available so far. Your average on graded work is **74%**. The remaining 50% is still ungraded.

### Final Exam

Enter the average on non-exam work, its weight, the exam weight and your target overall mark. The two weights must total 100%. Use the graded average only when it covers all the non-exam work.

Continuing the example, enter **74** for coursework, **50** for each weight and **70** for the target. You need 33 more points. The exam is worth half the unit, so the required exam result is **66/100**.

A zero-weight exam cannot change your result. A calculated minimum of zero still leaves any attendance, submission or exam hurdle requirements in force.

## Back up and restore your data

1. On the original device, open **Settings > Data & storage > Export backup** and select **Export**. Keep the JSON file somewhere private.
2. On the destination, export any data you want to keep first. Restoring a backup replaces the current records.
3. Choose **Restore backup**, select the JSON file and confirm. Check a saved unit, its assessment rows and your WAM inputs.
4. Keep the original file until you have checked the restored data. Older language preferences do not change the English interface.

Backups can include unit names, grades, calculator inputs, preferences and cached catalogue data. They are plain text. Do not post them in issues or commit them to a repository. Private browsing, a different browser profile or clearing local storage can make saved work unavailable.

The optional catalogue uses a [public unit list](https://github.com/monashcoding/TheBetterHandbookAPI) through a website proxy or direct download. You can also import a catalogue CSV. A catalogue CSV is separate from your personal JSON backup. Check current unit details against the official handbook.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Download buttons are inactive | Use Releases directly. The source website has no release tag until the deployment archive is prepared. |
| My records look empty | Return to the original browser profile, site address or desktop app and export a backup there. |
| A backup is rejected | Use an unmodified JSON export. The importer checks the file size, schema and unit identifiers. |
| The course search has no results | Check connectivity, reload the catalogue or add a custom unit. |
| The WAM looks too high or low | Check credit equivalents, level counts and whether you entered a weighted semester average. |
| An old interface still appears | Back up first, apply any available app update and reopen the app. Check whether the hosted site has been redeployed. |

## Development

Use Node.js 24 with npm. From a terminal, run the following commands.

```sh
git clone https://github.com/C2mmm-web/grade-calculator.git
cd grade-calculator
npm test
npm install
npm start
```

The tests use the Node.js standard library. The desktop app requires Electron. To preview the web interface with Python 3, run the following command and open [localhost](http://localhost:8080/).

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
```

A basic static server does not apply Netlify redirects. For local installers, run `npm run dist:mac` on macOS or `npm run dist:win` on Windows after installing dependencies. Look in `dist/`.

### Repository map

| Path | Purpose |
| --- | --- |
| website/index.html | Calculators, unit management, settings and backup logic |
| website/download.html | Desktop download choices and release links |
| website/pwa.html | Device-specific web installation guide |
| website/sw.js | Offline cache and app updates |
| main.cjs | Electron desktop entry point |
| package.json and build/ | Package versions, installer options and icons |
| tests/app.test.cjs | Calculation, backup, website and language checks |
| scripts/prepare-website.cjs | Generates a deployable website for one release tag |
| .github/workflows/build.yml | Automated verification, packaging and release jobs |

### Build and deploy

Relevant changes on main or a manual **Build desktop installers** run start verification. The workflow runs tests, resolves a shared dependency lock and builds both architectures on macOS and Windows. It checks the packaged architectures and uploads the individual artifacts.

On the public upstream main branch, the publish job waits for all four builds. It creates a GitHub pre-release containing the installers, checksums and **Netlify-Website.zip**, then compares downloaded installers with the build outputs. Check the final job status before sharing links.

To deploy, extract Netlify-Website.zip from the chosen successful release and deploy the folder containing index.html to Netlify. The preparation script recreates the netlify-site directory, sets the release URLs and versions the offline cache. Keep source edits in website/. After deployment, test the calculator, backup round trip and all four download links in a fresh browser profile.
