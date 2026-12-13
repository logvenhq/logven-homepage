+++
title = "Workers"
weight = 2
template = "feature.html"
description = "Logven turns your instructions into a worker with tested code, a list of permissions and a record of each run."

[extra]
icon = "workers-cube"
group = "tools"
summary = "Turn a routine into a job that runs on a schedule."

[extra.hero]
title = "Describe a job once. <strong>Run it whenever it’s due.</strong>"
body = "Logven turns your instructions into a worker with tested code, a list of permissions and a record of each run."
image = "workers-hero"
alt = "The Store Replenishment worker in Logven: its goal, the sheets it reads, its five steps and the three sheets it’s allowed to read."

[extra.problem]
art = "workers"
title = "Make the <strong>rules and exceptions</strong> explicit"
body = [
  "A routine often depends on small decisions. Which records qualify? What happens when a field is empty? Should a result be saved or sent?",
  "Describe the rule and its exceptions in plain words. Logven writes the steps and the code so you can check both before scheduling the job.",
]

[extra.how]
title = "How a routine becomes <strong>a worker</strong>"
intro = "A worker is a repeatable job. Describe what it should read, how it should handle the records and what it should return. Logven turns those instructions into tested code."

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Read the spec.</b> It lists the goal, the sheets the worker needs, the steps it follows and what to do in unusual cases."
diagram = "retail-steps"
steps = [
  { label = "Read the stock sheet", note = "Check each product at each store" },
  { label = "Flag counts below 20", note = "Leave 20 or more off the list" },
  { label = "Handle missing counts", note = "Ask for a recount instead of assuming zero" },
]

[[extra.how.tiles]]
icon = "trigger-clock"
text = "<b>Choose a trigger.</b> Start a worker by hand, set a recurring schedule or run it when a new record arrives."
diagram = "retail-week"
heading = "February 2027"
note = "Every Monday at 08:00"

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Test the rule.</b> Check an ordinary case, a value right on the limit and an exception. Compare the worker’s output with what you expect."
diagram = "retail-register"
heading = "Rule · flag values below 20"
fields = ["Input", "Expected", "Result"]
rows = [
  ["19", "Flag", "Flag"],
  ["20", "Skip", "Skip"],
  ["21", "Skip", "Skip"],
]

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Inspect a run.</b> Each run records the inputs, the steps and the result. If it stops, you can check where it got to."
diagram = "retail-ticket"
heading = "Completed run"
note = "Check for low values"
rows = [["Rows checked", "120"], ["Skipped", "109"], ["Flagged", "11"]]

[[extra.how.tiles]]
icon = "revisions-stack"
text = "<b>Keep earlier versions.</b> A change makes a new revision. You can see which version is in use."
diagram = "versions"

[extra.trio]
title = "What <strong>needs your approval</strong>"
body = "Giving a worker access to a sheet and letting it send a message are separate decisions."

[[extra.trio.items]]
icon = "wait-hand"
title = "Outside actions"
text = "An email can wait in the Gateway for someone to check the recipients and contents before it goes out."

[[extra.trio.items]]
icon = "pause-circle"
title = "Changes to a sheet"
text = "If a column change affects a worker, Logven requests a review. Fresh checks help you catch a broken rule."

[[extra.trio.items]]
icon = "approve-check"
title = "Permissions"
text = "Check each sheet and tool on the list. A worker that only reads stock can prepare a list without changing the counts."

[extra.faq]

[[extra.faq.items]]
question = "Do I need to write code?"
answer = "No. Describe the job and check the written steps. The code is there if someone wants to verify the calculation."

[[extra.faq.items]]
question = "Can a worker use a tool we already have?"
answer = "Yes. For example, it can read a payout register in Google Sheets, compare it with refunds in Logven and prepare a Slack message."

[[extra.faq.items]]
question = "Will it ask every time it sends something?"
answer = "By default, an outside action waits for approval. You can allow a particular action to go through automatically."

[[extra.faq.items]]
question = "How can we tell if the rules are right?"
answer = "Try a case you already know, including an exception. Compare the saved result with your own calculation before setting a schedule."

[[extra.more]]
page = "product/assistant.md"
text = "Ask about a sheet or review a plan for a new tool."

[[extra.more]]
page = "product/runs.md"
text = "Trace a result back to the steps and figures behind it."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."
+++
