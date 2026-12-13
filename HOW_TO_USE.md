# How to use CivicEye

This guide is for people who have never used CivicEye. It follows **one real problem** from the moment a citizen reports it until it is fixed and closed, and it tells you **where to click and what to type** at every step.

Website: **https://civic-eye-client-side.vercel.app**

Prefer to watch? **[▶ Watch the 10-minute video guide](https://github.com/Galib-272/CivicEye_client_side/releases/download/video-guide/CivicEye-how-to-use.mp4)**: the same 18 steps with a voice-over.

---

## The four people in this guide

| Role                                   | Example email         | What they do                                                                                            |
| -------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------- |
| **Super Admin** (CivicEye's own staff) | `test@superadmin.com` | Adds city organizations, checks they are real, invites their first administrator, handles stray reports |
| **Administrator** (city organization)  | `test@admin.com`      | Runs the organization: invites the team, reviews reports, assigns workers, checks the finished work     |
| **Worker** (city organization)         | `test@worker.com`     | Goes to the place, fixes the problem, sends "after" photos                                              |
| **Citizen** (anyone)                   | `test@citizen.com`    | Reports a problem and says whether it was really fixed                                                  |

The organization in the example is **Khulna North City Corporation**, and the problem is **a deep pothole near the train station**.

> **Important about emails:** the emails above are only examples. When you try this yourself, every role needs **its own real email address that you can open**, because CivicEye sends links (verify your email, invitations) to that address. One email = one account = one role. A Gmail trick works well: `yourname+admin@gmail.com`, `yourname+worker@gmail.com` and so on all arrive in your normal Gmail inbox, but CivicEye treats them as different accounts.

> **If an email does not arrive:** wait 2–5 minutes, then look in **Spam**, **Promotions** and **Updates** in your mailbox, or search for "CivicEye". Also check that the address was typed correctly. If it is in Spam, click **Not spam**.

---

## The journey at a glance

```
PART 1  Setup (once)
        Super Admin   → creates the organization and checks it is real
        Super Admin   → invites the administrator
        Administrator → joins, then invites the worker
        Worker        → joins

PART 2  One report, start to finish
        Citizen       → creates an account and reports the pothole
        Super Admin   → (only if no organization covers that spot) sends the report to the organization
        Administrator → reviews and accepts the report, assigns the worker
        Worker        → accepts the task, starts work, sends "after" photos
        Administrator → checks the photos and approves the work  → report is "Resolved"
        Citizen       → says "Yes, it is fixed"
        Administrator → closes the report                         → report is "Closed"
```

The report's status changes like this:
**Submitted → Under review → Accepted → Assigned → In progress → Awaiting verification → Resolved → Closed**

---

# PART 1 — Setup (done once)

## Step 1. The Super Admin account (`test@superadmin.com`)

A Super Admin **cannot sign up on the website**. Nobody can make themselves a Super Admin. The person who runs CivicEye creates this account once, from the server folder, with this command:

```bash
npm run admin:create
```

It asks for **Admin email** (`test@superadmin.com`), **Admin name**, and a **Password** typed twice.

**First sign-in as Super Admin (two-factor setup):**

1. Open the website and click **Sign in** at the top right.
2. **Email address:** `test@superadmin.com`, **Password:** your password → click **Sign in**.
3. You see **"Set up two-factor authentication"**. A Super Admin must use a second code for safety.
4. On your phone, install an authenticator app (**Google Authenticator** or **Microsoft Authenticator**).
5. In the app, tap **+** → **Scan a QR code** → scan the QR code on the screen.
   (If you can't scan, type the key shown under "Can't scan? Enter this key manually".)
6. The app now shows a 6-digit code for CivicEye. Type it into the box → click **Turn on two-factor**.
7. You see **"Save your backup codes"**. Click **Copy codes** and keep them somewhere safe (they help if you lose your phone) → click **I have saved my backup codes**.

**Every later sign-in:** email + password → **Sign in** → type the current 6-digit code from the app → **Verify**.
(Each code works only once. If it is refused, wait for the next code, it changes every 30 seconds.)

After signing in, the left menu has a red **CIVICEYE ADMIN** section: **Reports to assign, Platform, Admin, Moderation, Users, Categories, Audit log, Email delivery**.

---

## Step 2. Super Admin creates the organization

Signed in as `test@superadmin.com`:

1. Left menu → **Admin**.
2. In the box **Create an organization**, fill in:
   - **Organization name:** `Khulna North City Corporation`
   - **Official email domain:** the organization's official email ending, for example `knc.gov.bd`
3. Click **Create organization**. It appears in the list below with the state **Not verified**.
4. Click **Manage** next to it. Everything in the next steps happens on this **Manage** page.

---

## Step 3. Super Admin checks that the organization is real (verification)

CivicEye only sends reports to organizations it has checked. On the **Manage** page:

1. Find **Verification contact** and fill in a real person at the organization:
   - **Contact name:** e.g. `Rahim Uddin`
   - **Job title:** e.g. `Chief Engineer`
   - **Official email:** an address **on the official domain**, e.g. `contact@knc.gov.bd`
     (It must end with the domain you entered in Step 2. That is how CivicEye knows it is really the organization.)
2. Click **Send confirmation link**. The state becomes **Verification pending**.
3. **The contact person** opens that email and clicks the link. They see "Thank you. You have confirmed…". They do **not** need a CivicEye account.
4. Back on the **Manage** page (reload it), the contact now shows **Confirmed on …**.
5. Click **Approve verification**. The state becomes **Verified**.

---

## Step 4. Super Admin tells CivicEye what the organization handles and where

Still on the **Manage** page. This step decides which reports go to this organization **automatically**. If you skip it, reports will not reach the organization by themselves, and the Super Admin must send each one by hand (see Step 9).

**A. Problem types (categories)**

1. Find **Issue categories handled**.
2. Tick every problem type the organization fixes, e.g. **Pothole**, **Blocked drain**, **Broken streetlight**.
3. Click **Save**.

**B. The area it covers (service area)**

1. Find **Add a service area**.
2. **Area name:** e.g. `Khulna North`
3. **GeoJSON file:** click it and choose a map file of the area (a `.geojson` or `.json` file that draws the area's border).
   Photos (`.jpg`, `.png`) can't be chosen here. They are greyed out on purpose, because this box only takes map files.
4. Click **Upload**. The area's outline appears under **Service areas**.

From now on, a **Pothole** report whose pin is **inside** that area goes straight to Khulna North City Corporation.

---

## Step 5. Super Admin invites the organization's administrator

Still on the **Manage** page:

1. Find **Invite someone**.
2. **Email address:** `test@admin.com`
3. **Role:** **Administrator**
4. Click **Send invitation**. It appears under **Pending invitations** (an invitation is valid for 7 days).

You can now sign out: avatar (round letter) at the top right → **Sign out**.

---

## Step 6. The administrator creates an account and joins (`test@admin.com`)

1. Open the website → **Sign in** → **Create an account**.
2. Fill in **Full name** (e.g. `Ahmad Karim`), **Email address** `test@admin.com`, **Password** (at least 12 characters) and **Repeat password** → click **Create account**.
3. You see **"Check your email"**. Open the mailbox of `test@admin.com` and click the link in the **verify your email** message. You see **"Your email address is verified."** → click **Continue**.
4. Sign in as `test@admin.com` (if you are not signed in already).
5. Open the **invitation email** (the one sent in Step 5) in the same mailbox and click its link.
6. On the **Accept invitation** page click **Accept invitation**.
7. You see **"You joined Khulna North City Corporation as Administrator."** → click **Open the organization**.

The left menu now has a red **KHULNA NORTH CITY CORPORATION** section: **Overview, Review reports, Analytics, Audit log**.

**Two messages you might see here, and what they mean:**

- **"You do not have permission to do this."** You are signed in with a **different account** (for example still the Super Admin or a citizen). An invitation can only be accepted by the account with **exactly** the invited email. Sign out, sign in as `test@admin.com`, and open the invitation link again.
- **"This invitation link is incomplete."** You opened or refreshed the invitation page **after** it was already used. If the left menu already shows the organization, you have joined, so ignore it.

---

## Step 7. The administrator invites the worker

Signed in as `test@admin.com`:

1. Left menu, under **KHULNA NORTH CITY CORPORATION** → **Overview**.
2. Scroll to **Members** → **Invite someone**.
3. **Email address:** `test@worker.com`
4. **Role:** **Worker**
5. Click **Send invitation**. It appears under **Pending invitations**.

Double-check the address under **Pending invitations**. If it is misspelled, the email goes nowhere. Click **Revoke** and send it again to the right address.

(You can invite a **Reviewer** the same way. A reviewer can do the administrator's review steps. In this guide the administrator does them.)

Sign out.

---

## Step 8. The worker creates an account and joins (`test@worker.com`)

Same as Step 6, with the worker's email:

1. **Sign in** → **Create an account** → Full name (e.g. `Jamal Hossain`), `test@worker.com`, password → **Create account**.
2. Open the verify email in `test@worker.com`'s mailbox → click the link → **Continue**.
3. Sign in as `test@worker.com`.
4. Open the **invitation email** → click its link → **Accept invitation**.
5. You see **"You joined Khulna North City Corporation as Worker."**

The worker's left menu now has **My tasks**. Sign out.

**Setup is finished.** The organization is verified and has an administrator and a worker.

---

# PART 2 — One report, from start to finish

## Step 9. The citizen creates an account (`test@citizen.com`)

1. Open the website → **Sign in** (top right) → **Create an account**.
   (Or click **Continue with Google** to use a Google account instead.)
2. **Full name:** e.g. `Rina Akter`, **Email address:** `test@citizen.com`, **Password** (at least 12 characters), **Repeat password**, **Preferred language for emails** → click **Create account**.
3. Open the mailbox of `test@citizen.com` → click the link in the verify email → **"Your email address is verified."** → **Continue**.
   You **must** verify the email before you can report. If you lost the email: avatar → **Account** → **Send a new verification email**.

---

## Step 10. The citizen reports the pothole

Signed in as `test@citizen.com`:

1. Click the orange **Report an issue** button (top right, or on the home page).
2. **What's the problem?**
   - **Category:** **Pothole**
   - **Short title:** `Deep pothole near the train station` (5–120 characters)
   - **Description:** `A deep pothole full of water. Rickshaws fall into it. It has been there for 1 week.` (10–2,000 characters)
3. **Photos**
   - Click **Add photos** → choose 1 to 5 photos of the problem (JPEG, PNG or WebP, up to 10 MB each).
   - Wait until each photo says **Ready**.
4. **Where is it?**
   - Tap the map where the pothole is (a pin appears; drag it to fine-tune), **or** click **Use my location**.
   - **Location description (optional):** `In front of the train station main gate`
5. **Who can see it**
   - **Public:** anyone can see the report (never your name), with the location shown roughly (about 100 m).
   - **Private:** only you and the organization.
6. Click **Submit report**.

The report opens. It has a code like **CE-8751-NDZ1** and the status **Submitted**. You can find it any time in the left menu → **My reports**.

**Look at "Responsible organization" on the report page:**

- **Khulna North City Corporation** + _"Sent automatically to the organization for this area"_: the pin was inside the service area. **Skip Step 11** and go to Step 12.
- **Not yet assigned** + _"No organization covers this location yet; a CivicEye administrator will assign it"_: the pin is outside every organization's area, or no organization handles that category (or Step 4 was skipped). Go to **Step 11**.

Sign out.

---

## Step 11. Super Admin sends the report to the organization (only if "Not yet assigned")

Signed in as `test@superadmin.com` (with the 6-digit code):

1. Left menu → **Reports to assign**. The report **CE-8751-NDZ1 · Deep pothole near the train station** is listed with "No organization covers this point."
2. **Organization:** choose **Khulna North City Corporation**.
3. **Reason:** type at least 5 characters, e.g. `The train station is in Khulna North's area`.
   The **Assign** button stays faded until the reason is at least 5 characters long. Every Super Admin decision is saved with its reason.
4. Click **Assign**. The report disappears from the list.

The citizen's report page now shows **Khulna North City Corporation** with _"Assigned by a CivicEye administrator"_.

Tip: to stop this happening again, do **Step 4** (categories and service area) for the organization.

Sign out.

---

## Step 12. The administrator reviews and accepts the report

Signed in as `test@admin.com` (the bell at the top shows _"A new report is waiting for review."_):

1. Left menu → **Review reports**. The page **Reports to review** has tabs: **New, Under review, Waiting for citizen, Accepted, In work, To verify, Resolved or closed, Rejected or withdrawn**. The number in brackets is how many reports are in each tab.
2. Click the **New** tab → click **Deep pothole near the train station**.
   (Organizations never see who reported it.)
3. Look at the photos, the exact location, and the **AI suggestion** and **Possible duplicates** boxes if shown.
4. Under **Decision**, click **Start review**. Status: **Under review** (the citizen is told).
5. Now choose one of these:
   - **Accept** (what we do here): click **Accept** → check **Category** (change it if the citizen chose wrong) → **Message to the citizen** (optional, shown publicly), e.g. `Thank you, we will fix this soon.` → click **Accept report**. Status: **Accepted**.
   - **Ask for more information**: type a **Question for the citizen** → **Send question**. The report moves to **Waiting for citizen**. The citizen answers on their report page (**Your answer** → **Send answer**), then you continue here.
   - **Reject**: choose a **Reason**, write an **Explanation for the citizen** → **Reject report**. The journey ends here.

The report is now in the **Accepted** tab (not **New** any more).

---

## Step 13. The administrator assigns the worker

Still signed in as `test@admin.com`, on the same report (or **Review reports** → **Accepted** tab → open it):

1. Scroll to the **Work** box. It says **No worker assigned yet**.
   (If it says **"Your organization has no active workers yet"**, the worker hasn't accepted their invitation. Go back to Step 8.)
2. Click **Assign a worker**.
3. **Worker:** choose **Jamal Hossain**.
4. **Instructions for the worker (optional):** `Fill the pothole in front of the station gate.`
5. Click **Assign**. Status: **Assigned**. The report moves to the **In work** tab.

Sign out.

---

## Step 14. The worker accepts the task and starts work

Signed in as `test@worker.com` (the bell shows _"You have a new task."_):

1. Left menu → **My tasks**. The tabs are **To accept, In progress, Waiting for verification, Done**.
2. Click the **To accept** tab → open **Deep pothole near the train station**.
   You see the instructions, the location and **Photos from the report**.
3. Click **Accept task**.
   (If you can't do it, click **Decline**, write why → **Decline task**. The administrator then picks another worker.)
4. When you start working, click **Start work**. Status: **In progress** (the citizen is told _"Work on your report has started."_).

---

## Step 15. The worker sends the finished work

Still on the task page as `test@worker.com`. You see three boxes:

- **Progress update** (optional): only for "half done" news. Write **What has been done so far?**, optionally **Add photos**, then **Add update**. You can skip it.
- **Return task** (only if the place is unsafe or you can't finish): write why → **Return task**.
- **Submit completed work**: use this one when the job is done:

1. **What was done?** At least 10 characters, e.g. `Filled the pothole with stones and asphalt. The road is smooth now.`
2. **After photos (1 to 5):** click **Add photos** → choose photos of the fixed road. Wait until they finish uploading.
3. The **Submit for verification** button turns orange (it stays faded until the text has 10 characters **and** at least one photo is ready) → click it.

Status: **Awaiting verification**. The task moves to **Waiting for verification**. Sign out.

---

## Step 16. The administrator checks the work and approves it

Signed in as `test@admin.com` (the bell shows _"Completed work is waiting for verification."_):

1. Left menu → **Review reports** → **To verify** tab → open the report.
2. Scroll down to the **Verify the work** box (it is a box on the page, not a button).
3. Compare **Before (report photos)** with **After (completion photos)**.
4. **Result:** choose one:
   - **Approved** (what we do here): the work is good.
   - **More evidence needed** or **Rejected**: write **What is wrong or missing?**. The report goes back to **In progress** and the **same worker** fixes it and sends it again (Step 15).
5. Click **Save verification**.

Status: **Resolved**. The report moves to **Resolved or closed**. The citizen gets _"Your report was resolved. Let the organization know whether it is fixed."_ Sign out.

---

## Step 17. The citizen confirms the fix

Signed in as `test@citizen.com`:

1. Click the **bell** at the top → open the notification, **or** left menu → **My reports** → **Deep pothole near the train station**.
2. The report shows **Resolved**, with **How it was fixed** and the after photos.
3. Under **Is it fixed?** choose:
   - **Yes, it is fixed** (what we do here), or
   - **No, it is not fixed**: the organization is told and can reopen the report.
4. **Comment (optional):** `Thank you, the road is fine now.` → click **Send**.

The page shows **"You said: Yes, it is fixed"**. Sign out.

---

## Step 18. The administrator closes the report

Signed in as `test@admin.com`:

1. Left menu → **Review reports** → **Resolved or closed** tab → open the report.
2. In the **Work** box, **Citizen feedback** shows **Says it is fixed**.
3. Click **Close report**. (Closing ends the case. A closed report cannot be reopened.)
   (If the citizen said **it is not fixed**, click **Reopen** instead → write the reason → **Reopen report**, then assign a worker again from Step 13.)

Status: **Closed**. 🎉 **The journey is complete.**

(If nobody clicks **Close report**, CivicEye closes a resolved report by itself 14 days later.)

---

## After the journey: where to see the result

- **Home page:** the **Resolved** number goes up (it counts Resolved and Closed reports; it refreshes every minute).
- **Reports** and **Map** (top menu): the report shows as **Closed** (if it was public).
- **Status timeline** on the report page: every step with its date and who did it.
- **Analytics** (administrator): how many reports and how fast they were fixed.
- **Platform** (Super Admin): numbers for the whole site.
- **Audit log**: a permanent record of every important action.

---

## Other things each role can do

**Citizen**

- **Edit report**: on your report page, only while it is still **Submitted**.
- **Withdraw report**: while it is **Submitted** or **Needs information** (this cannot be undone).
- **Notifications** (left menu): choose which updates are also sent by email.
- **Account** (left menu): change your name, language and password, turn on two-factor, see signed-in devices.
- **Forgot your password?** on the sign-in page sends a reset link.

**Administrator**

- **Overview**: change members' roles (**Administrator / Reviewer / Worker**), **Remove** members, **Revoke** invitations, edit the public profile.
- On a report: **Internal notes** (only the organization sees them), **Public updates** (everyone sees them), **Transfer** (send the report to another organization), **Reassign to another worker**.

**Worker**

- **Availability** on **My tasks**: switch off when you can't take new tasks.

**Super Admin**

- **Moderation**: reports or updates that people flagged; hide or restore them.
- **Users**: find any account and **suspend** or **reactivate** it (a reason is required).
- **Categories**: add or switch off problem types.
- **Email delivery**: see emails that failed to send and retry them.

---

## Quick fixes for common problems

| What you see                                                      | Why                                                                 | What to do                                                           |
| ----------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------- |
| No email arrived                                                  | Spam folder, slow delivery, or a typo in the address                | Wait 5 min, check Spam/Promotions, check the spelling, send it again |
| Can't choose a photo in **Add a service area**                    | That box only takes map files (`.geojson` / `.json`)                | Add photos when reporting (Step 10), not there                       |
| Report says **Not yet assigned**                                  | No organization's area or categories cover that spot                | Super Admin: Step 11 (and Step 4 for the future)                     |
| **Assign** / **Submit for verification** button is faded          | A required field is too short or empty                              | Reason ≥ 5 characters; work description ≥ 10 characters + 1 photo    |
| **"You do not have permission to do this."** on Accept invitation | Signed in with a different email                                    | Sign out, sign in with the invited email, open the link again        |
| **"This invitation link is incomplete."**                         | The invitation was already used                                     | If the organization shows in the left menu, you're done              |
| **New (0)** in Review reports                                     | The report was already started or accepted                          | Look in the other tabs (Under review, Accepted, …)                   |
| **My reports** is empty for the administrator                     | My reports only lists reports _you_ made as a citizen               | Use **Review reports** for the organization's reports                |
| The first page load is slow                                       | The free server sleeps when unused and takes about a minute to wake | Wait, then reload                                                    |
| 6-digit code refused                                              | The code was already used or expired                                | Wait for the next code in the app (every 30 seconds)                 |
