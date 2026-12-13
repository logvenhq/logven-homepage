+++
title = "Sheets"
weight = 1
template = "feature.html"
description = "Link each row to the records it belongs to. Save different filters, groups and totals without copying the sheet."

[extra]
icon = "sheets-cube"
group = "tools"
summary = "Link records and save a view for each team."

[extra.hero]
title = "Keep one list and give each team <strong>its own view</strong>."
body = "Link each row to the records it belongs to. Save different filters, groups and totals without copying the sheet."
image = "sheets-hero"
alt = "A sheet showing product codes, quantities, reorder points and links to store and product records."

[extra.problem]
art = "sheets"
title = "Give every team <strong>the latest records</strong>"
body = [
  "When each team keeps a separate export, a change to the original record leaves every copy out of date.",
  "A saved view remembers the columns, filters and sorting a team needs. Everyone works from the same underlying records.",
]

[extra.how]
title = "How <strong>one sheet</strong> serves several teams"
intro = "Each row is a record. Give its columns a type, connect it to related records and save a view for each way your team works with the data."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Link related records.</b> Use a link column to connect a row to a record in another sheet. Open the link to check the original details."
diagram = "retail-flow"
steps = [
  { label = "Order 1048", note = "Customer account 216", icon = "sheets-cube" },
  { label = "Account 216", note = "Billing address and payment terms", icon = "member-badge", link = "Customer link" },
]

[[extra.how.tiles]]
icon = "pause-circle"
text = "<b>Check a column change.</b> Logven warns you when a worker that uses the sheet will need a review."
image = "sheets-review"
alt = "Creating a column on Store Stock: Logven warns that the change will request a review of the one worker using the sheet."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Save a view.</b> Choose which columns to show, filter the rows and set a sort order. The view remembers all three."
diagram = "retail-steps"
steps = [
  { label = "Columns", note = "Reference, date and status" },
  { label = "Filter", note = "Open items only" },
  { label = "Sort", note = "Oldest first" },
]

[[extra.how.tiles]]
icon = "totals-sigma"
text = "<b>Group and total.</b> Group rows by a field, then count records or add up a number column for each group."
diagram = "retail-bars"
heading = "Requests by status"
bars = [
  { name = "New", value = 12 },
  { name = "Review", value = 8 },
  { name = "Ready", value = 4 },
  { name = "Closed", value = 19 },
]

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Use a view on a board.</b> A table or chart can read the filtered rows directly. Edit a record once to update the source for every panel."
diagram = "retail-flow"
steps = [
  { label = "Requests", note = "All records", icon = "sheets-cube" },
  { label = "Open work", note = "Only unresolved requests", icon = "boards-cube", link = "Saved view" },
]

[extra.trio]
title = "What <strong>a record keeps</strong>"
body = "A row can hold the information behind a figure as well as the figure itself."

[[extra.trio.items]]
icon = "field-type"
title = "Column types"
text = "A date column sorts by date. A number column can be added up. A link points to a record in another sheet."

[[extra.trio.items]]
icon = "history-log"
title = "Change history"
text = "Open a record to see when it changed and whether a person or a worker made the change."

[[extra.trio.items]]
icon = "file-page"
title = "Original files"
text = "Attach an invoice to its row. A worker can read the PDF and pull out details such as the due date."

[extra.faq]

[[extra.faq.items]]
question = "What happens when a row stops matching a filter?"
answer = "It disappears from that view and stays in the sheet. Other views still show it if it matches their filters."

[[extra.faq.items]]
question = "Can someone edit a row from a view?"
answer = "Yes. The edit changes the original record, so other views and boards that use it reflect the change."

[[extra.faq.items]]
question = "Can we start with Google Sheets?"
answer = "Yes. A worker can read a connected Google sheet on a schedule and bring new rows into Logven."

[[extra.faq.items]]
question = "Can we take a list out of Logven?"
answer = "Yes. You can copy rows as CSV to use in another spreadsheet or send to a supplier."

[[extra.more]]
page = "product/boards.md"
text = "Build a report from the views your teams already use."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/assistant.md"
text = "Ask about a sheet or review a plan for a new tool."
+++
