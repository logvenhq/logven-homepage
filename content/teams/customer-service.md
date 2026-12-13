+++
title = "Customer service"
weight = 4
template = "feature.html"
description = "Nordhem approved a €296.65 return. Logven helps the service team check the payment with finance before calling the customer back."

[extra]
icon = "team-customer-service"
summary = "Prioritise returns and check that the customer’s refund went through."

[extra.hero]
title = "Did the customer <strong>get their refund?</strong>"
body = "Nordhem approved a €296.65 return. Logven helps the service team check the payment with finance before calling the customer back."

[extra.problem]
art = "teams-customer-service"
title = "A return can be <strong>approved but still unpaid</strong>"
body = [
  "A customer calls back about a refund. Service can see that the return was approved. Finance keeps a separate record of money paid out.",
  "Without the return reference, it’s easy to mistake a decision about a refund for a payment.",
]

[extra.how]
title = "Follow one return <strong>from request to refund</strong>"
intro = "The returns desk works in Logven. Finance records payments in Google Sheets. Two workers use the same return number to decide which cases need attention."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Keep the case together.</b> A customer ordered a LYNG wardrobe and received the wrong item. The team records the reason and the amount owed under one return number."
diagram = "nord-slip"
caption = "RT-2026-2209"
issuer = "Nordhem · Returns"
rows = [["Reason", "Wrong item"], ["Status", "Approved"]]
amount = ["Refund due", "€296.65"]

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Choose who gets a call first.</b> Nordhem flags open returns worth €150 or more. A quality issue gets priority at any price."
diagram = "priority"

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Hand the case to finance.</b> Once service marks the return refunded, it leaves the open list and the second worker checks for a payment."
diagram = "retail-steps"
steps = [
  {label = "Requested", note = "Customer reports wrong item"},
  {label = "Approved", note = "Service agrees the amount"},
  {label = "Refunded", note = "Ready for a payment check"}
]

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Match the amounts.</b> The worker looks for the same return number in the payout sheet. A missing row or a different amount needs review."
diagram = "retail-flow"
steps = [
  {icon = "sheets-cube", label = "Return 2209", note = "Nordhem · €296.65"},
  {icon = "approve-check", label = "Payout for 2209", note = "Google Sheets · €296.65", link = "Amounts match"}
]

[[extra.how.tiles]]
icon = "team-engineering"
text = "<b>Pass on quality issues.</b> If the bolts won’t fit a LYCKA chair, include the batch from the box so engineering can check other seats."
diagram = "quality-hold"
alt = "Batch B24 of the LYCKA stackable chair is on hold."

[extra.week]
title = "A week <strong>on Nordhem’s returns desk</strong>"
intro = "Ines’s team has twelve open returns. One customer has called twice about a refund for the wrong item."

[[extra.week.days]]
day = "Monday"
text = "<b>Find the case.</b> Return 2209 is high on Ines’s list because the refund is over €150."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Confirm the decision.</b> Ines can see that the refund was approved. She checks whether finance has paid it."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Update the case.</b> Finance issues the €296.65 payment. Ines marks the return refunded."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the register.</b> The worker finds the matching payout. Ines can now give the customer a definite answer."

[[extra.week.days]]
day = "Friday"
text = "<b>Review the exceptions.</b> Finance checks any missing payments while service works through the remaining calls."

[extra.trio]
title = "How <strong>service and finance share the work</strong>"

[[extra.trio.items]]
icon = "record-link"
title = "One reference"
text = "Service and finance can match a refund even when the customer has several returns for the same amount."

[[extra.trio.items]]
icon = "late-flag"
title = "Explicit rules"
text = "A quality issue gets a priority flag even when the value of the return is small."

[[extra.trio.items]]
icon = "checklist-clipboard"
title = "Different queues"
text = "A refunded case leaves the open service list and becomes eligible for the payout check."

[[extra.faq.items]]
question = "Which cases count as open?"
answer = "Nordhem includes requested, inspecting and approved returns. The worker skips rejected and refunded ones."

[[extra.faq.items]]
question = "Can the team use a different priority rule?"
answer = "Yes. Describe which reasons, amounts or waiting times matter, then try the revised rule on familiar cases."

[[extra.faq.items]]
question = "What does finance see in the Slack notification?"
answer = "Nordhem’s refund worker only prepares the number of discrepancies. It sends nothing if all the payments match."
+++
