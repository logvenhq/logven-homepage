+++
title = "Private by design"
template = "feature.html"
description = "Logven runs small private models alongside your data. Review each worker’s access and decide which outside actions need your approval."
weight = 12

[extra]
group = "platform"
icon = "permissions-shield"
summary = "Decide what each worker can read, change or send."

[extra.hero]
title = "Decide <strong>what each worker can do</strong>."
body = "Logven runs small private models alongside your data. Review each worker’s access and decide which outside actions need your approval."
image = "privacy-hero"
alt = "The Refund Reconciliation worker in Logven: its spec, and its permissions to read Customer Returns, read a Google sheet and send a Slack message, with Always approve switched off."

[extra.problem]
art = "privacy"
title = "Give each worker <strong>only the access it needs</strong>"
body = [
  "Reading a sheet, changing a record and sending a message are different actions. A job that checks two lists may need permission to read both and change neither.",
  "For an outside action, you can also decide whether someone must review each request before it goes ahead.",
]

[extra.how]
title = "How to <strong>limit a worker’s access</strong>"
intro = "Each worker has its own permission list. Check which sheets it uses, the actions it can take and what information it can send outside Logven."

[[extra.how.tiles]]
icon = "permissions-shield"
text = "<b>Read the permission list.</b> A worker can read a sheet in Logven and one in Google Sheets. Sending a message requires separate permission."
diagram = "retail-register"
heading = "Refund check"
fields = ["Source", "Permission"]
rows = [
  ["Returns in Logven", "Read records"],
  ["Payouts in Google Sheets", "Read rows"],
  ["Finance channel in Slack", "Send a message"],
]

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Limit what gets sent.</b> A worker can compare records inside Logven and send only a count of discrepancies to a connected service."
diagram = "retail-flow"
steps = [
  { label = "Inside Logven", note = "References and amounts", icon = "sheets-cube" },
  { label = "Slack notification", note = "2 entries need review", icon = "gateway-tower", link = "Only the count" },
]

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Keep a job internal.</b> A worker with read access can prepare a list for review without changing the source or contacting an outside service."
diagram = "retail-flow"
steps = [
  { label = "Source sheet", note = "Read only", icon = "sheets-cube" },
  { label = "Worker result", note = "Saved in Logven", icon = "workers-cube" },
]

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Inspect a run.</b> Check which actions the worker requested and whether it is waiting for someone to approve one."
diagram = "retail-ticket"
heading = "Run history"
note = "Requested actions"
rows = [["Read records", "Completed"], ["Compare values", "Completed"], ["Send message", "Needs approval"]]

[[extra.how.tiles]]
icon = "gateway-tower"
text = "<b>Set approval by action.</b> Allow a routine request to go through automatically while keeping other requests subject to review."
diagram = "retail-register"
heading = "Connected actions"
fields = ["Action", "Approval"]
rows = [
  ["Read spreadsheet", "Automatic"],
  ["Send message", "Ask each time"],
  ["Send email", "Ask each time"],
]

[extra.trio]
title = "What happens <strong>before a message goes out</strong>"
body = "A worker can prepare a message while you keep the final decision about sending it."

[[extra.trio.items]]
icon = "model-chip"
title = "Private processing"
text = "The models run beside your records on your own servers or in a European cloud."

[[extra.trio.items]]
icon = "wait-hand"
title = "Approval in the Gateway"
text = "When approval is required, the run waits. You can inspect the proposed action and approve or reject it."

[[extra.trio.items]]
icon = "approve-check"
title = "Automatic approval"
text = "You can allow a particular action to proceed automatically. Leave that option off when someone should check each request."

[extra.faq]

[[extra.faq.items]]
question = "Can a worker read every sheet in the workspace?"
answer = "Its permission list specifies the sheets and actions available to it. Check the list against the job before approving it."

[[extra.faq.items]]
question = "Does reading a Google sheet let the worker change it?"
answer = "Reading and writing are separate actions. The refund check shown here reads the payout register."

[[extra.faq.items]]
question = "Does approval apply to every tool at once?"
answer = "No. You can allow one outside action to proceed automatically and keep another waiting for review each time."

[[extra.faq.items]]
question = "Where can I check an outside action afterwards?"
answer = "Open the run to inspect its calls. The Gateway also keeps a history of requests to connected tools."

[[extra.more]]
page = "product/deployment.md"
text = "Choose your own servers or a cloud hosted in Europe."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/runs.md"
text = "Trace a result back to the steps and figures behind it."
+++
