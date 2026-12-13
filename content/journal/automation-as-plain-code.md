+++
title = "Every automation should be plain code"
description = "You should be able to read every automation that runs your work. If you can’t read it, you can’t trust it, and you can’t fix it when it goes wrong."
date = 2026-11-10

[extra]
cover = "code"
cover_width = 1536
cover_height = 1024
cover_alt = "A laptop switched off on a wooden side table by an armchair, a glass of iced tea and a phone beside it"
cover_position = "50% 50%"
+++

When a task repeats every week, someone asks if it can run on its own. The answer is usually yes. The real question is whether you can rely on it a year later.

## Why code

A Logven worker is a short piece of code. Your team describes the task in plain words, Logven drafts the code, and someone on the team approves it.

From then on it runs the same way every time. The same rules run in the same order, and anyone can open it and see what it does.

## Where models fit

Some steps do need a model, like reading a supplier’s PDF or forecasting next week’s orders. The code calls the model for that one step and checks the answer.

If the answer comes back wrong, the code throws it out. The sums and the business rules never leave the code.

## Why it matters

Every run leaves a record of what went in, what came out and which systems it touched. If a number looks off, you can trace it to the step that made it.

When the task changes, the code changes too, and nothing runs until someone signs off. It’s less magic than a tool that does everything for you. It’s also something an operations lead can trust.
