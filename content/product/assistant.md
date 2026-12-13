+++
title = "Assistant"
weight = 4
template = "feature.html"
description = "The Assistant can read a sheet, look across a team’s work or propose a new report. You choose what it sees."

[extra]
icon = "agent-cursor"
group = "tools"
summary = "Ask about a sheet or plan a new tool in plain words."

[extra.hero]
title = "Ask questions and <strong>plan changes</strong>."
body = "The Assistant can read a sheet, look across a team’s work or propose a new report. You choose what it sees."
image = "assistant-hero"
alt = "The Assistant explains which date to use for late orders and lists the Supply Chain records it can see."

[extra.problem]
art = "assistant"
title = "How does the Assistant <strong>know where to look?</strong>"
body = [
  "Two sheets can describe the same order. One holds the date the supplier promised. The other holds the carrier’s latest estimate.",
  "Add the relevant sheets to the conversation and say which date matters. Expand the steps under your question to see what the Assistant checked.",
]

[extra.how]
title = "Inside <strong>the Assistant</strong>"
intro = "Open Assistant settings to see which agents can take part in a conversation, which tools they can call and which instructions they follow."

[[extra.how.tiles]]
icon = "agent-cursor"
text = "<b>Subagents take on specific tasks.</b> The Searcher finds missing records or sheets. The Reviewer checks a new plan for problems before you build it."
diagram = "retail-flow"
steps = [
  { label = "Searcher", note = "Find relevant sheets", icon = "agent-cursor" },
  { label = "Assistant", note = "Draft a plan", icon = "spec-note" },
  { label = "Reviewer", note = "Check the plan", icon = "checklist-clipboard" },
]

[[extra.how.tiles]]
icon = "skill-package"
text = "<b>Skills give the Assistant instructions.</b> It loads the guidance for the part of Logven you’re using. Open the skill in the conversation to read it yourself."
diagram = "retail-steps"
steps = [
  { label = "Sheets", note = "Structure records and links" },
  { label = "Workers", note = "Define steps and checks" },
  { label = "Boards", note = "Choose views and charts" },
]

[[extra.how.tiles]]
icon = "tool-case"
text = "<b>Tools do the work.</b> The Assistant can look up rows in a sheet or read a worker’s recent runs to answer your question."
diagram = "retail-ticket"
heading = "Read records"
note = "Sheets tool"
rows = [["Source", "Orders"], ["Filter", "Past due"], ["Matches", "4 records"]]

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Context sets the scope.</b> Add an operation, a sheet or a single record. Check the context list before asking a follow-up."
diagram = "retail-flow"
steps = [
  { label = "Orders", note = "Sheet", icon = "sheets-cube" },
  { label = "Order follow-up", note = "Worker", icon = "workers-cube" },
]

[[extra.how.tiles]]
icon = "history-log"
text = "<b>Check the steps.</b> Expand an answer to see the skills and tools used. Open a subagent’s transcript to read what it found."
diagram = "retail-steps"
steps = [
  {label = "Searcher", note = "Found the Orders sheet"},
  {label = "Sheets skill", note = "Read the instructions"},
  {label = "Read records", note = "Checked 40 orders"},
]

[extra.trio]
title = "When to ask for <strong>a plan</strong>"

[[extra.trio.items]]
icon = "agent-cursor"
title = "A one-off answer"
text = "Ask a question in chat when you only need a figure or an explanation."

[[extra.trio.items]]
icon = "spec-note"
title = "A change to the workspace"
text = "Ask for a plan to add a sheet, board or worker. Read what will be created and ask for changes before you select Build."

[[extra.trio.items]]
icon = "permissions-shield"
title = "A worker with access"
text = "Review which sheets it can read or change and which connected tools it can use."

[[extra.faq.items]]
question = "Does a link bring the whole company into the conversation?"
answer = "No. A sheet can link to records outside the current context. Ask what’s loaded and add the other sheet if you need it."

[[extra.faq.items]]
question = "What if the Assistant picks the wrong date?"
answer = "Name the column you mean and give an example that should be included or left out. You can check the answer against the sheet."

[[extra.faq.items]]
question = "Do I have to build something to keep asking questions?"
answer = "No. You can stay in chat, add context and refine the question without starting a build."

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
