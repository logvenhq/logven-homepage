+++
title = "Management"
weight = 10
template = "feature.html"
description = "Count open work by team, then check the records behind each total. Give managers a company-wide view without ranking individual employees."

[extra]
icon = "feature-management"
group = "platform"
summary = "See which orders and cases make up a backlog."

[extra.hero]
title = "See where <strong>work is waiting</strong> across the company."
body = "Count open work by team, then check the records behind each total. Give managers a company-wide view without ranking individual employees."
image = "management-hero"
alt = "A service board with totals for open returns, delayed deliveries and urgent contacts."

[extra.problem]
art = "management"
title = "What does <strong>each total</strong> count?"
body = [
  "A late shipment to a warehouse and a late delivery to a customer can both appear under “delays”. Adding those totals says little about who needs help.",
  "Use a separate view for each measure. Its filters show exactly what qualifies and its rows identify the work waiting for attention.",
]

[extra.how]
title = "Go from <strong>a count to a decision</strong>"
intro = "A board can combine figures from several teams. Each panel keeps its own source and filters so you can check how the team arrived at a number."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Choose what to monitor.</b> Use a number panel to count work that needs attention, such as open cases or overdue shipments."
image = "management-supply"
alt = "A supply board with separate totals for low stock and late shipments."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Define the count.</b> Save the conditions that put a record in the backlog. A due date in the past matters only while the work is still open."
diagram = "retail-register"
heading = "Overdue work"
fields = ["Status", "Due date", "Count it?"]
rows = [
  ["Open", "Yesterday", "Yes"],
  ["Closed", "Yesterday", "No"],
  ["Open", "Tomorrow", "No"],
]

[[extra.how.tiles]]
icon = "late-flag"
text = "<b>See the records behind a figure.</b> Put the same view in a table to show the references, due dates and teams that can take action."
diagram = "retail-register"
heading = "Unresolved cases"
fields = ["Case", "Team", "Days open"]
rows = [
  ["118", "Service", "6"],
  ["126", "Billing", "4"],
  ["130", "Sales", "2"],
]

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>Group by team.</b> Compare open work across teams. The chart counts cases, with no individual performance scores."
diagram = "retail-bars"
heading = "Open cases"
bars = [
  { name = "Service", value = 17 },
  { name = "Billing", value = 8 },
  { name = "Sales", value = 11 },
  { name = "Support", value = 5 },
]

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>Trace a total back to its source.</b> Use the map to find the sheet behind a report. If two counts disagree, compare the filters on their views."
diagram = "retail-flow"
steps = [
  { label = "Cases", note = "All teams", icon = "sheets-cube" },
  { label = "Service backlog", note = "17 open cases", icon = "boards-cube", link = "Service team · Open only" },
]

[extra.trio]
title = "What to agree on <strong>before the next review</strong>"
body = "Give each lead a figure they can explain and a list they can act on."

[[extra.trio.items]]
icon = "by-team"
title = "The team"
text = "Count cases or orders by team. Keep individual performance scores out of the review."

[[extra.trio.items]]
icon = "views-funnel"
title = "The definition"
text = "Save the filter that defines an open case or a late shipment so the same rule applies next week."

[[extra.trio.items]]
icon = "boards-cube"
title = "The follow-up"
text = "Put the filtered rows beside the count. The team can work through the cases without asking for a second report."

[extra.faq]

[[extra.faq.items]]
question = "Can two teams count the same case?"
answer = "Yes. A record can match more than one view. Compare the references before adding two totals together."

[[extra.faq.items]]
question = "Can we use our own definition of overdue?"
answer = "Yes. Set the date and status conditions in a saved view and use that view for the board panel."

[[extra.faq.items]]
question = "Will this rank employees?"
answer = "No. The management view counts work by team, never by person."

[[extra.faq.items]]
question = "Do we have to standardise every report first?"
answer = "Start with one decision you make each week. Agree which rows should count and build the first board around them."

[[extra.more]]
page = "product/boards.md"
text = "Build a report from the views your teams already use."

[[extra.more]]
page = "product/operations.md"
text = "Group the sheets, workers and reports behind one job."

[[extra.more]]
page = "product/housekeeping.md"
text = "Review unused lists and suggested moves each morning."
+++
