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
title = "A refund check needs <strong>very little access</strong>"
body = [
  "To spot missing refunds, a worker needs the returns list and the payout register. Payroll and supplier contracts have nothing to do with the job.",
  "There’s a second decision too. If the check finds a difference, what should leave the workspace?",
]

[extra.how]
title = "How to <strong>limit a worker’s access</strong>"
intro = "At Nordhem, one worker compares refunds with payouts. Another sorts the service queue. Their permission lists are different."

[[extra.how.tiles]]
icon = "permissions-shield"
text = "<b>Read the permission list.</b> The refund check can read returns and a Google sheet. Sending to Slack is a separate permission."
image = "privacy-permissions"
alt = "Refund Reconciliation’s permissions: read Customer Returns, read a sheet with your Google Sheets account and send a Slack message, with Always approve off, above its spec."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Check the message.</b> The code compares each payout by reference and amount. It sends only a count of differences to Slack."
image = "privacy-code"
alt = "Refund Reconciliation’s code: it reads the Payouts tab of a Google sheet, compares it with refunded returns and posts the number of discrepancies to Slack."

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Keep a job internal.</b> Returns Triage reads one sheet and ranks open cases. It has no outside actions."
image = "privacy-spec"
alt = "Returns Triage’s spec: it reads Customer Returns and has no external actions."

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Inspect the result.</b> The saved run shows which cases the worker flagged, with the reason, refund amount and priority."
image = "privacy-run"
alt = "A Returns Triage run: open returns with their reason, product, customer, delivery, refund, priority and return reference."

[[extra.how.tiles]]
icon = "member-badge"
text = "<b>Review membership.</b> Check who belongs to the workspace and who has an owner, administrator or member role."
image = "privacy-members"
alt = "Nordhem’s members in Logven: Liv Andersson as owner, Elin Lund and Mikkel Holm as admins, and Aino Niemi as a member."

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
question = "What happens when the two lists agree?"
answer = "Nordhem’s worker sends nothing. Its rule calls for a Slack message only when it finds a missing or different payment."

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
