+++
title = "Private by design"
template = "feature.html"
description = "Logven runs small, private models beside your data. Review each worker’s access and decide which outside actions need your approval."
weight = 12

[extra]
group = "platform"
icon = "permissions-shield"
summary = "Choose what a worker can read, change or send."

[extra.hero]
title = "Decide <strong>what each worker can do</strong>."
body = "Logven runs small, private models beside your data. Review each worker’s access and decide which outside actions need your approval."
image = "privacy-hero"
alt = "The Refund Reconciliation worker can read Customer Returns and a Google sheet and send a Slack message. Always approve is switched off."

[extra.showcase]
title = "Clear rules for <strong>every worker</strong>"
intro = "Logven can run inside your own network or in our European cloud. Wherever it runs, you set what each worker may touch."

[[extra.features]]
icon = "priv-list"
title = "Permissions per worker"
text = "Each worker lists what it may read, change or send. You review them all on one page."
size = "large"
piece = "privacy"

[[extra.features]]
icon = "server-rack"
title = "On your servers"
text = "Run Logven inside your own network, or in our European cloud."

[[extra.features]]
icon = "model-chip"
title = "Models beside your data"
text = "Small, private models run where your data lives. Nothing goes to an outside model."

[[extra.features]]
icon = "wait-hand"
title = "Approval for outside actions"
text = "A worker can wait for your yes before it emails, posts or sends a file."

[[extra.features]]
icon = "history-log"
title = "A record of every action"
text = "Each run keeps what the worker read, changed and sent."

[[extra.features]]
icon = "priv-lock"
title = "No outside training"
text = "Your sheets never end up teaching someone else’s model."

[extra.compare]
intro = "Most software keeps your data on someone else’s servers and sends it to someone else’s models. Logven can run on yours."
columns = [
  { name = "Cloud software", icon = "cmp-cloud" },
  { name = "Chat assistants", icon = "cmp-chat" },
]

[[extra.compare.rows]]
job = "Run on your own servers"
cells = ["yes", "part|Rarely", "no"]

[[extra.compare.rows]]
job = "Keep data in Europe"
cells = ["yes", "part|Some, on higher plans", "part|Some, on higher plans"]

[[extra.compare.rows]]
job = "Run models beside your data"
cells = ["yes", "no", "no"]

[[extra.compare.rows]]
job = "List what each worker can read, change or send"
cells = ["yes", "part|Per app", "no"]

[[extra.compare.rows]]
job = "Ask before any outside action"
cells = ["yes", "part|Sometimes", "part|It varies"]

[[extra.compare.rows]]
job = "Keep your data out of other people’s training"
cells = ["yes", "part|Check the terms", "part|Check the terms"]

[[extra.compare.rows]]
job = "Record every action"
cells = ["yes", "part|Usually", "part|Some"]

[[extra.faq]]
question = "Where does our data live?"
answer = "On your own servers, or in our European cloud. You choose when you start."

[[extra.faq]]
question = "Is our data used to train someone else’s model?"
answer = "No. Logven uses small, private models that run beside your data, and nothing goes to an outside model."

[[extra.faq]]
question = "Can a worker send data outside the company?"
answer = "Only with a permission you’ve given it. It can also wait for your approval each time."

[[extra.faq]]
question = "Can managers see what each person does?"
answer = "No. Managers see the work counted by team, never by person."

[[extra.faq]]
question = "What do we need to run it ourselves?"
answer = "A server inside your network. Talk to us and we’ll size it with you."

[[extra.more]]
page = "product/data-lake.md"
text = "Connect orders, files and invoices across teams."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/observability.md"
text = "Trace a result back to the steps and figures behind it."
+++
