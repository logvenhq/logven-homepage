+++
title = "Assistant"
weight = 4
template = "feature.html"
description = "The Assistant can read a sheet, look across a team’s work or propose a new report. You choose what it sees."

[extra]
icon = "agent-cursor"
group = "tools"
summary = "Ask about a sheet or review a plan for a new tool."

[extra.hero]
title = "Ask about <strong>the work in front of you</strong>."
body = "The Assistant can read a sheet, look across a team’s work or propose a new report. You choose what it sees."
image = "assistant-hero"
alt = "The Assistant shows the three sheets it checked and predicts when Aarhus Tilst and Copenhagen Valby will run out of STRAND laundry baskets."
overlay = "assistant-settings"
overlay_alt = "Assistant settings show the main agent, its nine tools, three skills and one subagent."

[extra.showcase]
title = "Answers from <strong>your own sheets</strong>"
intro = "The Assistant sits inside the sheets and boards your team already opens. It reads what you give it and shows its working."

[[extra.features]]
icon = "ask-bubble"
title = "Questions in plain words"
text = "Ask which orders are late or why a total moved. It reads the sheet you have open and answers right there."
size = "large"
piece = "assistant"

[[extra.features]]
icon = "ask-sources"
title = "The records behind each answer"
text = "Under each answer, it lists the records it read, so you can check them."

[[extra.features]]
icon = "ask-scope"
title = "A scope you set"
text = "Give it one sheet or a team’s work. It stays inside what you gave it."

[[extra.features]]
icon = "ask-plan"
title = "Plans for new tools"
text = "Describe a report or a worker and it drafts a plan. Nothing is built until you approve it."

[[extra.features]]
icon = "ask-links"
title = "Links between sheets"
text = "It follows how your teams’ sheets connect, so one answer can cover a whole order."

[[extra.features]]
icon = "model-chip"
title = "Private models"
text = "It runs on small, private models beside your data, on your own servers or in our European cloud."

[extra.compare]
intro = "When people have a question about the numbers, they ask a chat assistant or a colleague. Here’s how the Assistant compares."
columns = [
  { name = "Chat assistants", icon = "cmp-chat" },
  { name = "Asking a colleague", icon = "cmp-person" },
]

[[extra.compare.rows]]
job = "Read the sheet you have open"
cells = ["yes", "part|If you paste it in", "yes"]

[[extra.compare.rows]]
job = "Know how your teams’ sheets link up"
cells = ["yes", "no", "part|Usually"]

[[extra.compare.rows]]
job = "Show which records it used"
cells = ["yes", "no", "part|If you ask"]

[[extra.compare.rows]]
job = "Draft a new report for you to review"
cells = ["yes", "no", "part|When they have time"]

[[extra.compare.rows]]
job = "Keep your data on your servers or in our European cloud"
cells = ["yes", "part|Depends on the plan", "yes"]

[[extra.compare.rows]]
job = "Answer at eleven at night"
cells = ["yes", "yes", "no|Not usually"]

[[extra.faq]]
question = "What can the Assistant see?"
answer = "Only what you let it. It reads the sheet you open or a team’s work, and it lists the records it used."

[[extra.faq]]
question = "Does our data go to an outside company?"
answer = "No. Logven runs small, private models on your own servers or in our European cloud."

[[extra.faq]]
question = "What if it gets an answer wrong?"
answer = "Check the records it lists under the answer. When it proposes a new report or worker, nothing changes until you approve it."

[[extra.faq]]
question = "Who can use it?"
answer = "Anyone with a seat. It works inside the sheets and boards they already open."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/boards.md"
text = "Build a report from the views your teams already use."
+++
