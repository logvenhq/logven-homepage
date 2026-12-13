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
image = "boards-hero"
alt = "An example of a sales board available with either hosting option."

[extra.problem]
art = "deployment"
title = "What stays <strong>inside your environment</strong>?"
body = [
  "Hosting determines where Logven stores your records and runs its private models. You can use servers you manage or our cloud in Europe.",
  "Connections are a separate choice. A worker reading a file brings data in. A worker sending an email passes the message to your mail service.",
]

[extra.how]
title = "What runs <strong>in the location you choose</strong>"
intro = "Your records, workers and private models run together. Choose a hosting option, then check which outside services each worker needs to reach."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Choose what to bring in.</b> Start with a file or an approved connection. You can add sources one at a time as the scope of the work grows."
diagram = "retail-register"
heading = "Sources for a stock check"
fields = ["Source", "Method", "Records"]
rows = [
  ["Warehouse", "CSV import", "Stock counts"],
  ["Purchasing", "Google Sheets", "Open orders"],
  ["Suppliers", "Excel import", "Lead times"],
]

[[extra.how.tiles]]
icon = "model-chip"
text = "<b>Process data locally.</b> The private models run wherever you host Logven. A worker can read a document and save the result in that same environment."
diagram = "retail-flow"
steps = [
  { label = "Original file", note = "Attached to a record", icon = "file-page" },
  { label = "Private model", note = "Reads the document", icon = "model-chip" },
  { label = "Extracted fields", note = "Saved to a sheet", icon = "sheets-cube" },
]

[[extra.how.tiles]]
icon = "server-rack"
text = "<b>Use your own servers.</b> Run Logven inside your network. Your team looks after the environment, including access, backups and updates."
diagram = "retail-register"
heading = "Self-hosted setup"
fields = ["Component", "Runs on"]
rows = [
  ["Workspace", "Your servers"],
  ["Workers", "Your servers"],
  ["Private models", "Your servers"],
]

[[extra.how.tiles]]
icon = "feature-deployment"
text = "<b>Use our European cloud.</b> We host Logven in Europe, with European data residency. Your team can start without setting up servers."
diagram = "retail-flow"
steps = [
  { label = "European cloud", note = "Hosted by Logven", icon = "feature-deployment" },
  { label = "Your workspace", note = "Records, workers and models", icon = "workspace" },
]

[[extra.how.tiles]]
icon = "gateway-tower"
text = "<b>Review outgoing data.</b> For a connected service, decide which actions need approval. The Gateway lets you check a request before it leaves."
diagram = "retail-steps"
steps = [
  { label = "Worker", note = "Prepares a message" },
  { label = "Gateway", note = "Waits for your approval" },
  { label = "Mail service", note = "Receives the approved message" },
]

[extra.trio]
title = "How to choose <strong>a pilot setup</strong>"
body = "If you want us to host Logven, a team can start this week. For your own servers, we’ll check the environment with you first."

[[extra.trio.items]]
icon = "pilot-target"
title = "Choose a job"
text = "Choose one recurring task and a result you can check against your existing process."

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
