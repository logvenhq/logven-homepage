+++
title = "Finance"
weight = 5
template = "feature.html"
description = "Nordhem’s finance team uses Logven to trace a €9,433.46 bill to the right purchase order and check how much of the difference is VAT."

[extra]
icon = "team-finance"
summary = "Match supplier invoices to orders and separate tax from the agreed price."

[extra.hero]
title = "Why is the invoice <strong>higher than the order?</strong>"
body = "Nordhem’s finance team uses Logven to trace a €9,433.46 bill to the right purchase order and check how much of the difference is VAT."

[extra.problem]
art = "teams-finance"
title = "The invoice total <strong>doesn’t match the order</strong>"
body = [
  "A buyer quotes a price before tax. The supplier’s bill includes VAT. Both figures can be right, but the difference looks like an overcharge.",
  "You need the original order and the parts of the invoice side by side to tell.",
]

[extra.how]
title = "Check the bill <strong>before releasing payment</strong>"
intro = "Tobias starts with 15 overdue invoices. Logven connects the oldest bill to the order the buyer placed, so he can follow up without searching through email."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Start with the oldest bill.</b> A saved view shows overdue invoices in due date order. The first is a September bill from Vilkas Textiles."
diagram = "retail-register"
heading = "Supply Chain · Overdue"
fields = ["Due", "Invoice", "Total"]
rows = [["23 Sep", "09324", "€9,433.46"], ["11 Oct", "09323", "€14,676.48"], ["11 Oct", "09318", "€15,504.00"]]

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Follow the order number.</b> Vilkas has several orders with Nordhem. The invoice links to the one the buyer needs to check."
diagram = "retail-flow"
steps = [
  {icon = "file-page", label = "Invoice 09324", note = "Vilkas Textiles"},
  {icon = "delivery-box", label = "Purchase order 04124", note = "Supply Chain", link = "Billed against"}
]

[[extra.how.tiles]]
icon = "price-tag"
text = "<b>Separate the tax.</b> A 1% discount brings the €7,623 order to €7,546.77 before VAT. The full invoice total belongs on the payment list."
diagram = "nord-slip"
caption = "Invoice 09324"
issuer = "Vilkas Textiles"
rows = [["Before tax", "€7,546.77"], ["VAT", "€1,886.69"]]
amount = ["Due", "€9,433.46"]

[[extra.how.tiles]]
icon = "checklist-clipboard"
text = "<b>Confirm receipt.</b> Before approving payment, Tobias asks the warehouse to verify the quantity against its delivery record."
diagram = "retail-steps"
steps = [
  {label = "Buying", note = "Check agreed unit price"},
  {label = "Receiving", note = "Confirm quantity delivered"},
  {label = "Finance", note = "Approve the bill"}
]

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Separate disputes.</b> The board counts overdue bills separately from invoices under dispute. Each list needs a different follow-up."
diagram = "nord-invoices"
caption = "Invoices by status"
total = "24"
segments = [["Disputed", "4"], ["Overdue", "15"], ["Paid", "5"]]

[extra.week]
title = "A week <strong>with invoice 09324</strong>"
intro = "Tobias needs a decision from buying and proof of delivery from the warehouse before she can clear the Vilkas bill."

[[extra.week.days]]
day = "Monday"
text = "<b>Find the owner.</b> The overdue list points Tobias to Supply Chain. He sends the buyer a link to the invoice."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Check the terms.</b> The buyer confirms a 1% discount on 700 items at €10.89 each."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Reconcile the total.</b> Tobias adds €1,886.69 in VAT to the discounted price of €7,546.77. That matches the bill."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the goods.</b> Receiving confirms the count against the order. Tobias approves the bill in the accounting system."

[[extra.week.days]]
day = "Friday"
text = "<b>Record the payment.</b> The paid invoice leaves the overdue view. Its link to the order stays in the register."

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
+++
