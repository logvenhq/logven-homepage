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
alt = "A board with a sales total, an average, charts by store and week, and a table of items running low."

[extra.problem]
art = "boards"
title = "Keep your report <strong>connected to its source</strong>"
body = [
  "Copying a figure into a slide leaves the report behind as soon as the source changes.",
  "A board reads directly from saved views. Correct the original entry and every panel that uses it can show the new figure.",
]

[extra.how]
title = "What goes <strong>behind each panel</strong>"
intro = "A panel displays a number, a chart or a table. Give each panel a saved view to control which rows it includes and how it groups them."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Describe the report.</b> Tell the Assistant which figures to show together. Review its plan for the panels and their sources before it builds the board."
image = "app-board"
alt = "A board showing totals, charts and a table from two different sheets."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Choose a view.</b> Use a filter to narrow the results or group rows by a field. Panels on the same board can read from different sheets."
diagram = "retail-flow"
steps = [
  { label = "Sales", note = "One row per transaction", icon = "sheets-cube" },
  { label = "Monthly totals", note = "Group by month and add sales", icon = "views-funnel" },
  { label = "Sales report", note = "One bar per month", icon = "boards-cube" },
]

[[extra.how.tiles]]
icon = "totals-sigma"
text = "<b>Highlight a figure.</b> A number panel shows a total, count or average. Name the period so readers know what the figure covers."
diagram = "retail-total"
heading = "Orders completed this month"
total = "84 of 120"
count = 20
highlight = 14
note = "70% complete"

[[extra.how.tiles]]
icon = "field-type"
text = "<b>Compare values.</b> Choose a label and a number for each point on the chart. A bar chart makes monthly differences easy to spot."
diagram = "retail-bars"
heading = "Monthly sales · € thousands"
bars = [
  { name = "Jan", value = 48 },
  { name = "Feb", value = 36 },
  { name = "Mar", value = 54 },
  { name = "Apr", value = 45 },
]

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Show the exceptions.</b> Add a filtered table beside a total so readers can find the individual records that still need attention."
diagram = "retail-register"
heading = "Orders awaiting dispatch"
fields = ["Order", "Due", "Units"]
rows = [
  ["1028", "8 Apr", "12"],
  ["1034", "9 Apr", "30"],
  ["1041", "11 Apr", "8"],
]

[extra.trio]
title = "What happens <strong>when a figure changes</strong>"

[[extra.trio.items]]
icon = "sheets-cube"
title = "The source row"
text = "Correct a value in the original sheet, even if several reports use it."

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
answer = "Yes. Each panel has its own saved view. You can combine an order table with a chart from a separate sales sheet."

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
