+++
title = "Assistant"
weight = 4
template = "feature.html"
description = "The Assistant can read a sheet, look across a team’s work or propose a new report. You choose what it sees."

[extra]
icon = "agent-cursor"
group = "tools"
summary = "Ask about a sheet or plan a new tool in plain words."

[extra.hero]
title = "Ask about <strong>the work in front of you</strong>."
body = "The Assistant can read a sheet, look across a team’s work or propose a new report. You choose what it sees."
image = "assistant-hero"
alt = "The Assistant explains which date to use for late orders and lists the Supply Chain records it can see."

[extra.problem]
art = "assistant"
title = "The answer depends on <strong>which list you mean</strong>"
body = [
  "Ask which deliveries are late and you might get two sensible answers. Buying tracks suppliers’ promises. The warehouse tracks when goods are due to arrive.",
  "Before anyone counts, you need to agree on the source and the date to use.",
]

[extra.how]
title = "How the Assistant <strong>gets its bearings</strong>"
intro = "The pages and records you bring into a conversation give the Assistant context. You can check that context before asking it to work."

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>Start with a page.</b> Open the Assistant from a team’s hub to ask about the sheets, workers and boards that belong together."
image = "demo-sourcing"
alt = "Supply Chain links Purchase Orders to a follow-up worker and the Supply & Inventory board."

[[extra.how.tiles]]
icon = "agent-cursor"
text = "<b>Check the scope.</b> Ask what’s included. The Assistant can point out linked sheets that sit outside the current conversation."
image = "assistant-answer"
alt = "The Assistant lists four sheets, a worker and a board in Supply Chain and identifies the linked sheets outside it."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Ask about the data.</b> Specify the date and the exceptions. For example, which open orders are past their promised date?"
image = "demo-orders"
alt = "Purchase Orders lists order references, quantities and costs."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Repeat the check.</b> Ask for a worker to apply the rule each morning. Review its steps and permissions."
image = "demo-followup"
alt = "Purchase Order Follow-up reads the orders and checks which suppliers need a reminder."

[[extra.how.tiles]]
icon = "boards-cube"
text = "<b>Keep the answer in view.</b> Ask for a board if you want to follow a figure as the underlying records change."
image = "demo-supply"
alt = "Supply & Inventory shows 30 products below their reorder point and four late shipments."

[extra.story]
title = "How Nordhem <strong>defines a late order</strong>"
intro = "Mira needs to know which suppliers to call. She wants orders past their promised date, even if the carrier has given a new arrival date."

[[extra.story.steps]]
text = "<b>Find the right sheet.</b> The Assistant lists Purchase Orders and Inbound Shipments. The date Mira wants belongs to the order."
image = "assistant-answer"
alt = "The Assistant lists four sheets, a worker and a board in Supply Chain and identifies the linked sheets outside it."

[[extra.story.steps]]
text = "<b>Try the rule on real rows.</b> Mira checks open orders by expected date. An order due today stays off the late list."
image = "management-orders"
alt = "The Open purchase orders view, filtered to confirmed, in production, in transit and delayed orders and sorted by expected date, with the four delayed ones first."

[[extra.story.steps]]
text = "<b>Make the check repeatable.</b> The worker skips cancelled and received orders, then ranks late ones by days overdue and order value."
image = "demo-followup"
alt = "Purchase Order Follow-up reads the orders and checks which suppliers need a reminder."

[extra.trio]
title = "When to ask for <strong>a plan</strong>"

[[extra.trio.items]]
icon = "agent-cursor"
title = "A one-off answer"
text = "Ask a question in chat when you only need a figure or an explanation."

[[extra.trio.items]]
icon = "spec-note"
title = "A change to the workspace"
text = "Ask for a plan to add a sheet, board or worker. Read what will be created and ask for changes before you select Build."

[[extra.trio.items]]
icon = "permissions-shield"
title = "A worker with access"
text = "Review which sheets it can read or change and which connected tools it can use."

[[extra.faq.items]]
question = "Does a link bring the whole company into the conversation?"
answer = "No. A sheet can link to records outside the current context. Ask what’s loaded and add the other sheet if you need it."

[[extra.faq.items]]
question = "What if the Assistant picks the wrong date?"
answer = "Name the column you mean and give an example that should be included or left out. You can check the answer against the sheet."

[[extra.faq.items]]
question = "Do I have to build something to keep asking questions?"
answer = "No. You can stay in chat, add context and refine the question without starting a build."

[[extra.more]]
page = "product/sheets.md"
text = "Link records and save a different view for each team."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/boards.md"
text = "Build a report from the views your teams already use."
+++
