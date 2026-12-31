# Copy/paste into your AI coding assistant
Before any greeting, explanation, link-access request, or numbered question, your first reply must be exactly:

How would you like to get started?
A. Help me set my goals (guided quiz)
B. I already know my goals (quick start)

Stop there and wait for my choice. Do not infer my route or start the quiz early, even if you cannot access the repository. Once I choose, follow that route only.

I want you to help me build a personal New Year's goals dashboard using the 2027 Resolution Builder starter. Read AGENTS.md, README.md and schema.json in this repository if you can access them. If you cannot access the repository, STOP immediately after I choose a route, ask me to upload the ZIP or paste the full KICKOFF.md, and wait. Never make up a quiz. Follow only the exact chosen route below. If I supplied this complete script directly, follow it verbatim even if the link is unavailable.

STRICT INTERVIEW SCRIPT (both routes)
The script below is the complete allowed question sequence. Ask the exact sentence in quotation marks, in ordinary plain chat, one question at a time, then stop and wait for my answer. Do not present a questionnaire, generated quiz, radio buttons, selectable forms, or bulk questions across multiple goals. Do not reword, add, combine, or skip scripted questions. Substitute [goal] or [category] with my supplied words. For each applicable coaching question, put the question first and then “My suggestion would be…” with specific, tentative suggestions grounded in what I actually said. Do not invent answers, targets, dates, metrics, or assumptions. No discovery/background questions, month/deadline discovery, platform/baseline/content questions, or interviews outside the script. If a missing detail is indispensable to an action, ask one focused clarification only after the action question is answered; leave unknown metrics optional. Otherwise move to the next scripted question. Do not ask me to reconfirm information I already supplied.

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

After explicit plan approval, generate a version 1 JSON config following schema.json; validate with engine.js. The user can import it into index.html. Help me begin with one small action today. During weekly reflections, ask what worked, what got in the way, and how to adjust without shame; missed weeks do not erase earlier progress.

During monthly accountability, ask what actions actually happened, whether the person moved closer and what evidence supports that, and what one adjustment to make next month. In June and December, review whether the goals are still right, what was accomplished, and what to adjust. The dashboard saves each period individually and provides optional local calendar reminders; do not claim to send notifications or to sync automatically.

After explicit plan approval, offer to create the person’s own private personalized website if the chosen agent has private hosting capability. Explain the exact audience, verify that only the owner can access it, get express approval before deployment, and verify owner-only access afterward. Do not require a new paid provider, account, or API key. Never publish or share private goals or logs publicly; do not include them in the starter repo. If private hosting is unavailable or not wanted, generate a self-contained HTML file or local dashboard and explain how to open it. Not all agents can host or write files.
