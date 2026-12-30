<div align="center">

<img src="docs/banner.svg" alt="CivicEye — Report it. Track it. See it fixed." width="100%" />

<br />

[![Live website](https://img.shields.io/badge/Live_website-open_CivicEye-e76f51?style=for-the-badge&logo=vercel&logoColor=white)](https://civic-eye-client-side.vercel.app)
[![Live API](https://img.shields.io/badge/Live_API-health_check-2a9d8f?style=for-the-badge&logo=render&logoColor=white)](https://civiceye-api-ra28.onrender.com/api/v1/health/live)
[![Server repo](https://img.shields.io/badge/Server_repo-GitHub-264653?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Galib-272/CivicEye_server_side)
[![How to use](https://img.shields.io/badge/How_to_use-step_by_step_guide-e9c46a?style=for-the-badge&logo=readthedocs&logoColor=white)](HOW_TO_USE.md)
[![Video guide](https://img.shields.io/badge/Video_guide-watch_10_min-e76f51?style=for-the-badge&logo=youtube&logoColor=white)](https://github.com/Galib-272/CivicEye_client_side/releases/download/video-guide/CivicEye-how-to-use.mp4)

![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre_GL-396CB2?style=flat-square&logo=maplibre&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG_2.2-AA-264653?style=flat-square)

### See a problem in your city? Report it, and follow it until it's fixed.

Potholes, broken streetlights, blocked drains, piles of rubbish. Take a photo, drop a pin, and CivicEye sends it to the city organization responsible for that place. Then watch every step, from review to a repair that someone has checked.

**English & বাংলা · light & dark · phone to desktop · free for everyone**

</div>

---

<p align="center">
  <img src="docs/screenshots/home-light.png" alt="CivicEye home page in light mode" width="49%" />
  <img src="docs/screenshots/home-dark.png" alt="CivicEye home page in dark mode" width="49%" />
</p>

<p align="center">
  <img src="docs/demo.gif" alt="A 20-second tour: a citizen reports a pothole, the city corporation reviews it with an AI suggestion, a field worker gets the task, and everyone follows the progress" width="90%" />
  <br />
  <sub>A 20-second tour, from report to repair (local copy with test data)</sub>
</p>

## 🧭 How it works

<div align="center">

|                             📸 **1. Report**                             |                                 🏛️ **2. Review**                                 |                           🦺 **3. Repair**                           |                                    ✅ **4. Verify**                                     |
| :----------------------------------------------------------------------: | :------------------------------------------------------------------------------: | :------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: |
| Photo, category and a pin on the map. Your name is never shown publicly. | The city organization covering that spot checks the report, or asks for details. | A field worker is assigned, posts progress and uploads after photos. | Someone other than the worker checks the repair. Then you can say if it's really fixed. |

</div>

## 📖 New here? Start with the how-to-use guide

**[`HOW_TO_USE.md`](HOW_TO_USE.md)** is the quickest way to explore CivicEye. It walks through **one pothole report from start to finish** in 18 short steps, in plain words, telling you exactly **where to click and what to type** for every role:

| Part                   | Who                                                    | What happens                                                                                |
| ---------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 🛠️ **Setup (once)**    | Super Admin → Administrator → Worker                   | Create and verify the city organization, choose its problem types and area, invite the team |
| 📸 **Report**          | Citizen                                                | Create an account, verify the email, report the problem with photos and a map pin           |
| 🧭 **Route**           | Super Admin (only if no organization covers that spot) | Send the report to the right organization from **Reports to assign**                        |
| 🏛️ **Review & assign** | Administrator                                          | **Start review** → **Accept** → **Assign a worker**                                         |
| 🦺 **Repair**          | Worker                                                 | **Accept task** → **Start work** → **Submit for verification** with after photos            |
| ✅ **Verify & close**  | Administrator → Citizen → Administrator                | **Approved** → the citizen says **Yes, it is fixed** → **Close report**                     |

It uses example accounts (`test@superadmin.com`, `test@admin.com`, `test@worker.com`, `test@citizen.com`), shows the other choices at each step (ask the citizen a question, reject, decline, reopen), and ends with a **quick fixes** table for the usual problems: missing emails, faded buttons, "Not yet assigned" reports and invitation errors.

### ▶ Prefer to watch? There is a video guide

[![Watch the CivicEye video guide](docs/video-guide.jpg)](https://github.com/Galib-272/CivicEye_client_side/releases/download/video-guide/CivicEye-how-to-use.mp4)

A **10-minute walkthrough** of the same 18 steps, with a voice-over and on-screen captions: every click, every email, and the two-factor code on the phone. Click the picture to open the video, or find it on the **[video guide release page](https://github.com/Galib-272/CivicEye_client_side/releases/tag/video-guide)**.

## ✨ Features

### 🙋 For citizens

- **Report in four clear steps:** what's wrong, photos, where (map pin, device location or typed coordinates), and who can see it
- **Duplicate hint:** see similar reports nearby before you submit
- **Follow your reports:** a timeline of every status, information requests you can answer, and an "Is it fixed?" button at the end
- **Live notifications:** the bell updates the moment something changes, with no refresh
- **Continue with Google:** sign up or sign in with one click. It works for every account, including organization staff and Super Admins, and two-factor codes are still asked for
- **Live numbers on the home page:** public reports and fixed problems (resolved and closed) refresh every minute and when you return to the tab
- **Secure account:** email verification, password reset, two-factor codes, and a list of signed-in devices you can sign out

### 🏛️ For city organizations

- **Review queue** by status, with a workspace for each report: decisions, information requests, transfers, internal notes and public updates
- **Field work:** assign workers, follow their progress, and verify their completion photos
- **Worker app:** tasks, accept or decline, progress notes with photos, submit the finished work
- **Dashboard:** open work, volumes, review and repair times, workers, categories, areas and a 12-week trend
- **Audit log** of everything done in the organization

### 🛡️ For Super Admins

- Create and verify organizations, upload their service areas, and route reports no one covers
- Moderation cases, a platform-wide dashboard, a full audit log and email delivery health
- **Users:** search every account, suspend or deactivate one (it is signed out everywhere), and reactivate it later, always with a reason for the audit log

## 📱 Made for phones, in two languages

<p align="center">
  <img src="docs/screenshots/home-phone.png" alt="Home page on a phone in English" width="30%" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/screenshots/home-phone-bangla-dark.png" alt="Home page on a phone in Bangla, dark mode" width="30%" />
</p>

Every page is checked at 360 px wide, with no sideways scrolling. All 1,169 pieces of text exist in both English and Bangla, and a test makes sure neither language misses one.

## 🖼️ A closer look

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/map.png" alt="Public map of reports" /><p align="center"><b>Public map</b> with filters and organization areas</p></td>
    <td width="50%"><img src="docs/screenshots/report-detail.png" alt="A public report page" /><p align="center"><b>A public report:</b> status, organization and rough location</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/org-dashboard-light.png" alt="Organization dashboard" /><p align="center"><b>Organization dashboard</b> (sample data)</p></td>
    <td width="50%"><img src="docs/screenshots/how-it-works.png" alt="How it works page" /><p align="center"><b>How it works</b> for each kind of user</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/review-ai.png" alt="AI suggestion on a report, with a yellow box around the pothole" /><p align="center"><b>AI suggestion</b> for reviewers: the yellow box shows where it saw damage</p></td>
    <td width="50%"><img src="docs/screenshots/worker-task.png" alt="A field worker's task page" /><p align="center"><b>A worker's task</b> with the reviewer's instructions</p></td>
  </tr>
</table>

## 💡 What makes it solid

|                         |                                                                                                                                                                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ♿ **Accessible**       | Aims for WCAG 2.2 AA. Automated axe checks run on pages in both languages, plus a skip link, keyboard focus styles, and a list view of the map for screen readers                                                                                   |
| 🔒 **Private**          | Public pages never show the reporter, locations are rounded to about 100 m, and only the reporter and the organization see the photos                                                                                                               |
| 🍪 **Secure sessions**  | The session cookie is `HttpOnly`, so page scripts can't read it. "Continue with Google" is a plain link with no Google script on the page. A CSRF token is kept in memory only, and email links keep their token out of the address bar and history |
| 🧱 **Locked down**      | A Content Security Policy blocks scripts from any other website, plugins, framing and form posts to other sites. Every page also sends standard security headers                                                                                    |
| 🔗 **Typed end to end** | The API client is generated from the server's OpenAPI file. If the server changes and the website isn't updated, CI fails                                                                                                                           |
| 🌗 **Light and dark**   | Follows a saved choice with no flash on load, in a warm "retro" palette of teal, coral, mustard and sea green                                                                                                                                       |
| 🗺️ **Free maps**        | MapLibre GL with OpenFreeMap tiles (OpenStreetMap data, no API key). Without WebGL, location still works by device or typed coordinates                                                                                                             |

## 🏗️ Tech stack

| Purpose      | Technology                                                        |
| ------------ | ----------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Turbopack) and React 19                   |
| Language     | TypeScript                                                        |
| Styling      | Tailwind CSS 4 with a custom design system and SVG illustrations  |
| Data         | TanStack Query, `openapi-fetch` with types generated from the API |
| Forms        | React Hook Form and Zod                                           |
| Languages    | next-intl (English and Bangla, `/en/…` and `/bn/…`)               |
| Maps         | MapLibre GL and OpenFreeMap                                       |
| Live updates | Socket.IO client                                                  |
| Tests        | Vitest (unit), Playwright with axe (end-to-end and accessibility) |

## 🚀 Run it locally

You need **Node.js 24** and the [CivicEye API](https://github.com/Galib-272/CivicEye_server_side) running on port 4000.

```bash
git clone https://github.com/Galib-272/CivicEye_client_side.git
cd CivicEye_client_side
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000. It sends you to `/en` or `/bn`. The page http://localhost:3000/en/system-status shows whether the website can reach the API and its databases.

| Variable                           | Needed    | Purpose                                                                                  |
| ---------------------------------- | --------- | ---------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL`              | always    | Address of the API (`http://localhost:4000` locally)                                     |
| `API_PROXY_TARGET`                 | live only | The API's real address. The website forwards `/api/*` there, so cookies stay on one site |
| `NEXT_PUBLIC_REALTIME_URL`         | live only | Where live updates connect when the API is forwarded                                     |
| `API_PROXY_SECRET`                 | live only | Shared with the API so it can count each visitor's requests separately                   |
| `NEXT_PUBLIC_ENABLE_SYSTEM_STATUS` | no        | Show `/system-status` in a production build                                              |

`NEXT_PUBLIC_*` values end up in the browser, so they must never be secret.

<details>
<summary><b>All commands</b></summary>

| Task                                                                              | Command                                                            |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Develop                                                                           | `npm run dev`                                                      |
| Lint / format check / type check                                                  | `npm run lint` / `npm run format:check` / `npm run typecheck`      |
| Unit tests                                                                        | `npm test`                                                         |
| End-to-end and accessibility tests                                                | `npm run test:e2e` (first time: `npx playwright install chromium`) |
| Build / start                                                                     | `npm run build` / `npm start`                                      |
| Regenerate API types from `openapi/openapi.json`                                  | `npm run api:types`                                                |
| Copy the latest API file from the server folder next to this one, then regenerate | `npm run api:sync`                                                 |

</details>

<details>
<summary><b>Notes for developers</b></summary>

- **API types:** [`openapi/openapi.json`](openapi/openapi.json) is a copy of the server's API file, and [`src/types/api.generated.ts`](src/types/api.generated.ts) is generated from it. After an API change, keep both repositories side by side, run `npm run api:sync`, and commit both files.
- **Map worker:** MapLibre looks for its background worker next to its own code, which doesn't exist after bundling. [`scripts/copy-map-worker.mjs`](scripts/copy-map-worker.mjs) copies it to `public/vendor/` before `dev` and `build`.
- **Text:** all wording is in [`src/messages/en.json`](src/messages/en.json) and [`src/messages/bn.json`](src/messages/bn.json). Dates use the `Asia/Dhaka` time zone. The Bangla text still needs a review by a native speaker.
- **Rules live on the server:** pages hide what a user can't do, but every rule is enforced by the API.

</details>

## ✅ Quality checks

|     🧪 Unit tests     |     🎭 End-to-end tests     |         🌐 Pages         |  🗣️ Languages  |
| :-------------------: | :-------------------------: | :----------------------: | :------------: |
|        **38**         |           **194**           |          **43**          |     **2**      |
| translations, helpers | desktop and phone, with axe | public, workspace, admin | English, বাংলা |

The end-to-end tests run against a production build with a fake API, so they need no server. On top of that, every role (citizen, Super Admin, Org Admin, reviewer and worker) has been tested by hand against the real API, taking one report from "submitted" to "fixed and confirmed". Every push runs [GitHub Actions](.github/workflows/ci.yml): formatting, lint, the API types check, type checks, unit tests, end-to-end and accessibility tests on desktop and phone, and a dependency audit.

## ☁️ Deployment

| Part       | Platform                                     | Address                                                                                     |
| ---------- | -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 🖥️ Website | Vercel                                       | [civic-eye-client-side.vercel.app](https://civic-eye-client-side.vercel.app)                |
| ⚙️ API     | Render, with Neon PostgreSQL and Brevo email | [civiceye-api-ra28.onrender.com](https://civiceye-api-ra28.onrender.com/api/v1/health/live) |

Every push to `main` redeploys the website. On the free plan the API sleeps after 15 minutes without visitors, so the first page load afterwards can take about a minute. The full guide is in the server repository: [`docs/deploy.md`](https://github.com/Galib-272/CivicEye_server_side/blob/main/docs/deploy.md).

## 📂 Repositories

| Part                   | Repository                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------- |
| 🖥️ Website (this one)  | [Galib-272/CivicEye_client_side](https://github.com/Galib-272/CivicEye_client_side) |
| ⚙️ API, workers and AI | [Galib-272/CivicEye_server_side](https://github.com/Galib-272/CivicEye_server_side) |

## 📄 License

**CivicEye is proprietary software and is not open-source.**

© 2026 **Syed Ahmad Galib**. All rights reserved.

You may view this repository for personal inspection and evaluation. Copying, modifying, redistributing, publishing, or using this project's source code or substantial portions of it without prior written permission from the copyright holder is prohibited.

### License Documents

- **Client Side:** [View Client Side License](https://github.com/Galib-272/CivicEye_client_side/blob/main/LICENSE.md)

For permission requests, please open an issue in the respective repository.

<div align="center">

<br />

**Report it. Track it. See it fixed.** 🛠️

⭐ _If you find this project interesting, consider giving the repository a star!_

</div>
