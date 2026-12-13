+++
title = "Customer service"
weight = 3
template = "feature.html"
description = "Logven ranks open returns using your service rules. A separate check compares refunds with the payouts finance recorded."

[extra]
icon = "team-customer-service"
summary = "Prioritise open returns and check refunds against payouts."

[extra.hero]
title = "Put <strong>urgent returns</strong> first."
body = "Logven ranks open returns using your service rules. A separate check compares refunds with the payouts finance recorded."
image = "teams-customer-service-hero"
alt = "The Customer Experience hub connects customers, returns and deliveries with two workers and a board."

[extra.problem]
art = "teams-customer-service"
title = "A return can be <strong>approved but still unpaid</strong>"
body = [
  "A customer calls back about a refund. Service can see that the return was approved. Finance keeps a separate record of money paid out.",
  "Without the return reference, it’s easy to mistake a decision about a refund for a payment.",
]

[extra.how]
title = "How to follow <strong>one case through two teams</strong>"
intro = "Use the return reference to keep the service decision and the payment check connected. Each worker handles a different part of the job."

[[extra.how.tiles]]
icon = "delivery-box"
text = "<b>Start with the delivery.</b> A saved list shows delayed orders with the customer, store and original promise date."
image = "management-deliveries"
alt = "The Delayed home deliveries view: four deliveries marked delayed, with customer, store and promised date."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Record the return.</b> Keep the reason, status and refund amount on the same row, from the first request to the final outcome."
image = "demo-returns"
alt = "Customer Returns lists the return reference, reason, status, refund amount and dates."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Sort open cases.</b> The worker flags quality issues and refunds of €150 or more. It skips closed cases."
image = "demo-triage"
alt = "Returns Triage reads Customer Returns and sorts the open cases."

[[extra.how.tiles]]
icon = "price-tag"
text = "<b>Check payouts.</b> A worker matches refunds to Google Sheets by reference and compares the amounts."
image = "demo-refund"
alt = "Refund Reconciliation compares Customer Returns with a payout register in Google Sheets."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Plan the shift.</b> The board separates open returns, late deliveries and urgent contacts."
image = "demo-experience"
alt = "Customer Experience shows open returns, delayed deliveries and urgent contacts."

[extra.week]
title = "A week <strong>on Nordhem’s returns desk</strong>"
intro = "Sam’s team has twelve open returns. One customer received the wrong item and is waiting for €296.65."

[[extra.week.days]]
day = "Monday"
text = "<b>Set priority.</b> The €296.65 refund meets the team’s €150 priority threshold."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Trace the item.</b> Sam follows the delivery reference to the original shipment."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Check the status.</b> The refund is approved. Has the payment gone through?"

[[extra.week.days]]
day = "Thursday"
text = "<b>Match the payout.</b> Once marked refunded, the case enters the payment check."

[[extra.week.days]]
day = "Friday"
text = "<b>Report differences.</b> Finance gets a count of missing or mismatched payments."

[extra.trio]
title = "What <strong>the two checks have in common</strong>"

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
question = "Does customer information go into Slack?"
answer = "Nordhem’s refund worker only prepares the number of discrepancies. It sends nothing if all the payments match."

[[extra.more]]
page = "teams/operations.md"
text = "Turn store counts into suggested orders for buyers."

[[extra.more]]
page = "teams/supply-chain.md"
text = "Rank late orders and track shipments to each warehouse."

[[extra.more]]
page = "teams/finance.md"
text = "Check overdue bills against orders and separate out VAT."

[[extra.more]]
page = "teams/engineering.md"
text = "Test a worker’s rules against results you can verify."

[[extra.more]]
page = "teams/management.md"
text = "Find out which team needs help and which cases are waiting."
+++
