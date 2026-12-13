+++
title = "Map"
weight = 8
template = "feature.html"
description = "Before changing a sheet, follow its links to the workers and reports that use it across teams."

[extra]
icon = "feature-map"
group = "platform"
summary = "Find the workers and reports that depend on a sheet."

[extra.hero]
title = "See what depends on <strong>each sheet</strong>."
body = "Before changing a sheet, follow its links to the workers and reports that use it across teams."
image = "map-hero"
alt = "Nordhem’s Retail Operations map links Weekly Store Sales and Store Stock to the Retail Performance board."

[extra.showcase]
title = "Know what a change <strong>will touch</strong>"
intro = "The map shows how sheets, workers and boards connect across your teams. Look before you change something, and nobody gets a surprise on Monday."

[[extra.features]]
icon = "map-nodes"
title = "A map of real links"
text = "The map comes from how your sheets, workers and boards actually connect. Nobody has to draw it."
size = "large"
piece = "map"

[[extra.features]]
icon = "map-impact"
title = "A check before you change"
text = "Pick a sheet and see every worker and report a change would affect."

[[extra.features]]
icon = "map-teams"
title = "Team areas"
text = "Each team’s work sits in its own area, with the links between them."

[[extra.features]]
icon = "live-sync"
title = "A map that keeps up"
text = "Link a sheet or add a worker, and the map shows it."

[[extra.features]]
icon = "map-path"
title = "Links across teams"
text = "Follow a link from a store’s stock sheet all the way to the finance board."

[[extra.features]]
icon = "map-compass"
title = "A tour for new managers"
text = "See how the teams’ work fits together in your first week."

[extra.compare]
intro = "Before changing something, most teams check a wiki page or ask whoever built it. The map is drawn from what’s really connected."
columns = [
  { name = "Org charts and wikis", icon = "cmp-wiki" },
  { name = "Someone’s memory", icon = "cmp-person" },
]

[[extra.compare.rows]]
job = "Show which workers and reports use a sheet"
cells = ["yes", "part|If someone wrote it down", "part|Usually"]

[[extra.compare.rows]]
job = "Stay current without anyone editing it"
cells = ["yes", "no", "part|Until they leave"]

[[extra.compare.rows]]
job = "Follow links across teams"
cells = ["yes", "part|Some of them", "part|Their own team’s"]

[[extra.compare.rows]]
job = "Check a change before you make it"
cells = ["yes", "part|By hand", "part|If you ask first"]

[[extra.compare.rows]]
job = "Group the work by team"
cells = ["yes", "yes", "no"]

[[extra.compare.rows]]
job = "Help after the person who built it has left"
cells = ["yes", "yes", "no"]

[[extra.faq]]
question = "Where does the map come from?"
answer = "From the links between sheets, workers and boards in Logven. Nobody draws it, so it doesn’t go out of date."

[[extra.faq]]
question = "Do we have to keep it up to date?"
answer = "No. When someone links a sheet or adds a worker, the map shows it."

[[extra.faq]]
question = "Does it show tools outside Logven?"
answer = "Only the ones connected to Logven. Files and tools it doesn’t read won’t appear."

[[extra.faq]]
question = "Who uses the map?"
answer = "Whoever is about to change something. It’s also handy for a new manager learning how the teams’ work fits together."

[[extra.more]]
page = "product/data-lake.md"
text = "Connect orders, files and invoices across teams."

[[extra.more]]
page = "product/workers.md"
text = "Turn a repeated check into a job that runs on a schedule."

[[extra.more]]
page = "product/housekeeping.md"
text = "Review unused lists and suggested moves each morning."
+++
