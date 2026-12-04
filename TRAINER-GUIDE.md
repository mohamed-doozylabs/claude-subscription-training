# Trainer Guide: Claude for Software Teams (2-hour workshop)

**Setup:** participants use **Free** accounts, and you use **Pro**.
**Materials reviewed:** decks 00–05 and the Workshop Prompt Sheet PDF.
**Built for you:** `workshop-sample-repo/` (the TODO API the exercises need) and `trainer-demo-assets/` (the files for the Module 3 and Module 4 demos).

---

## 1. Summary of the review

The content is well designed. The modules follow one arc (Brief → Build → Connect → Delegate), and the prompts are ready to paste. Six things need fixing before you deliver it:

| # | Issue | Impact | Fix |
|---|---|---|---|
| 1 | **The sample repo didn't exist.** Modules 1, 3 and 4 depend on it. | Blocker | Done: `workshop-sample-repo/` is built and has intentional gaps. Push it to a **public** GitHub repo (see §3). |
| 2 | **Gmail / Calendar / Drive may not work on Free.** On claude.com/pricing, *Claude for Google Workspace (beta)* shows **No** for Free. A support snippet says Free can connect **one tool**. | Module 3, prompt 4 could fail for the whole room | Make prompt 4 a **trainer demo**. Free hands-on uses **GitHub only**. |
| 3 | **Cowork is not listed under Pro** on the pricing page today. It appears only in the Team plan section. | Module 4 Cowork demo might not be available to you | Open Cowork on your Pro account **this week**. If it's missing, run the same release-2.4 task in Claude Code (fallback in §5). |
| 4 | **Free = Sonnet and Haiku only (no Opus).** | Demos on Opus will look better than what participants get | Use **Sonnet** for every demo of a free feature (Modules 1–3). Use Opus only in Module 4. |
| 5 | Slides for the Module 1–3 demos say **"TRAINER DEMO · PAID ACCOUNT"**, but those features are free. | Participants may think they can't do them | Relabel those slides to **"TRAINER DEMO"**, or say: *"I'm on Pro for speed, but everything in Modules 1–3 works on your free account."* |
| 6 | Module 1 needs GitHub connected (step 3), but connecting isn't taught until Module 3. | Lost minutes in a 13-minute slot | Make connecting GitHub and turning on memory **pre-work** (email in §3). |

**Status: the slides are updated** (originals are backed up in `originals/`). Deck 00 slides 5–6, deck 01 slides 7–8, deck 02 slide 4, deck 03 slides 2 and 7–9, deck 04 slide 3 and deck 05 slides 3 and 5 now match §2, including speaker notes. The prompt sheet PDF is rebuilt to match. Its source is `prompt-sheet-source/prompt-sheet.html`, and the old PDF is in `originals/`. To regenerate the PDF after editing the HTML, print the HTML to PDF from Chrome.

---

## 2. What runs where (Free hands-on vs. Pro demo)

Checked against claude.com/pricing on 2026-12-04. **Re-check on a free account 2–3 days before the session.**

| Feature | Free | Pro | In this workshop |
|---|---|---|---|
| Memory across chats | Yes | Yes | **Hands-on** (M1) |
| Styles | Not listed on pricing page (has been free) | Yes | **Hands-on** (M1). Check it in the dry run |
| Projects | Up to 5 | Unlimited | **Hands-on** (M1) |
| Artifacts | Yes | Yes | **Hands-on** (M2) |
| GitHub integration | Connectors: Yes (limits apply) | Yes | **Hands-on** (M3) |
| Google Drive / Gmail / Calendar | Workspace beta: **No**. Possibly one connector only | Yes | **Demo** (M3, prompt 4 and the four-source chain) |
| Research | **No** | Yes | Optional demo (wrap-up) |
| Opus model | **No** (Sonnet and Haiku) | Yes | Demo only (M4) |
| Claude Code | **No** | Yes | **Demo** (M4) |
| Cowork | Not listed | Not listed for Pro (Team only) | **Demo if available**, otherwise fallback |
| Claude in Chrome | **No** | Yes | Not used |
| Delegation brief (M4 hands-on) | Yes (plain chat) | n/a | **Hands-on** (M4) |

**Rule for the room:** Modules 1–3 are **"you do it"**. Module 4 is **"watch me, then write the brief"**.

---

## 3. Preparation checklist

### One week before
- [ ] Push the sample repo to a **public** repo on your GitHub:
  ```bash
  cd workshop-sample-repo
  ```
  ```bash
  gh repo create workshop-todo-api --public --source=. --push
  ```
- [ ] Make a separate **private or demo repo** named `payments-repo` from `trainer-demo-assets/refunds-demo/payments-repo/`. Upload `Refunds-v2-design.md` to your Google Drive as a Google Doc titled **"Refunds v2 design"**.
- [ ] Create a calendar event **"Refunds v2 design review"** for tomorrow, with two attendees (use test addresses you own).
- [ ] Put `trainer-demo-assets/release-2.4/` somewhere Cowork can reach it.
- [ ] Confirm on **your Pro account**: Cowork exists, Claude Code runs on the repo, and Drive/Gmail/Calendar connectors are connected.
- [ ] Make or borrow a **free test account** and run all of Modules 1–3 on it. Note any UI path that differs from the slides, and check for a "one connector" limit.
- [ ] Fill in the repo link on deck 00 slide 6, deck 03 slide 8 and the prompt sheet.

### Pre-work email to participants (send 2–3 days before)
> Before the session (10 min):
> 1. Sign in at claude.ai with a **personal** free account.
> 2. Settings: make sure **memory** is turned on.
> 3. Customize → Connectors → **GitHub Integration → Connect** with a personal GitHub account.
> 4. Open this repo once: `<your repo URL>`
> 5. Save the attached prompt sheet PDF.
> Don't run any prompts beforehand. Save your free usage for the session.

### Day of (15 min before)
- [ ] Reset the sample repo to a clean state: `git reset --hard && git clean -fd` (inside `workshop-sample-repo`)
- [ ] Open your tabs in this order: decks, claude.ai (Sonnet), Claude Code terminal, Cowork.
- [ ] Open the prompt sheet in a tab to paste from.
- [ ] Put the repo URL and prompt sheet link on a slide or in chat.

---

## 4. Run sheet, module by module

### 0:00–0:05 · Opening (deck 00)
- Slide 4: explain the two labels. **Coral = watch. Teal = do.**
- Slide 5: use the corrected table from §2. Say plainly: *"Claude Code and Cowork need Pro, so I'll demo those. Everything else you do yourselves."*
- Slide 7: **announce pairs now.** Seat people in pairs, so that anyone who hits the usage limit already has a partner.

### 0:05–0:30 · Module 1: Memory, Styles & Projects
**Demo (5 min, Pro on Sonnet):** run the refund function **without** context, then **inside a project with the Code Reviewer style on**. Show the difference.

**Answer key for the refund function.** Check that the briefed answer finds these:
- **High:** no null check (`p` may be undefined).
- **High:** `amt` isn't validated. It could be negative, NaN, or more than the amount, so the refund could add money or go negative.
- **High:** race condition between `find` and `save` (double refund).
- **Medium:** no idempotency.
- **Medium:** no audit trail.
- **Medium:** float maths on money.
- **Low:** no types.

**Hands-on (13 min):**
1. Prompt A (memory). Then, in a **new** chat, ask: "How do I like code changes shown?"
2. Prompt B (style).
3. Prompt C, then in the project's knowledge click **+ → GitHub** and add the sample repo. If GitHub doesn't work, upload `README.md` instead.
4. Prompt D (test it).
5. Prompt E (curate). This step is **optional**, so skip it if time is short.

**Snags:**
- Memory not recalled. Check that it's turned on, wait a moment, or use "remember that…".
- The project picker doesn't show the repo. GitHub isn't connected, so connect it or upload the README.

### 0:30–1:00 · Module 2: Artifacts
**Demo (6 min):** the rate-limit calculator in 4 turns. On turn 4, deliberately say *"change nothing else."*

**Hands-on (16 min), to save usage:** person 1 in each pair builds **A (sprint calculator)**, and person 2 builds **B (expiry tracker)**. At the halfway point they swap screens and each runs the other's iteration prompts on their own artifact if they have usage left.

**Check the sprint calculator maths.** Example inputs: 5 people, 10 days, 2 holiday-days, 20% meetings, 0.7 focus.
- Person-days: (5×10 − 2) = 48.
- Hours: 48 × 8 = 384.
- After meetings: × 0.8 = 307.2.
- After focus factor: × 0.7 = **215 h**.
- Story points: 215 ÷ 6 ≈ **35.8 pts**.

If Claude assumed a different hours-per-day, that's a good teaching moment: *"tell it the assumption, change nothing else."*

### 1:00–1:30 · Module 3: Connectors
**Demo (6 min, Pro):** run the **four-source chained prompt**: Drive doc, then payments-repo, then Calendar, then a draft in Gmail. When Claude asks to send, **decline on screen**.

**Spec-vs-code gaps Claude should find** (the planted ones in `payments-repo/src/refunds.ts`):
1. No 2-decimal check. `NaN` passes too, because `NaN <= 0` is false.
2. No guard against refunding more than the captured amount.
3. No `Idempotency-Key` handling.
4. Read-then-write race.
5. Only `requireAuth`, with no `refunds:write` role check.
6. No audit log.
7. No `409` when the payment isn't in `captured` state.

**Hands-on (14 min, GitHub only):** prompts 1–3 on the sample repo's `src` folder. Show prompt 4 **as part of your demo**, not as a hands-on step.

**Answer key for prompt 2 (validation gaps in the sample repo):**

| File | Route | What's unchecked |
|---|---|---|
| `src/routes/todos.ts` | `POST /todos` | `title` (missing, empty, over 200 characters, not a string), `dueDate` format, `ownerId` type |
| `src/routes/todos.ts` | `PATCH /todos/:id` | `id` isn't validated. The body goes straight into `Object.assign`, so a request can overwrite `id`, `createdAt` and `done`, and can add unknown fields (mass assignment) |
| `src/routes/users.ts` | `POST /users` | `name` and `email` are missing or not checked for format |
| `src/routes/todos.ts` | `GET /todos` | No pagination (not validation, but it's the Module 4 brief task) |

Validation is already in place on `GET /todos/:id` and `DELETE /todos/:id`. If Claude flags those two, it's a **false positive**, and you can use that to teach "verify the claim."

### 1:30–1:55 · Module 4: Claude Code & Cowork (Pro demo)
**Claude Code demo (8 min)** in `workshop-sample-repo`:
1. Run `/init` and review the CLAUDE.md it writes. Check that the test command is `npm test`.
2. Press **Shift+Tab** for plan mode and paste the demo prompt from slide 5.
3. Ask for one change to the plan, then approve it.
4. Watch it edit files and run `npm test`. There are 5 tests now, and there should be more when it finishes.
5. Show `git diff` and ask for a Conventional Commit message.
6. **Afterwards:** run `git reset --hard && git clean -fd` so the repo is ready for the next delivery.

**Cowork demo (5 min):** use the `release-2.4` folder and the slide 6 prompt. **Expected gap list:**
- No **migration note** for the breaking `POST /todos` change (#140).
- The security fix (#139) isn't flagged as a security fix, and there's no record that the security contact was notified.
- The API reference docs weren't updated for `page` and `limit`.
- No product-owner review is recorded.

**Fallback if Cowork isn't available on your plan:** run the same prompt in Claude Code, pointed at the `release-2.4` folder. It shows the same delegation idea. Say: *"Cowork does this from the desktop app for non-code work."*

**Hands-on (5 min, Free):** the delegation-brief prompt. Suggest the task **"add pagination to GET /todos"**. It connects to the repo they just read, and you can show their brief on screen afterwards as the one you'd hand to Claude Code next.

**Optional stretch, if time allows:** paste one participant's brief into Claude Code live and run it in plan mode only. It's a strong closing moment.

### 1:55–2:00 · Wrap-up
- Do the first-week plan, and ask people to name their Wednesday tool out loud.
- Fix the plan slide: Research is **Pro**. Cowork is Team-listed on pricing, so tell people to check.
- Share the repo link and prompt sheet again.

---

## 5. Contingency plan

| Problem | What to do |
|---|---|
| A participant hits the free usage limit | They pair with their partner, who drives. The pairs are already set from the opening. |
| GitHub won't connect (org policy or SSO) | Use a personal GitHub account, or upload the `src/` files and README to the chat directly. |
| A whole-room GitHub outage | Share the repo as a zip, and have people upload `src/routes/todos.ts` and `users.ts`. |
| Styles menu looks different on Free | Paste prompt B at the top of the project instructions instead. |
| Cowork is missing on Pro | Use the Claude Code fallback above. |
| A demo behaves unexpectedly | Keep screenshots or a short recording of each Pro demo from your dry run as a backup. |
| Running long | Cut M1 step 5, the second M2 iteration, and the M3 prompt 3 discussion. **Don't cut the M4 brief.** |

---

## 6. Answer-key quick reference (for walking the room)
- **M1:** the refund bugs are null check, amount validation, race, idempotency, audit, and float money.
- **M2:** sprint calculator example = 215 h, about 36 pts.
- **M3:** validation gaps in POST /todos, PATCH /todos/:id and POST /users. GET /:id and DELETE are fine.
- **M4:** release gaps are the migration note, the security callout, the API docs and the PO review.
