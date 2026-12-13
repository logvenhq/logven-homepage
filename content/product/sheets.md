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
alt = "Nordhem’s Store Stock sheet in Logven: for each product in each store, the stock on hand, the reorder point, a Yes or No reorder flag and the weeks of cover."

[extra.problem]
art = "sheets"
title = "One stock list becomes <strong>five different files</strong>"
body = [
  "A buyer filters the stock list to show what needs ordering. A store saves just its own rows. Finance adds totals to another copy.",
  "When a delivery arrives, the store updates its file. The buyer’s copy still says to order more.",
]

[extra.how]
title = "How <strong>one sheet</strong> serves several teams"
intro = "A sheet holds the records. A view remembers which records to show and how to arrange them."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Link each row.</b> A stock count points to a store and a product. Open either record for the details behind the count."
image = "sheets-record"
alt = "A Store Stock record linked to the Aarhus Tilst store and the STRAND laundry basket, with 2 on hand against a reorder point of 54."

[[extra.how.tiles]]
icon = "pause-circle"
text = "<b>Check a column change.</b> Logven warns you when a worker that uses the sheet will need a review."
image = "sheets-review"
alt = "Creating a column on Store Stock: Logven warns that the change will request a review of the one worker using the sheet."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Save a view.</b> Choose columns, filters and a sort order. Open it again to see the rows that match today."
image = "sheets-views"
alt = "The five saved views in Retail Operations, such as Store stock below reorder point and Revenue by store."

[[extra.how.tiles]]
icon = "totals-sigma"
text = "<b>Group and total.</b> Count products by store or add up the units on hand for each location."
image = "sheets-group"
alt = "Store Stock grouped by store, with a count of stock rows and sums of the stock on hand and the reorder points."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Use a view on a board.</b> The buyer’s low-stock list can sit beside the sales chart without another export."
image = "sheets-board"
alt = "A panel on the Retail Performance board that lists the Store stock below reorder point view."

[extra.story]
title = "How Nordhem <strong>counts shortages by store</strong>"
intro = "Liv wants to know how many products need reordering at each of eight stores. A total across all stores would hide the gaps."

[[extra.story.steps]]
text = "<b>Start with the stores.</b> Each location has one record with its code, city and market. Stock rows link back to it."
image = "sheets-stores"
alt = "The Stores sheet: eight Nordhem stores from Stockholm Arninge to Aarhus Tilst, with store code, city, country, market and format."

[[extra.story.steps]]
text = "<b>Filter the stock.</b> The buyers’ view keeps rows marked for reorder and shows the count beside the reorder point."
image = "sheets-low"
alt = "The Store stock below reorder point view: only rows that need a reorder, with the store, the product, the stock on hand and the reorder point."

[[extra.story.steps]]
text = "<b>Count the rows in each group.</b> Ten products need reordering in Aarhus and six in Bergen. Open either group for the quantities."
image = "sheets-totals"
alt = "The low-stock view grouped by store: ten products below the reorder point in Aarhus Tilst, six in Bergen Åsane and ten in Copenhagen Valby."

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
