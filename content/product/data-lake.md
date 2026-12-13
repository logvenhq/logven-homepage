+++
title = "Data lake"
weight = 7
template = "feature.html"
description = "Each team keeps its own sheets and files. Logven links their records so you can follow one purchase from order to invoice."

[extra]
icon = "feature-data-lake"
group = "platform"
summary = "Connect records and files across teams."

[extra.hero]
title = "Build <strong>one data lake</strong> from everyday work."
body = "Each team keeps its own sheets and files. Logven links their records so you can follow one purchase from order to invoice."
image = "lake-hero"
alt = "Nordhem’s Documents sheet links agreements and certificates to the suppliers and products they cover."

[extra.problem]
art = "data-lake"
title = "One purchase leaves <strong>three separate records</strong>"
body = [
  "Buying knows what you ordered. The warehouse knows what arrived. Finance knows what the supplier charged.",
  "If the lists only share a supplier name, someone has to work out which of a dozen orders the bill belongs to.",
]

[extra.how]
title = "What makes it <strong>one data lake</strong>"
intro = "The data lake is the collection of records and files your teams build together. Links between records let one team use another’s work."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Start with the order.</b> Buying records the order number, units and price once. The order number gives other teams a way to refer to it."
image = "demo-orders"
alt = "Purchase Orders lists order references, quantities and costs."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Connect the shipment.</b> The warehouse can track the carrier and arrival date separately and link the shipment to its order."
image = "demo-shipments"
alt = "Inbound Shipments shows the carrier, departure date, expected arrival and status for each shipment."

[[extra.how.tiles]]
icon = "file-page"
text = "<b>Include the paperwork.</b> Attach files to suppliers or products. A worker can read a PDF and pull details into a sheet."
image = "demo-documents"
alt = "Nordhem’s Documents sheet links files to suppliers and products."

[[extra.how.tiles]]
icon = "price-tag"
text = "<b>Link the invoice.</b> Finance keeps its own due dates and amounts while referring to the order the buyer entered."
image = "demo-invoices"
alt = "Nordhem’s invoices with their references, due dates, amounts and payment status."

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>See what uses the data.</b> The map shows where those sheets feed other records, reports and routines."
image = "demo-connections"
alt = "Lines on the workspace map connect each sheet to the work that uses it."

[extra.story]
title = "How Nordhem <strong>checks a supplier invoice</strong>"
intro = "A supplier has several orders with Nordhem. Nora in finance needs to find the one covered by a particular bill."

[[extra.story.steps]]
text = "<b>Start with the reference.</b> The invoice for €9,433.46 names Vilkas Textiles and links to purchase order PO-2026-04124."
image = "demo-record"
alt = "An invoice with its supplier, order reference, department, amount and due date."

[[extra.story.steps]]
text = "<b>Check the order.</b> The order number tells Nora which products and quantities to check, even with several orders from Vilkas."
image = "management-orders"
alt = "The Open purchase orders view, filtered to confirmed, in production, in transit and delayed orders and sorted by expected date, with the four delayed ones first."

[[extra.story.steps]]
text = "<b>Check the shipment.</b> A booking confirms the carrier has a job. Nora checks the shipment status to see if the goods arrived."
image = "demo-shipments"
alt = "Inbound Shipments shows the carrier, departure date, expected arrival and status for each shipment."

[extra.trio]
title = "How to connect <strong>the first two lists</strong>"

[[extra.trio.items]]
icon = "pilot-target"
title = "Choose a question"
text = "Start with a check that takes two teams, such as whether an invoice covers goods you ordered."

[[extra.trio.items]]
icon = "record-link"
title = "Find the link"
text = "Use the detail that identifies one record. An order number can narrow down a supplier with hundreds of purchases."

[[extra.trio.items]]
icon = "operation-container"
title = "Add the next source"
text = "Connect delivery records when you need to check receipt as well as price. The order links can stay in place."

[[extra.faq.items]]
question = "Do we have to move all our data first?"
answer = "No. Start with one team’s sheet and a second source that helps answer a question. There’s no month-long setup."

[[extra.faq.items]]
question = "Can we keep using an outside system?"
answer = "Yes. For example, a worker can read payments from a connected Google sheet and compare them with returns in Logven."

[[extra.faq.items]]
question = "Who keeps the data organised as we add more?"
answer = "Logven checks how sheets are used each night. It suggests where they belong and flags work worth reviewing. Your team decides what moves."

[[extra.more]]
page = "product/map.md"
text = "Find the workers and reports that depend on a sheet."

[[extra.more]]
page = "product/housekeeping.md"
text = "Review unused lists and suggested moves each morning."

[[extra.more]]
page = "product/deployment.md"
text = "Choose your own servers or a cloud hosted in Europe."
+++
