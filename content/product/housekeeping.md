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
alt = "Nordhem’s nightly review shows how many items are in use and lists the ones to check."

[extra.problem]
art = "housekeeping"
title = "Which supplier list <strong>can you retire</strong>?"
body = [
  "Two lists have almost the same name. One feeds a report. A buyer opens the other before calling suppliers.",
  "The date of the last edit won’t tell you which one still matters.",
]

[extra.how]
title = "What the <strong>nightly check</strong> looks for"
intro = "Logven asks two separate questions. Is a sheet grouped with the work that uses it? Can Logven still see a use for it?"

[[extra.how.tiles]]
icon = "health-pulse"
text = "<b>Check placement.</b> The summary shows how many sheets have a suggested move and how much of the workspace appears to be in use."
image = "demo-analysis"
alt = "Logven counts 21 items in use out of 30 and nine marked unused."

[[extra.how.tiles]]
icon = "checklist-clipboard"
text = "<b>Read the flag.</b> An item may have no recent activity, no link to an output, or both. Each reason calls for a different check."
image = "demo-unused"
alt = "The nightly review lists items with no path to an output, including Suppliers and Stores."

[[extra.how.tiles]]
icon = "feature-map"
text = "<b>Trace the connections.</b> The map shows which sheets supply a board or a worker that sends a result outside Logven."
image = "demo-connections"
alt = "Lines on the workspace map connect each sheet to the work that uses it."

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>Review a move.</b> Compare the suggested home for a sheet with the work in that operation before accepting it."
image = "demo-sourcing"
alt = "Supply Chain links Purchase Orders to a follow-up worker and the Supply & Inventory board."

[[extra.how.tiles]]
icon = "history-log"
text = "<b>Check recent runs.</b> A worker can run regularly even when the next step happens outside Logven."
image = "demo-activity"
alt = "Supply Chain shows how often its sheets and Purchase Order Follow-up were used."

[extra.story]
title = "Why Nordhem <strong>keeps a worker on the unused list</strong>"
intro = "Purchase Order Follow-up appears on the list even though the buying team uses it. Mira checks the reason before deciding what to keep."

[[extra.story.steps]]
text = "<b>Read the reason.</b> Logven can’t trace the worker to an output such as a board or a message sent to another tool."
image = "demo-unused"
alt = "The nightly review lists items with no path to an output, including Suppliers and Stores."

[[extra.story.steps]]
text = "<b>Look for activity.</b> The Supply Chain hub shows three completed runs. The job still produces results for the buyers."
image = "demo-activity"
alt = "Supply Chain shows how often its sheets and Purchase Order Follow-up were used."

[[extra.story.steps]]
text = "<b>Find the missing step.</b> The worker ranks late orders. Buyers phone suppliers, so the last step happens outside Logven."
image = "demo-handoff"
alt = "Purchase Order Follow-up lists four late orders with their suppliers, delay in days, value and destination."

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
