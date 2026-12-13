+++
title = "Finance"
weight = 4
template = "feature.html"
description = "Link each bill to its supplier, purchase order and department. Check what makes up the amount before you approve a payment."

[extra]
icon = "team-finance"
summary = "Match invoices to purchase orders and flag overdue bills."

[extra.hero]
title = "Trace an overdue invoice <strong>back to the order</strong>."
body = "Link each bill to its supplier, purchase order and department. Check what makes up the amount before you approve a payment."
image = "teams-finance-hero"
alt = "The Finance & People hub links invoices and budgets to Nordhem’s Finance & Performance board."

[extra.problem]
art = "teams-finance"
title = "The invoice total <strong>doesn’t match the order</strong>"
body = [
  "A buyer quotes a price before tax. The supplier’s bill includes VAT. Both figures can be right, but the difference looks like an overcharge.",
  "You need the original order and the parts of the invoice side by side to tell.",
]

[extra.how]
title = "How finance <strong>checks a bill</strong>"
intro = "The invoice and order keep their own amounts. A shared order reference lets you compare the right two records."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Keep an invoice register.</b> Record the supplier’s reference, due date, payment status and amounts before and after tax."
image = "demo-invoices"
alt = "Nordhem’s invoices with their references, due dates, amounts and payment status."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Open one invoice.</b> The record links to the supplier, purchase order and department responsible for the cost."
image = "demo-record"
alt = "An invoice with its supplier, order reference, department, amount and due date."

[[extra.how.tiles]]
icon = "delivery-box"
text = "<b>Check the agreed price.</b> Look up the units and unit cost on the order before comparing the subtotal with the bill."
image = "demo-orders"
alt = "Purchase Orders lists order references, quantities and costs."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Separate the exceptions.</b> Save a view of overdue invoices, sorted by due date, with the department beside each amount."
image = "demo-overdue"
alt = "Overdue invoices with supplier, department, due date and total."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Check the forecast.</b> See overdue bills alongside the gap between each department’s budget and forecast."
image = "demo-budget"
alt = "Finance & Performance shows overdue invoices and spending by department."

[extra.week]
title = "A week <strong>checking Nordhem’s overdue bills</strong>"
intro = "Nora starts with 15 overdue invoices. The first is a €9,433.46 bill from Vilkas Textiles."

[[extra.week.days]]
day = "Monday"
text = "<b>Find the bill.</b> The first overdue invoice is 09324. It belongs to Supply Chain."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Trace the order.</b> The invoice links to order 04124 and the terms buying agreed."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Separate the tax.</b> Nora finds €7,546.77 before tax and €1,886.69 in VAT."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the price.</b> The total is right. Nora compares the subtotal with the order."

[[extra.week.days]]
day = "Friday"
text = "<b>Record payment.</b> A paid bill leaves the overdue list and stays in the register."

[extra.trio]
title = "Three ways to <strong>read the same register</strong>"

[[extra.trio.items]]
icon = "price-tag"
title = "By amount"
text = "Use the full amount for the payment list. Keep the amount before tax for comparisons with order prices."

[[extra.trio.items]]
icon = "weeks-calendar"
title = "By due date"
text = "Sort outstanding bills by date so the oldest overdue items come first."

[[extra.trio.items]]
icon = "by-team"
title = "By department"
text = "Group invoices by department to see which team can explain a charge or help resolve a dispute."

[[extra.faq.items]]
question = "Do we have to replace our accounting software?"
answer = "No. Start with an invoice export. Keep the invoice and order references so you can connect the rows to buying’s records."

[[extra.faq.items]]
question = "Can we keep disputed bills off the payment list?"
answer = "Yes. Filter the payment view by status and keep a separate view of disputes. Both use the same invoice records."

[[extra.faq.items]]
question = "Does changing the status release a payment?"
answer = "No. This setup tracks the bill and the checks around it. Finance still authorises payments in its usual system."

[[extra.more]]
page = "teams/operations.md"
text = "Turn store counts into suggested orders for buyers."

[[extra.more]]
page = "teams/supply-chain.md"
text = "Rank late orders and track shipments to each warehouse."

[[extra.more]]
page = "teams/customer-service.md"
text = "Prioritise open returns and check refunds against payouts."

[[extra.more]]
page = "teams/engineering.md"
text = "Test a worker’s rules against results you can verify."

[[extra.more]]
page = "teams/management.md"
text = "Find out which team needs help and which cases are waiting."
+++
