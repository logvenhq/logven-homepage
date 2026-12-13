+++
title = "Logven"
template = "index.html"

# Rendered in the FAQ section of the homepage.
[[extra.faq]]
question = "Who is it for?"
answer = "Teams that spend time reconciling lists, chasing updates or rebuilding reports. A buyer can check stock at eight stores while a manager sees which orders are late."

[[extra.faq]]
question = "How long does setup take?"
answer = "A team can start this week with a file it already uses. You can connect the next source once the first job is working."

[[extra.faq]]
question = "Can we trust the results?"
answer = "Check a familiar case first. Each worker follows a written rule, and you can open a run to see the figures it used and the result it returned."

[[extra.faq]]
question = "Where does it run?"
answer = "On your own servers, or in our European cloud. The AI models are small and private, so your data stays with you."

# Worked examples in the homepage tool cards.
[extra.board]
diagram = "retail-bars"
heading = "Products to reorder by store"
bars = [
  { name = "Aarhus", value = 10 },
  { name = "Bergen", value = 6 },
  { name = "Göteborg", value = 9 },
  { name = "Oslo", value = 7 },
]

[extra.run]
diagram = "retail-ticket"
heading = "LYCKA stackable chairs"
note = "Göteborg · 11 Dec at 08:56"
rows = [["On hand", "0"], ["Reorder point", "54"], ["Target", "2 × 54"], ["Suggested order", "108 chairs"]]
+++
