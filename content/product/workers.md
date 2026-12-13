+++
title = "Workers"
weight = 2
template = "feature.html"
description = "Logven turns your instructions into a worker with tested code, a list of permissions and a record of each run."

[extra]
icon = "workers-cube"
group = "tools"
summary = "Turn a repeated check into a job that runs on a schedule."

[extra.hero]
title = "Describe a job once and <strong>it runs whenever it’s due</strong>."
body = "Logven turns your instructions into a worker with tested code, a list of permissions and a record of each run."
image = "workers-hero"
alt = "The Store Replenishment worker shows five steps for calculating order quantities and permission to read Product Range, Store Stock and Suppliers."

[extra.showcase]
title = "Jobs that run <strong>the way you described them</strong>"
intro = "A worker does one repeated job for a team, like checking stock each morning. You write the job down once and Logven does the rest."

[[extra.features]]
icon = "spec-note"
title = "A job described once"
text = "Write what the job should do, the way you’d explain it to a new colleague. Logven turns that into a worker."
size = "large"
piece = "workers"

[[extra.features]]
icon = "worker-code"
title = "Tested code"
text = "Logven writes the code and tests it before the worker runs. A developer can read every line."

[[extra.features]]
icon = "trigger-clock"
title = "On your schedule"
text = "Run it every morning at seven, every Monday, or whenever someone presses start."

[[extra.features]]
icon = "permissions-shield"
title = "A list of permissions"
text = "Each worker lists what it may read, change or send."

[[extra.features]]
icon = "wait-hand"
title = "Approval when it matters"
text = "A worker can wait for your yes before anything leaves the company."

[[extra.features]]
icon = "history-log"
title = "A record of every run"
text = "Each run keeps what went in, the steps it took and what came out."

[extra.compare]
intro = "Repeated jobs usually end up in an automation tool, or in a script someone wrote years ago and nobody wants to touch."
columns = [
  { name = "Automation tools", icon = "cmp-flow" },
  { name = "Scripts", icon = "cmp-script" },
]

[[extra.compare.rows]]
job = "Set it up by describing the job"
cells = ["yes", "part|Drag-and-drop flows", "no|Needs a developer"]

[[extra.compare.rows]]
job = "Get tested code you can read"
cells = ["yes", "no", "part|If someone wrote tests"]

[[extra.compare.rows]]
job = "Keep a record of every run"
cells = ["yes", "part|Recent runs only", "part|If someone adds logs"]

[[extra.compare.rows]]
job = "See what it may read, change or send"
cells = ["yes", "part|Per connection", "no"]

[[extra.compare.rows]]
job = "Change it when the job changes"
cells = ["yes", "yes", "part|Back to the developer"]

[[extra.compare.rows]]
job = "Run without a charge per task"
cells = ["yes", "no|Often priced per task", "yes"]

[[extra.compare.rows]]
job = "Run on your own servers"
cells = ["yes", "part|Some do", "yes"]

[[extra.faq]]
question = "Do we need a developer?"
answer = "No. You describe the job and Logven writes and tests the code. A developer can read it if they’d like to."

[[extra.faq]]
question = "What if a worker gets something wrong?"
answer = "Every run keeps its inputs and steps, so you can see where it went wrong. Change the instructions and Logven updates the code."

[[extra.faq]]
question = "Can a worker send emails or change data on its own?"
answer = "Only if you let it. Each worker has a list of permissions, and it can wait for your approval before anything leaves the company."

[[extra.faq]]
question = "When does a worker run?"
answer = "On the schedule you set, such as every morning at seven, or whenever someone starts it."

[[extra.faq]]
question = "Does it replace our automation tool?"
answer = "It can, for jobs that touch your teams’ data. Keep the old tool for anything else as long as it’s useful."

[[extra.more]]
page = "product/assistant.md"
text = "Ask about a sheet or review a plan for a new tool."

[[extra.more]]
page = "product/observability.md"
text = "Trace a result back to the steps and figures behind it."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."
+++
