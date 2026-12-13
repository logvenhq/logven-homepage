+++
title = "Management"
weight = 6
template = "feature.html"
description = "Nordhem has twelve open returns and four late deliveries. Logven shows which cases need a call and which ones a store can resolve."

[extra]
icon = "team-management"
summary = "Compare service queues and see which store can help with a backlog."

[extra.hero]
title = "Where would <strong>an extra shift</strong> help most?"
body = "Nordhem has twelve open returns and four late deliveries. Logven shows which cases need a call and which ones a store can resolve."

[extra.problem]
art = "teams-management"
title = "Three queues can include <strong>the same customer</strong>"
body = [
  "Service reports twelve open returns, four late deliveries and five urgent contacts. Do you need cover for 21 customers?",
  "One customer may have called about a late delivery and opened a return. Adding up the queues can count that customer three times.",
]

[extra.how]
title = "Find the team <strong>that can clear the backlog</strong>"
intro = "Liv opens the Team Capacity board. It brings service queues and staffing figures together, so she can decide where to add cover."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Compare the queues.</b> The board counts work by team. One customer can appear in several lists, so Liv checks the cases before adding cover."
diagram = "nord-queues"
queues = [
  { label = "Open returns", count = 12 },
  { label = "Late deliveries", count = 4 },
  { label = "Urgent contacts", count = 5 }
]

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Find the pressure point.</b> Grouping late deliveries by store shows that Malmö accounts for half of them."
diagram = "nord-split"
caption = "Late home deliveries"
total = "4 orders"
segments = [["Malmö", "2"], ["Copenhagen", "1"], ["Stockholm", "1"]]

[[extra.how.tiles]]
icon = "delivery-box"
text = "<b>Check the dates.</b> Two Malmö orders missed different delivery dates. Liv asks the store to check each booking with its carrier."
diagram = "retail-register"
heading = "Malmö Svågertorp"
fields = ["Delivery", "Promised"]
rows = [["DL-2026-6216", "7 Dec"], ["DL-2026-6207", "10 Dec"]]

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Check for overlap.</b> An urgent enquiry about a bookcase might relate to a late delivery. Liv checks the customer numbers before combining the calls."
diagram = "retail-flow"
steps = [
  {icon = "team-customer-service", label = "Urgent enquiry 8821", note = "VIDE bookcase · CUS-0021"},
  {icon = "delivery-box", label = "Delivery 6216", note = "Malmö · CUS-0016", link = "Different customers"}
]

[[extra.how.tiles]]
icon = "by-team"
text = "<b>Split the work.</b> Malmö checks the two bookings. Service uses the extra shift to call customers once the store has new dates."
diagram = "retail-steps"
steps = [
  {label = "Malmö store", note = "Confirm delivery slots"},
  {label = "Customer service", note = "Call customers back"},
  {label = "Team lead", note = "Review unresolved cases"}
]

[extra.week]
title = "A week <strong>planning service cover</strong>"
intro = "Liv wants to use Friday’s extra shift for calls that can settle a case in one conversation."

[[extra.week.days]]
day = "Monday"
text = "<b>Review the backlog.</b> Liv checks the returns list for cases waiting on a payment from finance."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Check for delays.</b> Delivery 6216 was due in Malmö on Monday. Liv asks the store to check with DSV."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Compare the lists.</b> Liv checks which customers already have a call booked and which still need a reply."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the next booking.</b> A second Malmö delivery is due today. The store asks the carrier to confirm its slot."

[[extra.week.days]]
day = "Friday"
text = "<b>Use the extra shift.</b> Both Malmö orders are now late. The store gets new dates and service calls the two customers."

[extra.trio]
title = "What makes <strong>a useful management report</strong>"

[[extra.trio.items]]
icon = "late-flag"
title = "An exception you can name"
text = "A queue of deliveries past their promised date tells you more about service pressure than a total of all deliveries."

[[extra.trio.items]]
icon = "by-team"
title = "A team that can act"
text = "Group the records by team or location so the right lead can investigate. Logven counts work by team, never by person."

[[extra.trio.items]]
icon = "weeks-calendar"
title = "A consistent comparison"
text = "Use the same saved filters each week. A change in the definition of “late” can move a total even if no delivery moved."

[[extra.faq.items]]
question = "Can we tell how many customers are waiting?"
answer = "Use a shared customer reference and group cases by customer. Counting rows alone tells you how many cases are open."

[[extra.faq.items]]
question = "Can we follow a figure back to individual cases?"
answer = "Yes. The saved view behind a panel identifies the records it counts. Put the list on the board when leads need it often."

[[extra.faq.items]]
question = "How is this different from tracking staff activity?"
answer = "The measures come from the work itself, such as open cases, deliveries and invoices. You see the team’s workload without ranking employees."
+++
