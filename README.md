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
A: ask the guided questions one at a time. B: ask me to paste up to three goals.
For B, the very next reply after I provide goals must ask the first goal only:
“What three specific actions could you take consistently to move toward [goal]?”
Follow with “My suggestion would be…” and three tentative actions; wait for my
confirmation. No discovery/background questions. Then ask cadence, busy-week
minimum/stretch, monthly evidence and June evidence (an unnumbered follow-up),
one question at a time, then repeat for the next goal. Only ask a single essential
clarification later if needed; leave unknown metrics optional.
Offer optional 2026 reflection before theme; summarize my plan and wait for approval.
Help me make a personalized dashboard I can use. If private website hosting
is available, explain the privacy settings and ask before deploying; otherwise
give me a self-contained HTML dashboard or JSON I can import locally.
If you cannot read the repository link, ask me to upload the ZIP or paste
the starter files. Do not publish my personal goals or logs.
```

**Your three steps**
1. Open your AI assistant and paste the prompt. Choose your route, agree on the actionable plan, then approve it.
2. Ask it for the dashboard file or a JSON plan. A private website is optional, not guaranteed. The starter itself requires no paid tools, new account, or API key; your chosen assistant may have its own access or limits.
3. Use your dashboard every day, track actual actions and evidence, and enjoy your own progress.

### Can't open the link? No problem.

- On this GitHub page, click **Code → Download ZIP** (or [download the starter ZIP](https://github.com/HannahSchwartz8/2027-resolution-builder/archive/refs/heads/main.zip)). Extract it.
- Upload the ZIP to your AI assistant if it supports file uploads. Otherwise open [KICKOFF.md](KICKOFF.md), copy its entire prompt into the chat, and provide [AGENTS.md](AGENTS.md), [schema.json](schema.json), and any other source files the assistant needs. If it cannot write files, ask for the JSON plan in a code block; save it as a .json file.
- To use that plan, open the extracted **index.html** in a real browser and choose **Import plan or backup**. No installation is needed. For more consistent storage, if Python is already installed, run `python -m http.server 8080` from that folder and open http://localhost:8080. Keep backups; file:// and phone behavior vary.

### Prefer to skip AI?

Open the extracted **index.html** and select **Create my plan**. Choose the guided worksheet, or paste up to three known goals to prefill their titles and complete the action plan. The offline worksheet uses examples rather than AI-generated advice. The included example goals are fictional.

## Make it a habit

Use Today and the date picker to log actions on the date they happened. Today only lists actions due on the selected date and genuinely flexible weekly actions still due (plus any already-ticked flexible action for undo); use date navigation and the goal history to revisit other dates. Daily and weekly views share one log so checks never double-count. Undo mistakes anytime. Each action tick represents a completed action, not achievement of the entire goal. Record milestones, measurements, and qualitative evidence; Monthly & 6-Month Progress displays the typical-month and June 30 progress evidence you agreed for each goal (December shows the year-end outcome). They remain separate from the weekly action checklist. Missing targets are allowed, and no linear numbers or percentages are inferred. Download the optional calendar file and import it into your own calendar if wanted. Nothing is scheduled or synced automatically.

## Privacy
Your personal plan and check-ins are kept in browser local storage. The demo config is fictional and in the repo; your personal configuration and exported backups should NOT be committed or posted publicly. Backups contain private data, so keep them somewhere safe. Valid imports require confirmation before replacing a personal dashboard, and invalid imports leave it unchanged. The browser does not sync devices or send reminders itself; clearing site data can erase local records. Use backups to transfer your own data. No tracking, third-party services, public deployment or keys. A repository link does not automatically give every AI agent access. If you choose to share detailed personal goals with a third-party assistant you are subject to its privacy terms.
## Validate
Run `node --test tests/engine.test.js tests/daily-smoke.test.js` with Node.js (no installation beyond Node). The dashboard itself needs no Node or Python to run.

## Prototype limitations
The AI interview is supplied as portable instructions; it is not an embedded chatbot. The interview asks how progress will look at the end of a typical month and then, as an unnumbered Q8 follow-up, at June 30. Evidence can be qualitative. Q10 asks for three words, then your AI assistant recommends one named signature color with accessible complements, explains why the choice connects to your words and goals, and offers refinement. The offline worksheet makes the equivalent local suggestion from the supported forest green, deep plum and slate blue palettes; custom styling requires an actual accessible palette change, not merely a color name. The starter supports up to three goals and three actions per goal. A busy-week minimum and optional stretch are guidance; only the explicit weekly target and recorded actions are counted. The demo uses fictional data. Enable a local server where available; file:// browser behavior may differ, and mobile opening of local HTML depends on the phone OS.

An optional reflection near the end of coaching looks backward to 2026, then translates that lesson into a small actionable carry-forward practice if desired. The dashboard integrates this practice directly into Today, not a separate section; weekly reflections preserve the lesson. Older configurations with an identity field remain compatible.

Monthly and six-month reflections are saved in backups alongside weekly logs, with legacy backups remaining compatible. The optional calendar file includes generic all-day review events only, without private goals or answers. Review reminders cover calendar year 2027.

The no-script preview shows the fictional goal plans without functional tracking controls. Open the file in a full browser for interactive checking and persistence.

The 2027 journey shows elapsed calendar time (separate from earned progress) along an accurately spaced month timeline. Updates on open, at local midnight, and when returning to the page.

Home is a navigation hub. Use Today for the consolidated date-based checklist, goals for focused milestones and evidence, Weekly Reflections for completed-versus-planned action-days and a dated weekly note, and Monthly & 6-Month Progress for monthly and June/December evidence and reflections. Each reflection view includes a dated history of saved answers; backups preserve them. Carry-forward practice appears in Today; it is recorded only on the actual date completed. Goal cards’ historic day cells open the matching daily checklist rather than recording a second completion.

---

Created by **Hannah Schwartz**. © 2026 Hannah Schwartz. Released under the [MIT License](LICENSE); free to use, adapt and share while keeping the copyright and license notices.
