# Clinical Trial Pipeline & Safety Alerts Dashboard

An interactive React + TypeScript dashboard for monitoring clinical trial pipelines, tracking enrollment health, and filtering studies across statuses, phases, condition categories, and countries.

## Features

* **KPI Alert Cards** — Real-time summary metrics with dynamic status badges:
  * **Total Active Trials** (`Recruiting`, `Active_Not_Recruiting`, `Enrolling_By_Invitation`)
  * **Low Enrollment Warnings** (`Recruiting` trials with `< 50` non-null participants)
  * **Terminated / Suspended** (`Terminated` and `Suspended` studies requiring safety or stop-reason review)
* **Advanced Filtering & Search** — Filter simultaneously by free-text search (NCT ID, title, condition, intervention, sponsor, category, country), status, phase, condition category, country, industry-sponsored flag, and posted results.
* **Multi-Value Data Parsing** — Splits comma-separated phases and semicolon-separated country lists into individual tokens for accurate filtering and pill-tag display inside the table.
* **Type-Safe Architecture** — Built with strict TypeScript interfaces and memoized filtering/KPI calculations.

## Tech Stack

* **React 19** + **TypeScript**
* **Vite**
* **lucide-react** for iconography

## Project Structure

```text
clinical-trials-dashboard/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── components/
    │   ├── AlertCard.tsx
    │   ├── SearchFilterBar.tsx
    │   └── StatusBadge.tsx
    ├── data/
    │   └── trials.json
    └── types/
        └── trials.ts
