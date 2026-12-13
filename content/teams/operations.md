+++
title = "Operations"
description = "Each store updates its stock. Logven finds products running low and works out a suggested quantity for buyers to check."
weight = 1
template = "feature.html"

[extra]
icon = "team-operations"
summary = "Turn store counts into suggested orders for buyers."

[extra.hero]
title = "Turn store counts into <strong>a reorder list</strong>."
body = "Each store updates its stock. Logven finds products running low and works out a suggested quantity for buyers to check."
image = "teams-operations-hero"
alt = "The Retail Operations hub at Nordhem: four sheets, one worker and one board, linked in its model, with three completed runs."

[extra.problem]
art = "teams-operations"
title = "Eight stores send <strong>eight different lists</strong>"
body = [
  "By the time you combine the counts, a store has sent a correction and two stores still haven’t replied.",
  "Even a complete list leaves you with the calculation. How much should each store order?",
]

[extra.how]
title = "How <strong>a count becomes a suggestion</strong>"
intro = "A saved view shows which products need attention. A worker applies your ordering rule to each one."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>A row for each store and product.</b> The same product can have a different stock count and reorder point in each store."
image = "teams-operations-stock"
alt = "Store Stock at Nordhem: each row has a stock reference, a SKU, the units on hand, the reorder point, whether it needs a reorder and the weeks of cover."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Show only shortages.</b> The buyer’s view keeps rows marked for reorder and shows the store and product beside each count."
image = "teams-operations-view"
alt = "The saved view Store stock below reorder point: rows where needs_reorder is Yes, with the store, the product, the units on hand and the reorder point."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Apply the buying rule.</b> The worker reads stock, product and supplier records to calculate each order."
image = "teams-operations-worker"
alt = "The Store Replenishment worker: its goal, the three sheets it reads, its five steps and its read-only permissions."

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Review the quantity.</b> Each result gives the shortfall, suggested order, supplier and lead time for one store."
image = "teams-operations-run"
alt = "A completed run of Store Replenishment on 12 December: LYCKA stackable chairs at Göteborg Bäckebol, none on hand, with a suggested order of 108."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Check sales too.</b> The board compares store revenue and weekly sales so leads can put a shortage in context."
image = "teams-operations-board"
alt = "The Retail Performance board: net sales over ten weeks, the average basket and revenue by store."

[extra.week]
title = "A week <strong>restocking Nordhem’s stores</strong>"
intro = "Liv runs eight stores. She wants buyers to see why a product made the list and how the worker arrived at the quantity."

[[extra.week.days]]
day = "Monday"
text = "<b>Update the counts.</b> Stores enter stock once. Liv opens the shared low-stock view."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Find the gap.</b> Göteborg has no LYCKA chairs left. The reorder point is 54."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Check the target.</b> The store aims for twice the reorder point. It needs 108 chairs."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the timing.</b> With a 42-day lead time, Liv asks what’s already on the way."

[[extra.week.days]]
day = "Friday"
text = "<b>Review the list.</b> After deliveries, Liv checks which products still need an order."

[extra.trio]
title = "What <strong>the buyer needs to know</strong>"
body = "The worker prepares a proposal. These details help the buyer decide whether to place the order."

[[extra.trio.items]]
icon = "delivery-box"
title = "Delivery lead time"
text = "The result includes the supplier’s lead time. A shortage with a long wait may need attention first."

[[extra.trio.items]]
icon = "checklist-clipboard"
title = "Stock already counted"
text = "Check the count used in the run against the latest delivery before placing a large order."

[[extra.trio.items]]
icon = "price-tag"
title = "Order value"
text = "Link a unit cost to the product if you want the worker to calculate the value of each proposed order too."

[extra.faq]

[[extra.faq.items]]
question = "Can stores keep their existing count sheets?"
answer = "Yes. A worker can read a connected Google sheet on a schedule. Stores can also enter counts directly in Logven."

[[extra.faq.items]]
question = "Can a store lead open just their location?"
answer = "Save a view filtered to that store. The buyer can keep a separate view covering all locations. A filter leaves access rights unchanged."

[[extra.faq.items]]
question = "Can we use a different target?"
answer = "Yes. Specify how your team calculates the target and test the rule against an order you already know."

[[extra.faq.items]]
question = "Does this place an order with the supplier?"
answer = "No. This worker reads the sheets and returns suggested quantities. Sending an order would require a separate action and permission."

[[extra.more]]
page = "teams/supply-chain.md"
text = "Rank late orders and track shipments to each warehouse."

[[extra.more]]
page = "teams/customer-service.md"
text = "Prioritise open returns and check refunds against payouts."

[[extra.more]]
page = "teams/finance.md"
text = "Check overdue bills against orders and separate out VAT."

[[extra.more]]
page = "teams/management.md"
text = "Find out which team needs help and which cases are waiting."
+++
