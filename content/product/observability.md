+++
title = "Observability"
aliases = ["/product/runs/"]
weight = 5
template = "feature.html"
description = "Logven keeps a record of every worker run. Open one to see the inputs, the steps and the result."

[extra]
icon = "runs-ticket"
group = "tools"
summary = "Trace a result back to the steps and figures behind it."

[extra.hero]
title = "Trace a result back to <strong>the run that produced it</strong>."
body = "Logven keeps a record of every worker run. Open one to see the inputs, the steps and the result."
image = "runs-hero"
alt = "The Runs tab lists four completed Store Replenishment runs, their durations and when they started."

[extra.showcase]
title = "The story behind <strong>every number</strong>"
intro = "Logven keeps a record of every worker run. When a number looks odd, the story behind it is already there."

[[extra.features]]
icon = "run-page"
title = "One page per run"
text = "Open a run to see what went in, each step it took and what came out."
size = "large"
piece = "runs"

[[extra.features]]
icon = "run-status"
title = "Status at a glance"
text = "Each run shows whether it’s done, running or failed, and how long it took."

[[extra.features]]
icon = "run-trace"
title = "A trail back from any figure"
text = "Start from a number on a board and follow it to the run that produced it."

[[extra.features]]
icon = "run-fail"
title = "The reason a run failed"
text = "A failed run shows the step where it stopped and the message it left."

[[extra.features]]
icon = "run-plain"
title = "Steps in plain words"
text = "Each step is written so the whole team can follow it, technical or not."

[[extra.features]]
icon = "run-archive"
title = "An audit trail"
text = "Runs are kept as a plain record of what ran, when and with which data."

[extra.compare]
intro = "When a number looks odd, most teams dig through logs and emails or ask around. A run keeps the whole story on one page."
columns = [
  { name = "Logs and emails", icon = "cmp-mail" },
  { name = "Asking around", icon = "cmp-people" },
]

[[extra.compare.rows]]
job = "Keep a record of every run without setting it up"
cells = ["yes", "part|If someone set it up", "no"]

[[extra.compare.rows]]
job = "See inputs, steps and result on one page"
cells = ["yes", "part|Spread across tools", "no"]

[[extra.compare.rows]]
job = "Follow it without being technical"
cells = ["yes", "no", "yes"]

[[extra.compare.rows]]
job = "See each run’s status at a glance"
cells = ["yes", "part|After some digging", "no"]

[[extra.compare.rows]]
job = "Trace a figure in a report to its run"
cells = ["yes", "no", "part|If they remember"]

[[extra.compare.rows]]
job = "Get answers while the person who ran it is on holiday"
cells = ["yes", "yes", "no"]

[[extra.faq]]
question = "What does a run show?"
answer = "The inputs a worker read, each step it took and the result, with the time and the status."

[[extra.faq]]
question = "Do we have to set anything up?"
answer = "No. Logven records every run on its own."

[[extra.faq]]
question = "Who can read a run?"
answer = "Anyone on the team that uses the worker. It’s written so the whole team can follow it."

[[extra.faq]]
question = "What if a run fails?"
answer = "You see the step where it stopped and the message it left. Fix the cause and start it again."

[[extra.faq]]
question = "Can we use runs for an audit?"
answer = "Yes. They’re a plain record of what ran, when and with which data. Your auditor will probably prefer them to a folder of emails."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/privacy.md"
text = "Choose what a worker can read, change or send."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."
+++
