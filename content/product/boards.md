+++
title = "Boards"
weight = 3
template = "feature.html"
description = "Describe the report you need. Logven puts totals, charts and lists together, with a saved view behind each one."

[extra]
icon = "boards-cube"
group = "tools"
summary = "Build reports from your saved views."

[extra.hero]
title = "Build a board <strong>from your sheets</strong>."
body = "Describe the report you need. Logven puts totals, charts and lists together, with a saved view behind each one."
image = "boards-hero"
alt = "Nordhem’s Retail Performance board shows sales over ten weeks, average basket and revenue by store."

[extra.problem]
art = "boards"
title = "The weekly report <strong>goes out of date</strong>"
body = [
  "You copy Friday’s sales into a chart. On Monday one store corrects a figure in the sheet.",
  "Now you have to find every total, chart and slide that used the old number.",
]

[extra.how]
title = "What goes <strong>behind each panel</strong>"
intro = "A panel is one part of a board. Its saved view picks the rows, and you choose whether to show a number, a chart or a table."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Describe the report.</b> Ask for sales by store, the average basket and a list of low stock. Check the Assistant’s plan before it builds the board."
image = "demo-sales"
alt = "Retail Performance shows net sales, average basket and revenue by store."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Choose the source.</b> One panel can use a view of weekly sales while another uses a filtered stock list."
image = "operations-views"
alt = "The five saved views of Retail Operations, from store stock below reorder point to net sales, with the sheet each one reads."

[[extra.how.tiles]]
icon = "totals-sigma"
text = "<b>Show a single figure.</b> Pick a total from the view, such as the sum of sales or the average basket."
image = "teams-operations-sales"
alt = "Weekly Store Sales shows revenue and basket size by store and week."

[[extra.how.tiles]]
icon = "field-type"
text = "<b>Compare values.</b> Pick the label and number for a chart. Here each bar is a store and its height is revenue."
image = "demo-panel"
alt = "The Revenue by store panel uses a saved view of Weekly Store Sales and a bar chart."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Keep the detail.</b> A table can show which products need ordering, with the count and reorder point beside each one."
image = "demo-shortages"
alt = "Retail Performance lists each low-stock product with the store, count and reorder point."

[extra.story]
title = "How Nordhem <strong>reviews eight stores</strong>"
intro = "Liv wants the store leads to see where sales differ and which products need attention. Both questions fit on one board."

[[extra.story.steps]]
text = "<b>Compare locations.</b> Each bar adds up the weekly sales rows for one store. Liv can see which stores account for most of the revenue."
image = "app-board"
alt = "Retail Performance shows net sales, average basket, revenue by store and week, and products below their reorder point."

[[extra.story.steps]]
text = "<b>Check the period.</b> The headline adds up ten weeks of net sales. The line below shows how revenue changed from week to week."
image = "teams-operations-boardweek"
alt = "Retail Performance shows ten weeks of net sales, the average basket and revenue by store and week."

[[extra.story.steps]]
text = "<b>Find the products.</b> The stock panel uses a separate view. It lists the store and product wherever a count falls below its reorder point."
image = "operations-reorder"
alt = "The Store Stock view “Store stock below reorder point”: products at Aarhus Tilst and Bergen Åsane with their stock on hand and reorder points."

[extra.trio]
title = "What happens <strong>when a figure changes</strong>"

[[extra.trio.items]]
icon = "sheets-cube"
title = "The source row"
text = "A store corrects its sales in the weekly sheet. That’s the only figure it needs to enter again."

[[extra.trio.items]]
icon = "record-link"
title = "The saved view"
text = "The view applies its filters and grouping to the corrected records and recalculates its totals."

[[extra.trio.items]]
icon = "boards-cube"
title = "The board"
text = "Every panel using that view shows the revised figures when you open the board."

[[extra.faq.items]]
question = "Can one board use several sheets?"
answer = "Yes. Each panel has its own saved view. The stock list and sales chart can come from different sheets."

[[extra.faq.items]]
question = "Can I see exceptions without changing the main total?"
answer = "Yes. Give the list a filtered view and keep the total on a view that includes every row."

[[extra.faq.items]]
question = "What if I want a different chart?"
answer = "Edit the panel. You can choose a bar, line, area or pie chart and change which columns it uses."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."

[[extra.more]]
page = "product/assistant.md"
text = "Ask about a sheet or review a plan for a new tool."

[[extra.more]]
page = "product/management.md"
text = "Follow a team’s backlog down to the cases that need help."
+++
