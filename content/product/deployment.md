+++
title = "Deployment"
weight = 11
template = "feature.html"
description = "Use your own servers or our European cloud. Your records and the private models that read them run together."

[extra]
icon = "feature-deployment"
group = "platform"
summary = "Run Logven on your servers or in our European cloud."

[extra.hero]
title = "Run Logven <strong>where your data lives</strong>."
body = "Use your own servers or our European cloud. Your records and the private models that read them run together."
image = "deployment-hero"
alt = "Nordhem’s Retail Performance board in Logven: net sales over ten weeks, average basket, revenue by store and weekly revenue."

[extra.problem]
art = "deployment"
title = "Where does <strong>the data go</strong>?"
body = [
  "A stock report can start in a store spreadsheet, pass through a calculation and end up in a buyer’s inbox.",
  "When you decide where to run Logven, it helps to separate what stays in the workspace from what a worker sends to another tool.",
]

[extra.how]
title = "What runs <strong>in the location you choose</strong>"
intro = "Take a store’s weekly stock check. The records, the worker and its results live together in your Logven setup."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>The source records.</b> Bring in stock counts and reorder points from an approved file or connection."
image = "deployment-stock"
alt = "The Store Stock sheet in Logven: stock on hand, reorder point, whether it needs reordering, weeks of cover, store and product for each line."

[[extra.how.tiles]]
icon = "operation-container"
text = "<b>The workspace.</b> The hub shows which sheets supply the stock check and the board. Use it to see what the pilot depends on."
image = "deployment-hub"
alt = "The Retail Operations hub: 1 board, 4 sheets, 1 worker, 3 runs and a 100% success rate, above a model of how Store Stock and Weekly Store Sales feed Store Replenishment and the Retail Performance board."

[[extra.how.tiles]]
icon = "views-funnel"
text = "<b>The working list.</b> Buyers open a filtered view in Logven instead of emailing the whole sheet."
image = "deployment-reorder"
alt = "The Store stock below reorder point view: each store’s products that need reordering, with stock on hand and reorder point."

[[extra.how.tiles]]
icon = "runs-ticket"
text = "<b>The calculation.</b> The worker saves suggested orders in Logven. Sending them is a separate action."
image = "deployment-run"
alt = "The output of a Store Replenishment run: for each product, the store, stock on hand, supplier, shortfall, reorder point, lead time and suggested order."

[[extra.how.tiles]]
icon = "weeks-calendar"
text = "<b>The history.</b> The board compares weeks of sales in the same workspace without a new export."
image = "deployment-sales"
alt = "The Weekly Store Sales sheet: revenue, units sold, transactions, returns, footfall and conversion for each store and week."

[extra.trio]
title = "How to choose <strong>a pilot setup</strong>"
body = "If you want us to host Logven, a team can start this week. For your own servers, we’ll check the environment with you first."

[[extra.trio.items]]
icon = "pilot-target"
title = "Choose a job"
text = "Pick a result you can verify, such as a reorder list your buyers already prepare by hand."

[[extra.trio.items]]
icon = "data-tray"
title = "List the connections"
text = "Identify the source files, who can grant access and whether anything needs to go back to an outside tool."

[[extra.trio.items]]
icon = "server-rack"
title = "Agree who runs it"
text = "For your own servers, name the people who will look after access, updates and backups."

[extra.faq]

[[extra.faq.items]]
question = "Where does the hosted version run?"
answer = "In Europe, with European data residency. Logven runs its small private models alongside your records."

[[extra.faq.items]]
question = "What do we need to host it ourselves?"
answer = "You’ll need servers in your environment and someone to manage them. We’ll review the job, data sources and setup with you before the pilot."

[[extra.faq.items]]
question = "Does using a connected tool change where data goes?"
answer = "It can. Reading a sheet brings data into Logven. Sending a message passes its contents to that service. Check the worker’s permissions for both."

[[extra.faq.items]]
question = "Do we have to move every team at once?"
answer = "No. A pilot can start with one file or connection. Add sources as the team needs them."

[[extra.more]]
page = "product/privacy.md"
text = "Choose what a worker can read, change or send."

[[extra.more]]
page = "product/data-lake.md"
text = "Connect orders, files and invoices across teams."

[[extra.more]]
page = "product/management.md"
text = "Follow a team’s backlog down to the cases that need help."
+++
