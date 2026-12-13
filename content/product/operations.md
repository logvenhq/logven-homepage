+++
title = "Operations"
weight = 6
template = "feature.html"
description = "An operation groups the sheets, workers and boards behind a job. Open its hub to see how they fit together."

[extra]
icon = "operation-container"
group = "tools"
summary = "Group the sheets, workers and boards behind a job."

[extra.hero]
title = "Give each part of the business <strong>a home in Logven</strong>."
body = "An operation groups the sheets, workers and boards behind a job. Open its hub to see how they fit together."
image = "operations-hero"
alt = "An operation’s hub lists its sheets, boards, workers and runs, with a map of how they connect."

[extra.problem]
art = "operations"
title = "Keep related work <strong>together</strong>"
body = [
  "A shared folder may hold the latest report without telling you which list supplies the figures or which job updates them.",
  "An operation groups the records, reports and routines for one part of your business. Open its hub to see the connections.",
]

[extra.how]
title = "What belongs <strong>in an operation</strong>"
intro = "An operation can cover a whole department or a job shared by several teams. Its hub shows the tools involved, how they connect and what ran recently."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Browse the sheets.</b> See what each sheet contains, how many records it holds and which other sheets it links to."
diagram = "retail-register"
heading = "Purchasing"
fields = ["Sheet", "Records", "Linked to"]
rows = [
  ["Suppliers", "16", "Orders"],
  ["Orders", "54", "Suppliers, invoices"],
  ["Invoices", "38", "Orders"],
]

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Follow the map.</b> See which records a worker reads and which reports depend on them. Links can cross from one operation to another."
diagram = "retail-flow"
steps = [
  { label = "Orders", note = "Purchasing operation", icon = "sheets-cube" },
  { label = "Open commitments", note = "Finance operation", icon = "boards-cube", link = "Report uses order totals" },
]

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Check a worker.</b> Open its description and recent runs to see what the job does and whether the latest check finished."
diagram = "retail-steps"
steps = [
  { label = "Worker", note = "Check pending approvals" },
  { label = "Latest run", note = "Completed at 08:15" },
  { label = "Result", note = "6 requests awaiting review" },
]

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>Open a saved view.</b> A view keeps its filters and sorting. Different teams can use the same sheet for different parts of a job."
diagram = "retail-register"
heading = "Shared order sheet"
fields = ["Saved view", "Filter"]
rows = [
  ["Awaiting review", "Pending"],
  ["Ready to send", "Approved"],
  ["Order history", "Completed"],
]

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Read the board.</b> Bring the figures that matter for this operation together, even when they come from different sheets."
diagram = "retail-ticket"
heading = "Purchasing overview"
note = "Current month"
rows = [["Orders", "54"], ["Invoices", "38"], ["Awaiting review", "6 requests"]]

[extra.trio]
title = "How operations <strong>change over time</strong>"
body = "A sheet has one home. Other teams can still use its records in their own work."

[[extra.trio.items]]
icon = "operation-container"
title = "Start small"
text = "Put the sheets for one recurring job together. A single team can look after several operations."

[[extra.trio.items]]
icon = "feature-housekeeping"
title = "Review suggestions"
text = "Logven checks which sheets are used together and suggests a move when another operation looks like a better fit."

[[extra.trio.items]]
icon = "move-tray"
title = "Keep the records"
text = "If you delete an operation, its sheets move to Default with their records intact."

[extra.faq]

[[extra.faq.items]]
question = "Is an operation the same as a department?"
answer = "It can be smaller or broader. Buying and finance can share a purchasing operation while finance keeps a separate one for payroll."

[[extra.faq.items]]
question = "Do we need a second supplier list for finance?"
answer = "No. A worker or board can use a sheet that belongs to another operation."

[[extra.faq.items]]
question = "What is Default for?"
answer = "It gives sheets a home before you decide where they belong. It also receives sheets from a deleted operation."

[[extra.faq.items]]
question = "How is the hub different from a board?"
answer = "The hub shows how the work is organised and which jobs ran. A board shows the business figures you choose, such as overdue bills."

[[extra.more]]
page = "product/map.md"
text = "Find the workers and reports that depend on a sheet."

[[extra.more]]
page = "product/housekeeping.md"
text = "Review unused lists and suggested moves each morning."

[[extra.more]]
page = "product/management.md"
text = "Follow a team’s backlog down to the cases that need help."
+++
