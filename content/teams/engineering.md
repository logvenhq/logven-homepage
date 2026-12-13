+++
title = "Engineering"
weight = 5
template = "feature.html"
description = "Logven turns a team’s instructions into code and tests. Compare the written rule with the calculation and a real result."

[extra]
icon = "team-engineering"
summary = "Test a worker’s rules against results you can verify."

[extra.hero]
title = "Check the code <strong>behind a routine</strong>."
body = "Logven turns a team’s instructions into code and tests. Compare the written rule with the calculation and a real result."
image = "teams-engineering-hero"
alt = "The code for Store Replenishment reads product, supplier and stock records and works out a suggested order."

[extra.problem]
art = "teams-engineering"
title = "The rule changed <strong>between two versions</strong>"
body = [
  "A store asks for enough stock to cover two weeks. Later someone says to order twice the minimum. Those instructions can produce different quantities.",
  "When a store questions an order, you need to know which rule the worker used.",
]

[extra.how]
title = "How to review <strong>a generated worker</strong>"
intro = "Start with a case the team can calculate by hand. Check the written rule, the code that implements it and the result they get."

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Read the spec together.</b> Confirm the inputs, the steps and what should happen when a record is missing."
image = "workers-spec"
alt = "The Store Replenishment worker’s spec: its goal, the sheets it reads, its five steps and its rules, with the three sheets it may read."

[[extra.how.tiles]]
icon = "tool-case"
text = "<b>Inspect the code.</b> The JavaScript shows which sheets the worker reads, how it matches products and how it calculates each order."
image = "workers-code"
alt = "Store Replenishment’s code: it reads Product Range, Suppliers and Store Stock, then works out each store’s shortfall and suggested order."

[[extra.how.tiles]]
icon = "revisions-stack"
text = "<b>Track revisions.</b> A rule change creates a new revision. The history shows which version is in use."
image = "workers-revisions"
alt = "Store Replenishment’s revisions: the first revision, ready and in use."

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Verify a result.</b> Compare the stock count and suggested order in a run with your own calculation."
image = "workers-run"
alt = "A completed run of Store Replenishment: for each store and product, the stock on hand, the shortfall, the supplier, its lead time and a suggested order."

[[extra.how.tiles]]
icon = "trigger-clock"
text = "<b>Choose the trigger.</b> Set a schedule or start the job when a record arrives. Check the timing against the source updates."
image = "workers-trigger"
alt = "Setting up a trigger for Store Replenishment: on a schedule, every day at 08:00."

[extra.week]
title = "A week <strong>testing Nordhem’s reorder rule</strong>"
intro = "Ivo wants to know whether the worker subtracts stock already on the shelf. An empty store alone won’t tell him."

[[extra.week.days]]
day = "Monday"
text = "<b>Set the rule.</b> Order enough to reach twice the reorder point after counting stock."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Try zero stock.</b> Göteborg has no chairs. Its reorder point is 54, so it needs 108."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Try two in stock.</b> Aarhus has two baskets. The same target gives an order of 106."

[[extra.week.days]]
day = "Thursday"
text = "<b>Check the run.</b> It shows 52 short and 106 to order. Both baskets count towards the target."

[[extra.week.days]]
day = "Friday"
text = "<b>Set the timing.</b> Ivo schedules the check after the stores update their counts."

[extra.trio]
title = "What to check <strong>after a change</strong>"

[[extra.trio.items]]
icon = "pause-circle"
title = "Sheet changes"
text = "When a change requests a review, run fresh checks against the updated sheet before clearing the review."

[[extra.trio.items]]
icon = "permissions-shield"
title = "Permissions"
text = "Compare the actions in the spec with the permission list. A calculation that only reads stock needs no right to change it."

[[extra.trio.items]]
icon = "history-log"
title = "Past results"
text = "Keep a known example from an earlier run. Use the same input values to check how a revised rule behaves."

[[extra.faq.items]]
question = "Can we inspect what Logven generates?"
answer = "Yes. The Code tab shows the JavaScript, and the spec describes the same job in terms the team can review."

[[extra.faq.items]]
question = "What happens if the worker calls another tool?"
answer = "The worker needs permission for that action. Calls that need approval wait in the Gateway, and the run records the request."

[[extra.faq.items]]
question = "How do we distinguish a changed rule from changed data?"
answer = "Check the worker’s revisions and compare the figures saved in the runs. A new stock count can change the result even when the code is identical."

[[extra.more]]
page = "teams/operations.md"
text = "Turn store counts into suggested orders for buyers."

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
