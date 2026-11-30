+++
title = "Why every automation should be plain code"
description = "An automation you can read is one you can trust. Here is why every Logven worker is written as code, and where models fit in."
date = 2026-11-10

[extra]
category = "Engineering"
cover = "tommao"
cover_width = 2400
cover_height = 1600
cover_alt = "People reading and working at long tables in a bookshop café"
cover_position = "35% 50%"
+++


When a task repeats every week, someone eventually asks if it can run on its own. The answer is usually yes. The harder question is whether you can rely on it once it does.

## The same steps, every time

A Logven worker is a short piece of code. Your team describes the task in plain words, Logven drafts the code, and someone on the team approves it. From then on it runs the same way: the same rules, in the same order, on every run.

That sounds obvious, but many automation tools hand the whole job to a model and hope it behaves. It mostly does. When it doesn’t, nobody can say why.

## Models get one step

Some steps do need a model. Reading a supplier’s PDF, describing a gauge in a photo, forecasting the next few sensor readings. In a Logven worker, the code calls the model for that one step, checks the answer and decides what to do with it.

If the answer comes back in the wrong shape, the code throws it out. Calculations, business rules and the order of steps stay in the code, where you can read them.

## A record of every run

Every run leaves a record: inputs, outputs and each call to another system. Each model request and its answer are stored with the run. If a number looks wrong, you can trace it back to the step that produced it.

## Changes need a sign-off

When the task changes, the code changes with it. Every change is a new version, and it can’t run until someone approves it. Nothing drifts quietly over time.

It is less magic than an agent that does everything. It is also the kind of automation an operations lead can sign off on, and still trust a year later.
