+++
title = "Management"
weight = 10
template = "feature.html"
description = "See delays by team, then open the orders, deliveries or returns behind each count. Nobody has to compile a weekly update."

[extra]
icon = "feature-management"
group = "platform"
summary = "See which orders and cases make up a backlog."

[extra.hero]
title = "See where <strong>work is waiting</strong> across the company."
body = "See delays by team, then open the orders, deliveries or returns behind each count. Nobody has to compile a weekly update."
image = "management-hero"
alt = "Nordhem’s Customer Experience board in Logven: 12 open returns, 4 delayed deliveries, 5 urgent contacts and a chart of returns by reason."

[extra.problem]
art = "management"
title = "By the time you hear about a delay, <strong>a week has passed</strong>"
body = [
  "At Monday’s meeting, buying reports four late shipments. Service reports four late deliveries.",
  "Are they talking about the same four? A total on a slide leaves out the records you need to decide who can help.",
]

[extra.how]
title = "Go from <strong>a count to a decision</strong>"
intro = "Each board panel uses a saved view. Its filters tell you what the number counts, and its rows tell you what needs attention."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Read the headline.</b> The supply board shows 30 products below their reorder point and four late inbound shipments."
image = "management-supply"
alt = "Nordhem’s Supply & Inventory board: 30 distribution centre products below their reorder point, 4 late inbound shipments and a chart of stock by distribution centre."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Check what counts.</b> Open orders include confirmed orders, goods in production, goods in transit and delays. Only some are late."
image = "management-orders"
alt = "The Open purchase orders view, filtered to confirmed, in production, in transit and delayed orders and sorted by expected date, with the four delayed ones first."

[[extra.how.tiles]]
icon = "late-flag"
text = "<b>See the customer impact.</b> The service list identifies the customer, the store and the delivery date each store promised."
image = "management-deliveries"
alt = "The Delayed home deliveries view: four deliveries marked delayed, with customer, store and promised date."

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>See the supply problem.</b> The warehouse list names the supplier, destination and days late for each incoming shipment."
image = "management-shipments"
alt = "The Late inbound shipments view: four delayed shipments with their supplier, destination, expected date and days late."

[[extra.how.tiles]]
icon = "health-pulse"
text = "<b>Check the routine.</b> The hub shows three runs and a 100% success rate. All three checks finished."
image = "management-hub"
alt = "The Supply Chain hub: 1 board, 4 sheets, 1 worker, 3 runs and a 100% success rate, above a model of how its sheets connect."

[extra.lake]
title = "Which figures <strong>come from the same records</strong>?"
body = "Nordhem’s service hub shows how Customer Returns feeds the priority list, the refund check and the board. If a count looks wrong, the team knows which sheet to check first."
image = "management-model"
alt = "The Customer Experience hub: 4 sheets, 2 workers and 1 board, with Customer Returns feeding Returns Triage, Refund Reconciliation and the Customer Experience board."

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
question = "How can two teams both report four delays?"
answer = "Buying counts inbound shipments to warehouses. Service counts deliveries to customers. Compare references before assuming one caused the other."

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
