+++
title = "Small, private models do the real work"
description = "You don’t need a giant model in someone else’s cloud to read a PDF or forecast a sensor. Small models on your own hardware do the job and keep the data at home."
date = 2026-10-27

[extra]
category = "Models"
cover = "marcin"
cover_width = 2400
cover_height = 1350
cover_alt = "A man working on a laptop on a park bench under trees"
cover_position = "38% 72%"
+++


Most data work in a company is narrow. Read this form. Pull these fields from that report. Spot the reading that doesn’t fit. Forecast next week. None of it needs a model that can also write poetry.

## Five kinds of model

Logven uses five kinds of small model, each picked for one sort of work:

- **Language** models read and write emails, reports and specs.
- **Vision** models read scanned forms, technical drawings and inspection photos.
- **Time-series** models forecast readings and spot anomalies.
- **Decision** models compare plans and scenarios.
- **Retrieval** models search your documents, records and past runs.

## Why small

A small model fits on hardware you already own, or on a modest server you can add. It answers quickly, costs little to run and can be tuned for your field. Because each one does a narrow job, it’s easier to check what it returns.

## Why private

Logven runs on your own servers, or in the cloud with European data residency. The models run in the same place. Your documents, your telemetry and your customers’ details never get sent to an outside service.

For many companies, that’s the difference between trying AI on real work and keeping it in a sandbox.

## Where they sit

Models never run the whole process. They get one step inside a worker, and the code around them checks each answer and logs it with the run. Retrieval answers show where they came from. Decision models suggest, and a person approves.
