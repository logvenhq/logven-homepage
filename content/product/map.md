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
title = "What uses <strong>this sheet?</strong>"
body = "See which boards and workers use a sheet. Follow their links across operations before you change a column or retire a list."
diagram = "retail-map"
sources = [["Weekly Store Sales", "Net sales"], ["Store Stock", "Units on hand"], ["Product Range", "Product codes"], ["Suppliers", "Lead times"]]

[extra.problem]
art = "map"
title = "A column can look <strong>unused</strong>"
body = [
  "You’re about to tidy up the reasons customers give for a return. Nobody on your team seems to use the old categories.",
  "Another team may use them to sort urgent cases or count complaints. You need to know where to look before you merge two labels.",
]

[extra.how]
title = "How to <strong>read the map</strong>"
intro = "Start with a report to find its sources, or start with a sheet to see which reports and automations could change with it."

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>Trace a board back to its sources.</b> Follow the incoming lines to see which sheets supply the figures on a board."
diagram = "board-sources"
sources = [
  { name = "Home Deliveries", records = 36 },
  { name = "Customer Contacts", records = 30 },
  { name = "Customer Returns", records = 20 },
]
board = "Customer Experience"

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>Focus on one job.</b> Open an operation’s hub for a smaller map of the sheets, workers and boards it uses."
diagram = "returns-links"

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Start at the sheet.</b> A link between sheets means records in one can point to related records in the other."
diagram = "retail-ticket"
heading = "Linked records"
note = "Returns → Deliveries"
rows = [["From", "Returns"], ["Field", "Delivery"], ["To", "Deliveries"]]

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Check a worker’s access.</b> The map key distinguishes workers that read a sheet from those that can change its records."
diagram = "retail-flow"
steps = [
  {icon = "sheets-cube", label = "Returns", note = "Source sheet"},
  {icon = "workers-cube", label = "Returns Triage", note = "Read access", link = "Reads"}
]

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Check the report.</b> Open the connected board and check its saved view. A filter may leave some records out of a total."
diagram = "retail-total"
heading = "Open returns"
total = "12 of 20"
count = 20
highlight = 12
note = "8 cases closed"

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
answer = "Choose Map in the workspace sidebar. For a closer look at one operation, open its hub."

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
