+++
title = "Supply chain"
weight = 2
template = "feature.html"
description = "Link purchase orders to incoming shipments. A worker ranks overdue orders by days late and value, ready for your buyers."

[extra]
icon = "team-supply-chain"
summary = "Rank late orders and track shipments to each warehouse."

[extra.hero]
title = "Find the orders <strong>worth a supplier call</strong>."
body = "Link purchase orders to incoming shipments. A worker ranks overdue orders by days late and value, ready for your buyers."
image = "teams-supply-chain-hero"
alt = "Nordhem’s Supply Chain hub connects orders, shipments and stock to a follow-up worker and board."

[extra.problem]
art = "teams-supply-chain"
title = "A supplier changes <strong>the delivery date</strong>"
body = [
  "The buyer has the original promise. The warehouse has a new arrival estimate from the carrier.",
  "Replace one date with the other and you lose the ability to tell how late the supplier is or when to expect the goods.",
]

[extra.how]
title = "Track <strong>two dates for one order</strong>"
intro = "Keep the promised date on the purchase order and the latest arrival estimate on the shipment. Use each for a different decision."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Keep the original terms.</b> Record units, price, supplier and agreed date against the order number."
image = "demo-orders"
alt = "Purchase Orders lists order references, quantities and costs."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Follow the shipment.</b> Link it to the order and track the carrier, departure date, expected arrival and current status."
image = "demo-shipments"
alt = "Inbound Shipments shows the carrier, departure date, expected arrival and status for each shipment."

[[extra.how.tiles]]
icon = "late-flag"
text = "<b>Plan for delays.</b> The late list shows each shipment’s supplier, destination and days overdue."
image = "management-shipments"
alt = "The Late inbound shipments view: four delayed shipments with their supplier, destination, expected date and days late."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Prepare the call list.</b> The worker skips cancelled and received orders. It ranks the rest by days overdue, then value."
image = "demo-followup"
alt = "Purchase Order Follow-up reads the orders and checks which suppliers need a reminder."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Check the stock risk.</b> The board shows late inbound shipments alongside products below their reorder point."
image = "demo-supply"
alt = "Supply & Inventory shows 30 products below their reorder point and four late shipments."

[extra.week]
title = "A week <strong>chasing a late shipment</strong>"
intro = "Mira buys stock for Nordhem. One order for 300 cushion covers is holding up a delivery to Tampere."

[[extra.week.days]]
day = "Monday"
text = "<b>Start at the top.</b> Order 04139 is five days late and worth €1,200."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Check the date.</b> Vilkas Textiles promised to deliver the covers on 6 December."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Find the centre.</b> The delayed shipment is bound for the Tampere warehouse."

[[extra.week.days]]
day = "Thursday"
text = "<b>Call Vilkas.</b> Mira updates the arrival estimate and keeps the original promise."

[[extra.week.days]]
day = "Friday"
text = "<b>Check again.</b> Once marked received, the order drops off the next call list."

[extra.trio]
title = "What <strong>each team needs from the same order</strong>"

[[extra.trio.items]]
icon = "delivery-box"
title = "Receiving"
text = "Filter shipments by destination so each centre sees the goods it should prepare for."

[[extra.trio.items]]
icon = "weeks-calendar"
title = "Buying"
text = "Keep the promised date for the overdue calculation, even when a carrier revises its estimate."

[[extra.trio.items]]
icon = "history-log"
title = "Supply leads"
text = "Open a previous run to see which orders were already late when the team last called."

[[extra.faq.items]]
question = "Is an order due today already late?"
answer = "In this example, no. The worker only includes orders due before the date of the check."

[[extra.faq.items]]
question = "What if two suppliers are equally late?"
answer = "The higher-value order comes first. You can describe another rule if a different factor matters more to your buyers."

[[extra.faq.items]]
question = "Does the worker email suppliers?"
answer = "This one only prepares a list. A worker that sends email needs access to a connected tool and can wait for approval before sending."

[[extra.more]]
page = "teams/operations.md"
text = "Turn store counts into suggested orders for buyers."

[[extra.more]]
page = "teams/customer-service.md"
text = "Prioritise open returns and check refunds against payouts."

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
