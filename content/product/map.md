+++
title = "Map"
weight = 8
template = "feature.html"
description = "Before changing a sheet, follow its links to the workers and reports that use it across teams."

[extra]
icon = "feature-map"
group = "platform"
summary = "See which reports and routines depend on a sheet."

[extra.hero]
title = "See what depends on each sheet."
body = "Before changing a sheet, follow its links to the workers and reports that use it across teams."
image = "map-hero"
alt = "Nordhem’s map connects Home Deliveries and Customer Contacts to the Customer Experience board."

[extra.problem]
art = "map"
title = "A column can look <strong>unused</strong>"
body = [
  "You’re about to tidy up the reasons customers give for a return. Nobody on your team seems to use the old categories.",
  "Another team may use them to sort urgent cases or count complaints. You need to know where to look before you merge two labels.",
]

[extra.how]
title = "How to <strong>read the map</strong>"
intro = "Each box is a sheet, worker or board. A line tells you how two are connected. Follow it to find the rule or report worth checking."

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>Trace a board back to its sources.</b> One board brings together late deliveries, urgent contacts and open returns."
diagram = "board-sources"
sources = [
  { name = "Home Deliveries", records = 36 },
  { name = "Customer Contacts", records = 30 },
  { name = "Customer Returns", records = 20 },
]
board = "Customer Experience"

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>Focus on one job.</b> The hub shows a smaller map. Here Customer Returns feeds two workers and a board."
image = "demo-customers"
alt = "Customer Experience connects returns and deliveries to two workers and a board."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Start at the sheet.</b> Look at the fields in use, such as the reason for a return, its status and the refund amount."
image = "demo-returns"
alt = "Customer Returns lists the return reference, reason, status, refund amount and dates."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Follow a line to a worker.</b> Read its steps to find out which fields it checks and how they affect the result."
image = "demo-triage"
alt = "Returns Triage reads Customer Returns and sorts the open cases."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Follow a line to a board.</b> Check which totals or charts group the rows you’re about to change."
image = "demo-experience"
alt = "Customer Experience shows open returns, delayed deliveries and urgent contacts."

[extra.story]
title = "What happens if Nordhem <strong>renames a return reason</strong>?"
intro = "Sam wants to merge two categories. The map tells him which parts of customer service to check before he edits the sheet."

[[extra.story.steps]]
text = "<b>Find the readers.</b> Customer Returns connects to Returns Triage, Refund Reconciliation and the service board. Each uses the list differently."
image = "demo-customers"
alt = "Customer Experience connects returns and deliveries to two workers and a board."

[[extra.story.steps]]
text = "<b>Check the priority rule.</b> Returns Triage flags quality issues. Renaming that category could change which cases the team sees first."
image = "privacy-spec"
alt = "Returns Triage’s spec: it reads Customer Returns and has no external actions."

[[extra.story.steps]]
text = "<b>Check the chart.</b> The board groups returns by reason. Sam needs to decide how to count older cases after the change."
image = "demo-experience"
alt = "Customer Experience shows open returns, delayed deliveries and urgent contacts."

[extra.trio]
title = "What <strong>the lines mean</strong>"

[[extra.trio.items]]
icon = "sheets-cube"
title = "Between sheets"
text = "A field links records in two sheets. A return can point to the delivery it came from."

[[extra.trio.items]]
icon = "workers-cube"
title = "Between a sheet and a worker"
text = "The key distinguishes reading records, adding or changing them, deleting them and starting a job."

[[extra.trio.items]]
icon = "boards-cube"
title = "Between a sheet and a board"
text = "A panel takes its figures from a view of the sheet. Open the view to check which rows count."

[[extra.faq.items]]
question = "Where do I find the company map?"
answer = "Open Optimization, choose Advanced and expand Model. For a single operation, open its hub."

[[extra.faq.items]]
question = "Does the map tell me which formula to change?"
answer = "It identifies the connected work. Open the worker’s spec or the board’s saved view to check the exact rule."

[[extra.faq.items]]
question = "Why does a sheet appear outside its own operation?"
answer = "Another team can use the sheet without copying it. The workspace map shows those connections across operations."

[[extra.more]]
page = "product/data-lake.md"
text = "Connect orders, files and invoices across teams."

[[extra.more]]
page = "product/operations.md"
text = "Group the sheets, workers and reports behind one job."

[[extra.more]]
page = "product/housekeeping.md"
text = "Review unused lists and suggested moves each morning."
+++
