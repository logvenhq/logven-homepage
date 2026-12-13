+++
title = "Operations"
description = "Göteborg has sold its last LYCKA chair. Nordhem uses Logven to work out how many to send and check what’s already on the way."
weight = 1
template = "feature.html"

[extra]
icon = "team-operations"
summary = "Work out how many chairs a store needs and check what’s on the way."

[extra.hero]
title = "How many chairs <strong>should we order?</strong>"
body = "Göteborg has sold its last LYCKA chair. Nordhem uses Logven to work out how many to send and check what’s already on the way."

[extra.problem]
art = "teams-operations"
title = "Eight stores send <strong>eight different lists</strong>"
body = [
  "By the time you combine the counts, a store has sent a correction and two stores still haven’t replied.",
  "Even a complete list leaves you with the calculation. How much should each store order?",
]

[extra.how]
title = "From a shelf count to <strong>a buying decision</strong>"
intro = "Each store updates its own stock in Logven. A worker checks all eight stores against their reorder points and prepares a list for the buyer."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Compare the same chair across stores.</b> Using the product code keeps LYCKA chairs separate from the children’s tables sold under the same name."
diagram = "retail-register"
heading = "LYCKA range"
fields = ["Product code", "Item"]
rows = [["NH-1019", "Children’s table"], ["NH-1020", "Stackable chair"]]

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Find the shortages.</b> A saved view shows only stock below the reorder point. Bergen still has 25 chairs, but it’s 29 short of its minimum."
diagram = "retail-register"
heading = "Below the reorder point"
fields = ["Store", "Count", "Minimum", "Gap"]
rows = [["Göteborg", "0", "54", "54"], ["Bergen", "25", "54", "29"]]

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Set a target.</b> Nordhem tops up to twice the reorder point. At Göteborg, that means ordering enough to reach 108 chairs."
diagram = "stock"

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Check incoming stock.</b> A new order takes 42 days. The buyer finds a shipment of 260 chairs already on its way from Baltic Form."
diagram = "retail-flow"
steps = [
  {icon = "delivery-box", label = "Baltic Form AS", note = "Order 04120 · 260 chairs"},
  {icon = "weeks-calendar", label = "13 December", note = "Expected arrival", link = "In transit"}
]

[[extra.how.tiles]]
icon = "move-tray"
text = "<b>Reserve a share.</b> If the warehouse can spare 108 of those chairs for Göteborg, the buyer can skip a new order."
diagram = "nord-split"
caption = "Proposed allocation"
total = "260 chairs"
segments = [["Göteborg", "108"], ["Other stores", "152"]]

[extra.week]
title = "A week <strong>restocking Göteborg</strong>"
intro = "Henrik runs Nordhem’s stores. A truckload of chairs is due at the warehouse on Sunday, and he needs to decide where to send them."

[[extra.week.days]]
day = "Monday"
text = "<b>Check the floor.</b> The last chair has sold. The store confirms there are none in the stockroom."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Run the stock check.</b> The worker suggests 108 chairs for Göteborg. Henrik opens the figures behind it."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Check the order book.</b> Baltic Form has already shipped 260 chairs. Henrik asks whether any are reserved."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the batch.</b> Engineering has flagged a fitting problem with batch B24. Henrik asks receiving to check the labels."

[[extra.week.days]]
day = "Friday"
text = "<b>Send the allocation.</b> Henrik asks the warehouse to set aside 108 chairs from a cleared batch when the truck arrives."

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
+++
