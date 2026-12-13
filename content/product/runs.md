+++
title = "Runs"
weight = 5
template = "feature.html"
description = "Every time a worker starts, Logven keeps a run. Open it to see the inputs, the steps and the result."

[extra]
icon = "runs-ticket"
group = "tools"
summary = "Trace a result back to the steps that produced it."

[extra.hero]
title = "Trace a result back to <strong>the run that produced it</strong>."
body = "Every time a worker starts, Logven keeps a run. Open it to see the inputs, the steps and the result."
diagram = "chair-order"

[extra.problem]
art = "runs"
title = "Keep the result <strong>even when the data changes</strong>"
body = [
  "A sheet can change between the time a worker finishes and the time you check its answer. Running it again uses the latest records.",
  "Open the earlier run to see what the worker read, the actions it took and the result it returned that time.",
]

[extra.how]
title = "How to <strong>inspect a run</strong>"
intro = "Open Runs in an operation to see jobs in progress, waiting for approval, failed or complete. Select a run to follow it from start to finish."

[[extra.how.tiles]]
icon = "history-log"
text = "<b>Find the right run.</b> Look for the worker and the time it started. Each attempt has its own record, even when the same worker runs several times a day."
diagram = "retail-register"
heading = "Daily checks"
fields = ["Worker", "Start", "Status"]
rows = [["Stock check", "08:56", "Completed"], ["Order review", "08:51", "Failed"], ["Stock check", "07:00", "Completed"]]

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Follow the steps.</b> Check the records a worker read and the tools it called. A failed step helps you see where the job stopped."
diagram = "retail-steps"
steps = [
  {label = "Read orders", note = "40 records"},
  {label = "Check deadlines", note = "4 overdue"},
  {label = "Send summary", note = "Failed · missing address"}
]

[[extra.how.tiles]]
icon = "data-tray"
text = "<b>Check the inputs.</b> See the values supplied when the worker started. A different date or location can explain a different result."
diagram = "retail-ticket"
heading = "Run inputs"
note = "Stock check"
rows = [["Date", "11 Dec"], ["Location", "All stores"]]

[[extra.how.tiles]]
icon = "permissions-shield"
text = "<b>Review pending actions.</b> If a tool needs approval, the run waits while you check the request in the Gateway."
diagram = "retail-flow"
steps = [
  { label = "Send summary", note = "Email tool", icon = "tool-case" },
  { label = "Gateway", note = "Needs approval", icon = "permissions-shield" },
]

[[extra.how.tiles]]
icon = "revisions-stack"
text = "<b>Compare versions.</b> Open the worker’s revisions to check whether the instructions changed between two runs."
diagram = "versions"

[extra.trio]
title = "What’s inside <strong>a run</strong>"

[[extra.trio.items]]
icon = "data-tray"
title = "Inputs"
text = "See the values supplied when the job started, such as a date to use for an overdue check."

[[extra.trio.items]]
icon = "checklist-clipboard"
title = "Steps"
text = "Follow the calls the worker made to sheets, connected tools and models. Check where it needed approval."

[[extra.trio.items]]
icon = "runs-ticket"
title = "Result"
text = "Read the output of a completed job or see whether the run failed, was rejected or is waiting for someone."

[[extra.faq.items]]
question = "Does opening an old run send anything again?"
answer = "No. Opening the record lets you inspect the earlier job without starting another one."

[[extra.faq.items]]
question = "What does “Needs approval” mean?"
answer = "A proposed action is waiting in the Gateway. Someone can review it and decide whether to let it proceed."

[[extra.faq.items]]
question = "Can two runs of the same worker give different answers?"
answer = "Yes. The same rule can read different stock counts on different days. Compare the results before changing the rule."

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
