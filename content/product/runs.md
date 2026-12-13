+++
title = "Runs"
weight = 5
template = "feature.html"
description = "Every time a worker starts, Logven keeps a run. Open it to see the inputs, the steps and the result."

[extra]
icon = "runs-ticket"
group = "tools"
summary = "Trace a result back to the steps that produced it."

[extra.hero]
title = "Trace a result back to <strong>the run that produced it</strong>."
body = "Every time a worker starts, Logven keeps a run. Open it to see the inputs, the steps and the result."
image = "runs-hero"
alt = "Three completed Store Replenishment runs with their status and duration."

[extra.problem]
art = "runs"
title = "The sheet changed <strong>after the calculation</strong>"
body = [
  "A store asks why an earlier list suggested 108 chairs. Since then a delivery has arrived and the stock count has changed.",
  "Running the check again answers today’s question. You need to see what the worker returned at the time.",
]

[extra.how]
title = "How to <strong>check a past result</strong>"
intro = "Start with the worker and the time it ran. The run tells you what happened on that occasion. The worker explains the rule."

[[extra.how.tiles]]
icon = "history-log"
text = "<b>Find the job.</b> The history shows when each run started, how long it took and whether it finished."
image = "demo-history"
alt = "Three completed runs of Store Replenishment with their duration and status."

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Read the output.</b> A single run can return a whole list. Find the store and product behind the question."
image = "workers-run"
alt = "A completed run of Store Replenishment: for each store and product, the stock on hand, the shortfall, the supplier, its lead time and a suggested order."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Check the figures together.</b> This result includes stock on hand, the reorder point, the shortfall and a suggested quantity."
image = "operations-run"
alt = "The output of Store Replenishment’s 12 December run: LYCKA stackable chairs for Göteborg Bäckebol from Baltic Form AS, 42 days’ lead time, 108 to order."

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Look up the rule.</b> The worker’s spec explains which sheets supply those figures and how it calculates the order."
image = "workers-spec"
alt = "The Store Replenishment worker’s spec: its goal, the sheets it reads, its five steps and its rules, with the three sheets it may read."

[[extra.how.tiles]]
icon = "revisions-stack"
text = "<b>Check for a later change.</b> The revisions tab shows the worker’s versions and which one is in use now."
image = "workers-revisions"
alt = "Store Replenishment’s revisions: the first revision, ready and in use."

[extra.story]
title = "Why a shortage of 54 leads to <strong>an order for 108</strong>"
intro = "At Nordhem’s Göteborg store, the reorder point tells Liv when to buy. The target tells her how much to buy."

[[extra.story.steps]]
text = "<b>Read the saved figures.</b> The store had no LYCKA chairs left. Its reorder point was 54, so the shortfall was 54."
image = "demo-comparison"
alt = "The replenishment result lists a store, product, shortfall and suggested order."

[[extra.story.steps]]
text = "<b>Check the target.</b> The worker aims for twice the reorder point. It subtracts any chairs the store already has."
image = "workers-code"
alt = "Store Replenishment’s code: it reads Product Range, Suppliers and Store Stock, then works out each store’s shortfall and suggested order."

[[extra.story.steps]]
text = "<b>Explain the suggestion.</b> Twice 54 is 108. With none on hand, the run suggests all 108 and shows the supplier’s 42-day lead time."
image = "operations-run"
alt = "The output of Store Replenishment’s 12 December run: LYCKA stackable chairs for Göteborg Bäckebol from Baltic Form AS, 42 days’ lead time, 108 to order."

[extra.trio]
title = "What’s inside <strong>a run</strong>"

[[extra.trio.items]]
icon = "data-tray"
title = "Inputs"
text = "See the values supplied when the job started, such as a date to use for an overdue check."

[[extra.trio.items]]
icon = "checklist-clipboard"
title = "Steps"
text = "Follow the calls the worker made to sheets, connected tools and models. Check where it needed approval."

[[extra.trio.items]]
icon = "runs-ticket"
title = "Result"
text = "Read the output of a completed job or see whether the run failed, was rejected or is waiting for someone."

[[extra.faq.items]]
question = "Does opening an old run send anything again?"
answer = "No. Opening the record lets you inspect the earlier job without starting another one."

[[extra.faq.items]]
question = "What does “Needs approval” mean?"
answer = "A proposed action is waiting in the Gateway. Someone can review it and decide whether to let it proceed."

[[extra.faq.items]]
question = "Can two runs of the same worker give different answers?"
answer = "Yes. The same rule can read different stock counts on different days. Compare the results before changing the rule."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/privacy.md"
text = "Choose what a worker can read, change or send."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."
+++
