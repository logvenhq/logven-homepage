+++
title = "Workers"
weight = 2
template = "feature.html"
description = "Logven turns your instructions into a worker with tested code, a list of permissions and a record of each run."

[extra]
icon = "workers-cube"
group = "tools"
summary = "Turn a routine into a job that runs on a schedule."

[extra.hero]
title = "Describe a job once. <strong>Run it whenever it’s due.</strong>"
body = "Logven turns your instructions into a worker with tested code, a list of permissions and a record of each run."
image = "workers-hero"
alt = "The Store Replenishment worker in Logven: its goal, the sheets it reads, its five steps and the three sheets it’s allowed to read."

[extra.problem]
art = "workers"
title = "The hard part is <strong>remembering every exception</strong>"
body = [
  "Checking stock sounds easy until you have to do it for every store. Which products count as low? How many should you order? What if a supplier is missing?",
  "Those decisions often live in the head of the person who prepares the list.",
]

[extra.how]
title = "How a routine becomes <strong>a worker</strong>"
intro = "Describe what should come in, what should come out and the rules in between. Logven writes the instructions and the code."

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Read the spec.</b> It lists the goal, the sheets the worker needs, the steps it follows and what to do in unusual cases."
image = "workers-spec"
alt = "The Store Replenishment worker’s spec: its goal, the sheets it reads, its five steps and its rules, with the three sheets it may read."

[[extra.how.tiles]]
icon = "trigger-clock"
text = "<b>Choose when it starts.</b> Run it by hand, set a schedule or have it start when a new record arrives."
image = "workers-trigger"
alt = "Setting up a trigger for Store Replenishment: on a schedule, every day at 08:00."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Inspect the calculation.</b> Logven writes and tests the code. Each run uses the same rules until you change them."
image = "workers-code"
alt = "Store Replenishment’s code: it reads Product Range, Suppliers and Store Stock, then works out each store’s shortfall and suggested order."

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>Check a result.</b> Open a run to see what the worker returned for each store and product."
image = "workers-run"
alt = "A completed run of Store Replenishment: for each store and product, the stock on hand, the shortfall, the supplier, its lead time and a suggested order."

[[extra.how.tiles]]
icon = "revisions-stack"
text = "<b>Keep earlier versions.</b> A change makes a new revision. You can see which version is in use."
image = "workers-revisions"
alt = "Store Replenishment’s revisions: the first revision, ready and in use."

[extra.story]
title = "How Nordhem <strong>prepares Monday’s reorder emails</strong>"
intro = "Liv wants each store to receive only its own shortages. That takes a stock check, a way to group the results and an address for each store."

[[extra.story.steps]]
text = "<b>Find the missing detail.</b> Liv asks for emails every Monday at eight. The Assistant asks where to find each store’s email address."
image = "app-question"
alt = "Liv asks the Assistant to email each store its list of products below the reorder point every Monday at 8:00, and it asks for the stores’ email addresses."

[[extra.story.steps]]
text = "<b>Review the plan.</b> It proposes an email field in the store directory and a scheduled worker. Liv can change the plan before she selects Build."
image = "app-plan"
alt = "The Assistant’s plan for weekly reorder emails: add an email field to the Store Directory, then a worker that sends each store its list."

[[extra.story.steps]]
text = "<b>Check the rule.</b> The code compares each stock count with its reorder point and keeps positive shortfalls, largest first."
image = "app-code"
alt = "The Store Replenishment worker’s code: a short run function that reads Stock Levels and returns each store’s shortfall."

[extra.trio]
title = "What <strong>needs your approval</strong>"
body = "Giving a worker access to a sheet and letting it send a message are separate decisions."

[[extra.trio.items]]
icon = "wait-hand"
title = "Outside actions"
text = "An email can wait in the Gateway for someone to check the recipients and contents before it goes out."

[[extra.trio.items]]
icon = "pause-circle"
title = "Changes to a sheet"
text = "If a column change affects a worker, Logven requests a review. Fresh checks help you catch a broken rule."

[[extra.trio.items]]
icon = "approve-check"
title = "Permissions"
text = "Check each sheet and tool on the list. A worker that only reads stock can prepare a list without changing the counts."

[extra.faq]

[[extra.faq.items]]
question = "Do I need to write code?"
answer = "No. Describe the job and check the written steps. The code is there if someone wants to verify the calculation."

[[extra.faq.items]]
question = "Can a worker use a tool we already have?"
answer = "Yes. For example, it can read a payout register in Google Sheets, compare it with refunds in Logven and prepare a Slack message."

[[extra.faq.items]]
question = "Will it ask every time it sends something?"
answer = "By default, an outside action waits for approval. You can allow a particular action to go through automatically."

[[extra.faq.items]]
question = "How can we tell if the rules are right?"
answer = "Try a case you already know, including an exception. Compare the saved result with your own calculation before setting a schedule."

[[extra.more]]
page = "product/assistant.md"
text = "Ask about a sheet or review a plan for a new tool."

[[extra.more]]
page = "product/runs.md"
text = "Trace a result back to the steps and figures behind it."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."
+++
