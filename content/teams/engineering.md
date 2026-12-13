+++
title = "Engineering"
weight = 2
template = "feature.html"
description = "See how Nordhem’s product engineers use Logven to trace assembly problems to a production batch and check parts against the drawing."

[extra]
icon = "team-engineering"
summary = "Trace assembly problems to a production batch."

[extra.hero]
title = "Why won’t the chair bolts <strong>line up?</strong>"
body = "Customers can’t fit the seat on a LYCKA chair. Nordhem’s product engineers use Logven to match returns to inspection records."

[extra.problem]
art = "teams-engineering"
title = "Two returns point to <strong>the same batch</strong>"
body = [
  "One customer can’t get the second bolt in. Another says the seat won’t sit straight. Both boxes carry the same batch number, B24.",
  "An engineer measures the mounting holes on a returned seat. They’re 33.2 mm apart. The drawing allows 31.5 to 32.5 mm. How many more seats have the same problem?",
]

[extra.how]
title = "How to <strong>check a production batch</strong>"
intro = "Find the batch on the Assembly Reports sheet. A Logven worker compares each reading in Seat Inspections with the limits on the drawing."

[[extra.how.tiles]]
icon = "record-link"
text = "<b>Group reports by batch.</b> Keep the customer’s own words and add the code from the box. Engineers can spot patterns across stores."
diagram = "quality-reports"
alt = "A customer in Göteborg can’t fit the second bolt. In Aarhus, the seat sits crooked. Both chairs came from batch B24."

[[extra.how.tiles]]
icon = "spec-note"
text = "<b>Set the limits.</b> The LYCKA drawing allows half a millimetre either side of 32 mm, measured from centre to centre."
diagram = "quality-limits"
alt = "The acceptable range is 31.5 to 32.5 mm."

[[extra.how.tiles]]
icon = "sheets-cube"
text = "<b>Record each reading.</b> Give every seat in the sample a number so the team can find it for a second check."
diagram = "quality-sample"
alt = "Seats B24-01 to B24-04 measure 32.0, 31.9, 33.2 and 32.1 mm respectively."

[[extra.how.tiles]]
icon = "workers-cube"
text = "<b>Flag exceptions.</b> The worker checks all 40 readings. Eight seats fall outside the limits."
diagram = "quality-results"
alt = "32 seats within limits and 8 outside."

[[extra.how.tiles]]
icon = "delivery-box"
text = "<b>Share the decision.</b> Engineering marks B24 on hold. Buyers can see which batch to set aside while checks continue."
diagram = "quality-hold"
alt = "Batch B24 of the LYCKA stackable chair is on hold."

[extra.week]
title = "A week <strong>investigating a poor fit</strong>"
intro = "Erik, a product engineer at Nordhem, needs evidence the supplier can use to reproduce the fault."

[[extra.week.days]]
day = "Monday"
text = "<b>Compare returns.</b> Erik finds two assembly complaints from different stores. Both mention the seat."

[[extra.week.days]]
day = "Tuesday"
text = "<b>Check the drawing.</b> One returned seat measures 0.7 mm over the upper limit. Erik asks the warehouse for a sample from B24."

[[extra.week.days]]
day = "Wednesday"
text = "<b>Measure 40 seats.</b> The inspection team records each reading in millimetres. Erik finds eight exceptions and puts B24 on hold."

[[extra.week.days]]
day = "Thursday"
text = "<b>Ask the supplier.</b> Erik sends the batch code, the drawing and the eight readings, then asks for a check of the drilling jig."

[[extra.week.days]]
day = "Friday"
text = "<b>Keep the hold in place.</b> Buyers check the batch code on incoming boxes while Erik waits for a new sample."

[extra.trio]
title = "What to keep <strong>for the next inspection</strong>"

[[extra.trio.items]]
icon = "revisions-stack"
title = "Drawing revision"
text = "Record which drawing applied when the supplier made the part. A later change may have different limits."

[[extra.trio.items]]
icon = "checklist-clipboard"
title = "Inspection method"
text = "Note where to measure, which gauge to use and the units. The supplier can repeat the check on its own parts."

[[extra.trio.items]]
icon = "approve-check"
title = "Release decision"
text = "Keep the reviewer’s decision with the batch and link the measurements that support it."

[[extra.faq.items]]
question = "Can inspectors keep their spreadsheet?"
answer = "Yes. Import the readings or connect a Google Sheet. Give each row a product, batch, sample number and measurement so engineers can trace an exception back to the part."

[[extra.faq.items]]
question = "What if the batch number is missing?"
answer = "Set the worker to flag incomplete records for review. Customer service can ask for a photo of the label before engineering includes that return in a batch check."

[[extra.faq.items]]
question = "Does a passing sample release the batch?"
answer = "The worker in this example only compares measurements. An engineer reviews the results and decides whether to release the batch."
+++
