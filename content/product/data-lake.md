+++
title = "Data lake"
weight = 7
template = "feature.html"
description = "Bring your teams’ records and files together. Links between sheets let you use information from across the business without maintaining separate copies."

[extra]
icon = "feature-data-lake"
group = "platform"
summary = "Connect records and files across teams."

[extra.hero]
title = "Build <strong>one data lake</strong> from everyday work."
body = "Bring your teams’ records and files together. Links between sheets let you use information from across the business without maintaining separate copies."
image = "lake-hero"
alt = "The Documents sheet links agreements and certificates to the records they describe."

[extra.problem]
art = "data-lake"
title = "How do <strong>separate records</strong> fit together?"
body = [
  "A supplier name can appear on dozens of orders, deliveries and invoices. Matching by name alone leaves every team to work out which ones belong together.",
  "Link each record to its order once. Anyone checking the invoice can follow the link back to the original purchase.",
]

[extra.how]
title = "What makes it <strong>one data lake</strong>"
intro = "Each team looks after its own sheets. Together, the records, files and links form a shared data lake that other teams can use in reports and automations."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Give each entry a record.</b> Keep dates, quantities and references in separate fields so they can be sorted, filtered and compared."
diagram = "retail-register"
heading = "Purchase orders"
fields = ["Reference", "Order date", "Quantity"]
rows = [
  ["PO-1028", "4 Apr", "12"],
  ["PO-1034", "5 Apr", "30"],
  ["PO-1041", "7 Apr", "8"],
]

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Link related records.</b> A link points to a specific row in another sheet. Several deliveries can refer to the same order."
diagram = "retail-flow"
steps = [
  { label = "Purchase order", note = "PO-1034 · 30 units", icon = "sheets-cube" },
  { label = "Delivery records", note = "18 units and 12 units", icon = "delivery-box", link = "Two linked rows" },
]

[[extra.how.tiles]]
icon = "file-page"
text = "<b>Attach original files.</b> Keep an agreement with its supplier record. A worker can read the PDF and extract the terms you need."
diagram = "retail-flow"
steps = [
  { label = "Supplier record", note = "Agreement attached", icon = "record-link" },
  { label = "Payment terms", note = "30 days from invoice date", icon = "file-page" },
]

[[extra.how.tiles]]
icon = "price-tag"
text = "<b>Use the same reference.</b> Finance can keep invoice amounts in its own sheet and link each bill to the order it covers."
diagram = "retail-ticket"
heading = "Invoice 407"
note = "Linked to PO-1034"
rows = [["Quantity", "30"], ["Unit cost", "€16.00"], ["Net amount", "€480.00"]]

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>Reuse the records.</b> A board and a worker can read the same sheet. A change to a row is available to both."
diagram = "order-links"

[extra.trio]
title = "How to connect <strong>the first two lists</strong>"

[[extra.trio.items]]
icon = "pilot-target"
title = "Choose a question"
text = "Start with a check that takes two teams, such as whether an invoice covers goods you ordered."

[[extra.trio.items]]
icon = "record-link"
title = "Find the link"
text = "Choose a reference that identifies a single record. An order number distinguishes purchases from the same supplier."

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
