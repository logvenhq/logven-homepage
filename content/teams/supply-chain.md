+++
title = "Supply chain"
weight = 3
template = "feature.html"
description = "Nordhem is waiting for 300 cushion covers. Logven shows the buyer how late they are and which warehouse needs an update."

[extra]
icon = "team-supply-chain"
summary = "Find late orders and tell the warehouse when to expect a delivery."

[extra.hero]
title = "Which supplier <strong>should we call first?</strong>"
body = "Nordhem is waiting for 300 cushion covers. Logven shows the buyer how late they are and which warehouse needs an update."

[extra.problem]
art = "teams-supply-chain"
title = "A supplier changes <strong>the delivery date</strong>"
body = [
  "The buyer has the original promise. The warehouse has a new arrival estimate from the carrier.",
  "Replace one date with the other and you lose the ability to tell how late the supplier is or when to expect the goods.",
]

[extra.how]
title = "Keep the promise <strong>and the latest estimate</strong>"
intro = "The buyer measures delays against the date on the purchase order. Receiving needs the carrier’s latest estimate. Logven links the two records so both teams can plan."

[[extra.how.tiles]]
icon = "weeks-calendar"
text = "<b>Measure the delay.</b> Vilkas promised delivery on 6 December. Five days later, the covers still haven’t arrived at Tampere."
diagram = "nord-dates"

[[extra.how.tiles]]
icon = "price-tag"
text = "<b>Check the value at risk.</b> The order gives the buyer the quantity, unit price and supplier to quote on the call."
diagram = "nord-slip"
caption = "Order 04139"
issuer = "Vilkas Textiles"
rows = [["MOLN cushion cover", "300"], ["Unit price", "€4.00"]]
amount = ["Order value", "€1,200"]

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Rank the calls.</b> A worker lists open orders by days overdue, using order value to break ties. It skips received and cancelled orders."
diagram = "late"

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Identify the shipment.</b> A carrier can handle several orders for Vilkas. The link gives receiving the right load to ask about."
diagram = "retail-flow"
steps = [
  {icon = "sheets-cube", label = "Order 04139", note = "300 MOLN cushion covers"},
  {icon = "delivery-box", label = "Shipment 7118", note = "Tampere warehouse", link = "Booked on"}
]

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Plan receiving.</b> Open the list behind the board’s count of late shipments. The destination tells Mira which warehouse to update."
diagram = "retail-register"
heading = "Late inbound shipments"
fields = ["Destination", "Shipment", "Delay"]
rows = [["Tampere", "7118", "5 days"], ["Oslo", "7113", "4 days"], ["Jönköping", "7108", "3 days"], ["Copenhagen", "7103", "2 days"]]

[extra.week]
title = "A week <strong>following order 04139</strong>"
intro = "Mira buys home textiles for Nordhem. The 300 MOLN cushion covers were due on Sunday, 6 December."

[[extra.week.days]]
day = "Monday"
text = "<b>Catch the delay.</b> Mira’s Monday list shows the order is a day late. She calls Vilkas for a tracking reference."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Trace the load.</b> Mira follows the link from order 04139 to shipment 7118. The carrier has a booking for Tampere."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Check the destination.</b> Tampere has no record of unloading the covers. Receiving asks the carrier how many left the factory."

[[extra.week.days]]
day = "Thursday"
text = "<b>Update the warehouse.</b> Mira marks the shipment delayed so the team can give its unloading slot to another truck."

[[extra.week.days]]
day = "Friday"
text = "<b>Call Vilkas again.</b> Five days late, the order now tops the list. Mira asks how many covers can arrive next week."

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
+++
