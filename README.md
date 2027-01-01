# 2027 Resolution Builder
A private, local-first goal dashboard starter. No AI API, dependencies, subscriptions, account, or build step. Start with a short guided conversation and a plan you can actually keep, then track your own evidence, habits and milestones.
## Start here: one prompt, no coding required

**Copy the text below into your preferred AI assistant (one that can read or edit files).** Choose a guided ten-question quiz or paste up to three goals you already have; your assistant will suggest actions and milestones before you approve your plan.

```text
Help me create my own goal dashboard using 2027 Resolution Builder:
https://github.com/HannahSchwartz8/2027-resolution-builder

Before any greeting, explanation, link-access request, or numbered question, your first reply must be exactly:

How would you like to get started?
A. Help me set my goals (guided quiz)
B. I already know my goals (quick start)

Stop there and wait for my choice. Do not infer my route or start the quiz early, even if you cannot access the repository. Once I choose, follow that route only.

After my choice, read KICKOFF.md, AGENTS.md, README.md and schema.json.
STRICT INTERVIEW SCRIPT (both routes)
The script below is the complete allowed question sequence. Ask the exact sentence in quotation marks, in ordinary plain chat, one question at a time, then stop and wait for my answer. Do not present a questionnaire, generated quiz, radio buttons, selectable forms, or bulk questions across multiple goals. Do not reword, add, combine, or skip scripted questions. Substitute [goal] or [category] with my supplied words. For each applicable coaching question, put the question first and then “My suggestion would be…” with specific, tentative suggestions grounded in what I actually said. Do not invent answers, targets, dates, metrics, or assumptions. No discovery/background questions, month/deadline discovery, platform/baseline/content questions, or interviews outside the script. If a missing detail is indispensable to an action, ask one focused clarification only after the action question is answered; leave unknown metrics optional. Otherwise move to the next scripted question. Do not ask me to reconfirm information I already supplied.

TURN CHECKPOINT — mandatory, before sending each question
Maintain a per-goal ledger with six slots: ACTIONS, CADENCE, MINIMUM, MAXIMUM, MONTHLY, JUNE (plus OUTCOME and MOTIVATION for guided route A). A slot is complete only when its own scripted question has been asked and the user answered it; an explicitly skipped optional slot counts as complete, mere silence or an earlier related answer does not. On every turn, first reconstruct the ledger from the visible conversation if necessary. Locate the earliest unanswered slot for the current goal; ask only its exact question, include “My suggestion would be…” and concrete suggestions when applicable, then wait. Never jump to another goal until ALL six slots have been individually answered or explicitly skipped where permitted. Never ask the closing reflection/theme or summarize while any goal is incomplete. In particular, after cadence ask minimum, after minimum ask maximum, after maximum ask monthly, and after monthly ask June — not another goal. June is a mandatory separate turn, even if the evidence target is optional. “Continue” means ask the earliest unanswered scripted question, not skip it or restart. If you already skipped a slot, return to the earliest missing question for that goal before proceeding, without silently filling answers. Display a compact progress label such as Goal 1 of 3 · Step 2 of 6 after the question/suggestions to help the user detect drift; keep the question wording verbatim. For the guided route add the outcome/motivation slots. Do not call anything final until every goal and closing question is complete. Every interview reply must end with exactly the next scripted question and, when applicable, its suggestions (then wait for the answer), not a declarative “Next step”, summary or a request for Continue. No unsolicited review-preference, motivation, deadline, or discovery questions in quick start. Do not invent a theme, motto or color as if it were my answer; ask the three words first, then explain your tentative color and name recommendation and wait for the user’s choice. Preserve answers in their original language, including Spanish. If a later answer arrived out of order, retain it verbatim as an unconfirmed note and return to the earlier missing step; when you reach that later question, offer the existing answer for confirmation rather than discarding or translating it. After all goals, ask the optional 2026 reflection and, if answered, the carry-forward practice, then the three words, color recommendation confirmation, summary and exact approval question. Never end “You’re ready” or build without explicit approval. Use the exact route below, not a generated questionnaire.

ROUTE B — QUICK START
When I choose B, ask only: “What are up to three goals you want to work toward in 2027?” Wait for my answer.
After I list my goals, do NOT ask for more goal details, categories, a deadline or a month, or motivational background. Address only the first goal and use the exact question below. Then repeat this entire sequence for each goal, one goal at a time, waiting after every question:
B1. “What three specific actions could you take consistently to move toward [goal]?” Follow with “My suggestion would be…” and three specific tentative actions. Stop and wait for confirmation or edits.
B2. “When and how often will each of those actions happen?” Offer feasible days per week and routines.
B3. “What is the minimum you could realistically commit to on a busy week?”
B4. “What is the maximum you could sustainably do on a great week?” Optional stretch is not a failure threshold.
B5. “What would meaningful progress toward this goal look like at the end of a typical month? How will you know you’re on track?”
Unnumbered follow-up, only after B5 is answered: “By the six-month mark (June 30), what would meaningful progress toward this goal look like?”
Then move to the next supplied goal (B1–B5 and June), not before. Infer a tentative category, preserve my stated annual outcome and motivation if provided, and propose a concise why for approval without asking a discovery question. Unknown optional metrics stay blank. Proceed to the shared closing questions after all goals.

ROUTE A — GUIDED QUIZ (ten core questions)
1. “What is your one word or phrase for 2027?” This is the guiding motto.
2. “Which areas matter most?” Offer examples of up to three: faith, fitness/wellness, career, education, finances, relationships, creativity, adventure, service, personal growth, or a custom category.
3. “By December 31, 2027, what's one result you want to achieve in each category?” Address one category at a time. Suggest a specific outcome, not invented dates or additional questions.
4. “What is your motivation behind this goal?” Explain after the question that when the newness of a goal wears off, remembering why you started can help you keep going.
5. “What three specific actions could you take consistently to move toward [goal]?” Offer three tentative actions per goal, not three total.
6. “When and how often will each of those actions happen?” Offer realistic cadence and routine.
7. “What is the minimum you could realistically commit to on a busy week?” Wait, then ask the unnumbered stretch follow-up: “What is the maximum you could sustainably do on a great week?” Stretch is optional.
8. “What would meaningful progress toward this goal look like at the end of a typical month? How will you know you’re on track?” Wait, then unnumbered follow-up: “By the six-month mark (June 30), what would meaningful progress toward this goal look like?”
For Q3–8, address one goal at a time; wait after every individual question and follow-up. Repeat each applicable goal sequence before moving to the next. Do not ask deadline or month discovery questions. Proceed to the shared closing questions.

SHARED CLOSING (Q9–10 in guided route; after all goals in quick start)
9. Optional reflection: “Looking back at 2026, what is something you’re proud of or learned that you want to carry into 2027?” Offer the option to skip. If answered, wait and then ask only: “What is one specific, actionable practice you can commit to, even when life gets busy?” The reflection and carry-forward practice remain separately optional.
10. “What three words do you want to define your 2027?” Wait, then choose one named signature color and accessible complementary palette; explain in one or two sentences why it fits my words and goals, and suggest a dashboard name. Ask only “Would you like to keep this recommendation or change it?” Wait. Do not ask me to pick a color initially. Use forest green/garden, deep plum/sunrise, or slate blue/ocean for the unmodified starter; customize other palettes only when actual contrast can be verified. Store optional signatureColor and themeRationale.
Record agreed monthlyEvidence and juneEvidence separately. Evidence may be numerical or qualitative; never force a linear monthly target. Annual outcome is the stated year-end success. Weekly ticks measure actions, not overall achievement. Keep the agreed plan and original wording. Summarize the goals, actions, frequencies, minimum/optional maximum, evidence targets, optional reflection and the recommended title/color; then ask exactly “Ready to build your dashboard, or is there anything you’d like to change first?” Wait for explicit approval before building. Do not publish personal data.

Help me make a personalized dashboard I can use. If private website hosting
is available, explain the privacy settings and ask before deploying; otherwise
give me a self-contained HTML dashboard or JSON I can import locally.
If you cannot read the repository link, STOP after my route choice and ask me to upload the ZIP or paste the full KICKOFF.md. Do not improvise questions. If I supplied this complete script directly, follow it verbatim. Do not publish my personal goals or logs.
```

**Your three steps**
1. Open your AI assistant and paste the prompt. Choose your route, agree on the actionable plan, then approve it.
2. Ask it for the dashboard file or a JSON plan. A private website is optional, not guaranteed. The starter itself requires no paid tools, new account, or API key; your chosen assistant may have its own access or limits.
3. Use your dashboard every day, track actual actions and evidence, and enjoy your own progress.

### Can't open the link? No problem.

- On this GitHub page, click **Code → Download ZIP** (or [download the starter ZIP](https://github.com/HannahSchwartz8/2027-resolution-builder/archive/refs/heads/main.zip)). Extract it.
- Upload the ZIP to your AI assistant if it supports file uploads. Otherwise open [KICKOFF.md](KICKOFF.md), copy its entire prompt into the chat, and provide [AGENTS.md](AGENTS.md), [schema.json](schema.json), and any other source files the assistant needs. If it cannot write files, ask for the JSON plan in a code block; save it as a .json file.
- To use that plan, open the extracted **index.html** in a real browser and choose **Import plan or backup**. No installation is needed. For more consistent storage, if Python is already installed, run `python -m http.server 8080` from that folder and open http://localhost:8080. Keep backups; file:// and phone behavior vary.

### Need guaranteed question order?
Open **quiz.html** from the extracted starter. This local fallback follows the exact question order with explicit per-goal gates and saves a resumable interview in that browser. It does not generate personalized AI suggestions. Copy the completed transcript to an assistant for its suggestions and dashboard creation, or enter the agreed plan with the dashboard worksheet. The chat-based workflow is not guaranteed to obey a prompt, especially if a guest model cannot read files or loses context.

### Prefer to skip AI?

Open the extracted **index.html** and select **Create my plan**. Choose the guided worksheet, or paste up to three known goals to prefill their titles and complete the action plan. The offline worksheet uses examples rather than AI-generated advice. The included example goals are fictional.

## Make it a habit

Use Today and the date picker to log actions on the date they happened. Today only lists actions due on the selected date and genuinely flexible weekly actions still due (plus any already-ticked flexible action for undo); use date navigation and the goal history to revisit other dates. Daily and weekly views share one log so checks never double-count. Undo mistakes anytime. Each action tick represents a completed action, not achievement of the entire goal. Record milestones, measurements, and qualitative evidence; Monthly & 6-Month Progress displays the typical-month and June 30 progress evidence you agreed for each goal (December shows the year-end outcome). They remain separate from the weekly action checklist. Missing targets are allowed, and no linear numbers or percentages are inferred. Download the optional calendar file and import it into your own calendar if wanted. Nothing is scheduled or synced automatically.

## Privacy
Your personal plan and check-ins are kept in browser local storage. The demo config is fictional and in the repo; your personal configuration and exported backups should NOT be committed or posted publicly. Backups contain private data, so keep them somewhere safe. Valid imports require confirmation before replacing a personal dashboard, and invalid imports leave it unchanged. The browser does not sync devices or send reminders itself; clearing site data can erase local records. Use backups to transfer your own data. No tracking, third-party services, public deployment or keys. A repository link does not automatically give every AI agent access. If you choose to share detailed personal goals with a third-party assistant you are subject to its privacy terms.
## Validate
Run `node --test tests/engine.test.js tests/daily-smoke.test.js tests/quiz-state.test.js` with Node.js (no installation beyond Node). The dashboard itself needs no Node or Python to run.

## Prototype limitations
The AI interview is supplied as portable instructions; it is not an embedded chatbot. The interview asks how progress will look at the end of a typical month and then, as an unnumbered Q8 follow-up, at June 30. Evidence can be qualitative. Q10 asks for three words, then your AI assistant recommends one named signature color with accessible complements, explains why the choice connects to your words and goals, and offers refinement. The offline worksheet makes the equivalent local suggestion from the supported forest green, deep plum and slate blue palettes; custom styling requires an actual accessible palette change, not merely a color name. The starter supports up to three goals and three actions per goal. A busy-week minimum and optional stretch are guidance; only the explicit weekly target and recorded actions are counted. The demo uses fictional data. Enable a local server where available; file:// browser behavior may differ, and mobile opening of local HTML depends on the phone OS.

An optional reflection near the end of coaching looks backward to 2026, then translates that lesson into a small actionable carry-forward practice if desired. The dashboard integrates this practice directly into Today, not a separate section; weekly reflections preserve the lesson. Older configurations with an identity field remain compatible.

Monthly and six-month reflections are saved in backups alongside weekly logs, with legacy backups remaining compatible. The optional calendar file includes generic all-day review events only, without private goals or answers. Review reminders cover calendar year 2027.

The no-script preview shows the fictional goal plans without functional tracking controls. Open the file in a full browser for interactive checking and persistence.

The 2027 journey shows elapsed calendar time (separate from earned progress) along an accurately spaced month timeline. Updates on open, at local midnight, and when returning to the page.

Home is a navigation hub. Use Today for the consolidated date-based checklist, goals for focused milestones and evidence, Weekly Reflections for completed-versus-planned action-days and a dated weekly note, and Monthly & 6-Month Progress for monthly and June/December evidence and reflections. Each reflection view includes a dated history of saved answers; backups preserve them. Carry-forward practice appears in Today; it is recorded only on the actual date completed. Goal cards’ historic day cells open the matching daily checklist rather than recording a second completion.

---

Created by **Hannah Schwartz**. © 2026 Hannah Schwartz. Released under the [MIT License](LICENSE); free to use, adapt and share while keeping the copyright and license notices.
