# 2027 Resolution Builder

Turn your New Year's resolutions into an interactive, personalized dashboard you can use throughout 2027.

- **Set your goals:** choose a guided 10-question quiz or quick start if you already have goals.
- **Make a plan:** your AI assistant asks one question at a time and suggests specific, realistic actions, milestones and busy-week alternatives.
- **Track your progress:** check off daily actions, see your year-long journey, and save weekly reflections and monthly and six-month check-ins.

## Use it with any AI chat

Works with a chat that can't open links or create files. The AI only asks the questions, so long chats are less likely to run out of room.

1. Open [any-ai/year-goals-any-ai.md](any-ai/year-goals-any-ai.md), choose **Copy raw file**, and paste it into a new chat.
2. Answer one question at a time. After each goal the AI prints a save point. If the chat gets long or forgetful, start a new one, paste the guide again, then paste your latest save point.
3. Approve your plan and copy the plan code the AI gives you.
4. Open [any-ai/dashboard.html](any-ai/dashboard.html), choose **Download raw file**, and open the download in your browser. Paste the code and choose **Build my dashboard**. If a question was missed, the page tells you which one.

An action that happens less than once a week still shows every week, so tick it only when it's due.

## Get started in three steps

1. **Open ChatGPT** and copy the prompt below into a new chat.
2. **Choose your path**, answer the questions one at a time, and approve your plan.
3. **Build your dashboard** with the assistant. Use it to log what you actually do throughout the year.

### Copy and paste this prompt

```text
Start my 2027 Resolution Builder quiz. Read https://raw.githubusercontent.com/HannahSchwartz8/2027-resolution-builder/main/README.md and https://raw.githubusercontent.com/HannahSchwartz8/2027-resolution-builder/main/KICKOFF.md, then follow the KICKOFF script exactly.
```

[KICKOFF.md](KICKOFF.md) is the canonical interview and dashboard-building guide. **AI assistants:** read it before continuing; follow the prescribed question sequence, offer suggestions, wait for each answer, and build only after approval. If you cannot read the file, ask the user to paste it rather than making up questions.

## Your dashboard

On eligible ChatGPT accounts, a private ChatGPT Site may be an option if the hosting tool is available and you explicitly approve it. Otherwise, an assistant with file tools can provide a self-contained interactive HTML dashboard and validated JSON. A basic or signed-out chat may lack the necessary tools; a session-only preview is not guaranteed to save your progress.

Your personal goals and logs should never be published to this public repository. The dashboard saves locally in your browser when storage is available; export a private backup for recovery or device transfer.

### Can't open the link? No problem.

- On this GitHub page, click **Code → Download ZIP** (or [download the starter ZIP](https://github.com/HannahSchwartz8/2027-resolution-builder/archive/refs/heads/main.zip)). Extract it.
- Open [KICKOFF.md](KICKOFF.md) and paste the complete canonical script into your AI assistant, or upload that single file. It includes the schema and handoff instructions. The only separate file needed to build is dashboard-template.html. If your chat cannot write files, ask for the approved JSON in a code block and save it as a .json file; the optional ZIP is for offline use, not a requirement.
- To use that plan, open the extracted **index.html** in a real browser and choose **Import plan or backup**. No installation is needed. For more consistent storage, if Python is already installed, run `python -m http.server 8080` from that folder and open http://localhost:8080. Keep backups; file:// and phone behavior vary.

### Need guaranteed question order?
Open the downloadable **interview-template.html** (one self-contained file) or open **quiz.html** from the extracted starter. This local fallback follows the exact question order, offers transparent rule-based examples, saves a resumable interview, validates plan JSON against the bundled schema and engine, and builds the interactive dashboard only after approval; the Open my dashboard link opens the self-contained dashboard-template.html with the saved same-origin plan. It does not call an AI model. You can copy answers, download validated JSON, or directly download the personalized self-contained interactive HTML after approval. No manual template insertion is needed with this local fallback. Keep your private HTML/backup off public repositories. The chat-based workflow is not guaranteed to obey a prompt, especially if a guest model cannot read files or loses context.

### Prefer to skip AI?

Open the extracted **index.html** and select **Create my plan**. Choose the guided interview or manual worksheet. The guided browser interview creates a validated JSON plan and opens the existing interactive dashboard after explicit approval; all progress persists in the same browser/origin when storage is available, with backup/restore. The offline worksheet uses examples rather than AI-generated advice. The included example goals are fictional.

## Make it a habit

Use Today and the date picker to log actions on the date they happened. Explicit daily routines such as each morning, every evening or each night remain due every day, including across year/week boundaries. Today only lists actions due on the selected date and genuinely flexible weekly actions still due (plus any already-ticked flexible action for undo); use date navigation and the goal history to revisit other dates. Daily and weekly views share one log so checks never double-count. Undo mistakes anytime. Each action tick represents a completed action, not achievement of the entire goal. Record milestones, measurements, and qualitative evidence; Monthly & 6-Month Progress displays the typical-month and June 30 progress evidence you agreed for each goal (December shows the year-end outcome). They remain separate from the weekly action checklist. Missing targets are allowed, and no linear numbers or percentages are inferred. Download the optional calendar file and import it into your own calendar if wanted. Nothing is scheduled or synced automatically.

## Privacy
Your personal plan and check-ins are kept in browser local storage. The demo config is fictional and in the repo; your personal configuration and exported backups should NOT be committed or posted publicly. Backups contain private data, so keep them somewhere safe. Valid imports require confirmation before replacing a personal dashboard, and invalid imports leave it unchanged. The browser does not sync devices or send reminders itself; clearing site data can erase local records. Use backups to transfer your own data. No tracking, third-party services, public deployment or keys. A repository link does not automatically give every AI agent access. If you choose to share detailed personal goals with a third-party assistant you are subject to its privacy terms.
## Validate
Run `node --test tests/engine.test.js tests/daily-smoke.test.js tests/quiz-state.test.js tests/quiz-plan.test.js` with Node.js (no installation beyond Node). The dashboard itself needs no Node or Python to run.

## Prototype limitations
The AI interview is supplied as portable instructions; it is not an embedded chatbot. The interview asks how progress will look at the end of a typical month and then, as an unnumbered Q8 follow-up, at June 30. Evidence can be qualitative. Q10 asks for three words, then your AI assistant recommends one named signature color with accessible complements, explains why the choice connects to your words and goals, and offers refinement. The offline worksheet makes the equivalent local suggestion from the supported forest green, deep plum and slate blue palettes; custom styling requires an actual accessible palette change, not merely a color name. The starter supports up to three goals and three actions per goal. A busy-week minimum and optional stretch are guidance text, not additional scheduled checkboxes or changes to regular action targets. Only the explicit weekly target and recorded actions are counted. If no separate milestones were agreed, the dashboard omits milestone counts; a year-end outcome identical to the goal is displayed once. The demo uses fictional data. Enable a local server where available; file:// browser behavior may differ, and mobile opening of local HTML depends on the phone OS.

An optional reflection near the end of coaching looks backward to 2026, then translates that lesson into a small actionable carry-forward practice if desired. The dashboard integrates this practice directly into Today, not a separate section; weekly reflections preserve the lesson. Older configurations with an identity field remain compatible.

Monthly and six-month reflections are saved in backups alongside weekly logs, with legacy backups remaining compatible. The optional calendar file includes generic all-day review events only, without private goals or answers. Review reminders cover calendar year 2027.

The no-script preview shows the fictional goal plans without functional tracking controls. Open the file in a full browser for interactive checking and persistence.

The 2027 journey shows elapsed calendar time (separate from earned progress) along an accurately spaced month timeline. Updates on open, at local midnight, and when returning to the page.

Home is a navigation hub. Use Today for the consolidated date-based checklist, goals for focused milestones and evidence, Weekly Reflections for completed-versus-planned action-days and a dated weekly note, and Monthly & 6-Month Progress for monthly and June/December evidence and reflections. Each reflection view includes a dated history of saved answers; backups preserve them. Carry-forward practice appears in Today; it is recorded only on the actual date completed. Goal cards’ historic day cells open the matching daily checklist rather than recording a second completion.

---

Created by **Hannah Schwartz**. © 2026 Hannah Schwartz. Released under the [MIT License](LICENSE); free to use, adapt and share while keeping the copyright and license notices.
