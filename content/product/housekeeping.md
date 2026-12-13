+++
title = "Housekeeping"
weight = 9
template = "feature.html"
description = "Each night Logven checks how sheets, workers and boards are used. You get suggested moves and a list of items to review."

[extra]
icon = "feature-housekeeping"
group = "platform"
summary = "Review unused lists and suggested moves."

[extra.hero]
title = "Keep <strong>your data lake</strong> in order."
body = "Each night Logven checks how sheets, workers and boards are used. You get suggested moves and a list of items to review."
image = "housekeeping-hero"
alt = "The Optimization page shows how many items are in use and lists the ones to check."

[extra.problem]
art = "housekeeping"
title = "Which lists <strong>are still in use</strong>?"
body = [
  "Two sheets can have similar names and very different uses. One may feed a report while the other supplies a worker.",
  "Logven checks recent activity and connections across the workspace. It flags items for review and leaves the decision to you.",
]

[extra.how]
title = "What the <strong>nightly check</strong> looks for"
intro = "Open Optimization to review two kinds of suggestions. One helps you decide where a sheet belongs. The other points out work that may have fallen out of use."

[[extra.how.tiles]]
icon = "health-pulse"
text = "<b>Check for signs of use.</b> Logven looks for recent activity and a connection to an output, such as a board or a message."
diagram = "retail-register"
heading = "Usage review"
fields = ["Check", "Evidence"]
rows = [
  ["Recent activity", "Last run or edit"],
  ["Connections", "Linked reports"],
  ["Outside actions", "Messages sent"],
]

[[extra.how.tiles]]
icon = "checklist-clipboard"
text = "<b>Read the reason.</b> An active worker can appear on the unused list when Logven cannot trace what happens to its result."
diagram = "retail-flow"
steps = [
  { label = "Worker", note = "Runs each morning", icon = "workers-cube" },
  { label = "Check with the team", note = "No linked output found", icon = "late-flag", link = "Flagged for review" },
]

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>Trace the connections.</b> Follow links from a sheet to its reports and automations before deciding whether to keep it."
diagram = "order-links"

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>Review a suggested move.</b> Logven checks which sheets are used together and suggests an operation that better fits the work."
diagram = "order-move"

[[extra.how.tiles]]
icon = "history-log"
text = "<b>Check recent runs.</b> The run history can show that a job still produces results, even if someone acts on them outside Logven."
diagram = "order-runs"

[extra.trio]
title = "What you can do <strong>with a suggestion</strong>"

[[extra.trio.items]]
icon = "approve-check"
title = "Accept the move"
text = "Group a sheet with the operation that uses it. The team can keep working with the same records."

[[extra.trio.items]]
icon = "pause-circle"
title = "Keep a sheet in place"
text = "Lock its placement if it belongs where it is. Logven leaves it out of future move suggestions while it’s locked."

[[extra.trio.items]]
icon = "trigger-clock"
title = "Check again"
text = "The next nightly analysis takes new activity and connections into account."

[[extra.faq.items]]
question = "Can the nightly check delete an old list?"
answer = "No. The unused list explains why an item was flagged. You decide whether anyone still needs it."

[[extra.faq.items]]
question = "Does a flag mean a worker failed?"
answer = "No. A run can finish successfully even if Logven can’t trace what happens to its result. Check the run history for failures."

[[extra.faq.items]]
question = "Can I check after reorganising a team?"
answer = "A workspace owner or administrator can choose Run now on the Optimization page instead of waiting until night."

[[extra.more]]
page = "product/operations.md"
text = "Group the sheets, workers and reports behind one job."

[[extra.more]]
page = "product/map.md"
text = "Find the workers and reports that depend on a sheet."

[[extra.more]]
page = "product/data-lake.md"
text = "Connect orders, files and invoices across teams."
+++
