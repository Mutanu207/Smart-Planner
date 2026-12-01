# Smart Planner

> An adaptive daily planning application designed to help people organise tasks around their commitments, preferences, and observed work patterns.

Smart Planner is a personal productivity project focused on more thoughtful, context-aware daily scheduling. Rather than treating every day as an empty calendar, the system is being designed to consider a user's tasks, fixed commitments, initial scheduling preferences, historical task outcomes, and observed behavioural patterns when helping them plan.

The long-term goal is to make planning more responsive to how a person actually works: learning from completed, postponed, and rescheduled tasks while keeping the user in control of every scheduling decision.

**Project status:** In active development.

---

## Contents

- [Project overview](#project-overview)
- [The problem](#the-problem)
- [Product objectives](#product-objectives)
- [Core capabilities](#core-capabilities)
- [How adaptive scheduling is intended to work](#how-adaptive-scheduling-is-intended-to-work)
- [Technology stack](#technology-stack)
- [Application architecture](#application-architecture)
- [Screenshots](#screenshots)
- [Project structure](#project-structure)
- [Development setup](#development-setup)
- [Current development status](#current-development-status)
- [Roadmap](#roadmap)
- [Documentation](#documentation)

## Project overview

Many task-management tools help users record tasks and place them on a calendar. Smart Planner aims to go further by helping users create realistic daily schedules that can improve as the system learns from their planning history.

The application is being developed around four complementary sources of scheduling context:

1. **User preferences and initial energy profile** — information the user provides about their preferred working times and scheduling preferences.
2. **Observed scheduling patterns** — patterns calculated from eligible task history, such as how reliably particular categories of tasks are completed in different time windows.
3. **Relevant historical task experiences** — previous task records retrieved when they are useful to a new scheduling decision.
4. **Fixed commitments** — calendar events and other constraints that the schedule must respect.

Smart Planner is intended to use these inputs to produce schedule suggestions, explain relevant trade-offs, and support changes when a user's day does not go as planned. The user remains responsible for reviewing and confirming proposed schedules and rescheduling decisions.

See [`Documentation/PROJECT_OVERVIEW.md`](Documentation/PROJECT_OVERVIEW.md) for the fuller product overview.

## The problem

A schedule can look organised while still being unrealistic. Generic scheduling approaches may not account for differences in task types, preferred working times, previous task outcomes, changing workloads, and fixed commitments.

When tasks are repeatedly postponed or left unfinished, simply moving them to another empty slot may not address the reason the original plan failed.

Smart Planner explores a more adaptive approach: use relevant personal planning history and observed task outcomes to inform future recommendations, while allowing users to correct, reject, or override those recommendations.

## Product objectives

- Help users capture tasks and turn them into a practical daily schedule.
- Respect fixed commitments and calendar availability.
- Use an initial user-provided profile as a starting point for scheduling.
- Gradually derive behavioural scheduling patterns from eligible task outcomes.
- Retrieve relevant historical task experiences to improve scheduling context.
- Support user-approved rescheduling when plans change.
- Make recommendations understandable and keep users in control.
- Present current tasks, previous work, and progress in a clear productivity workspace.

## Core capabilities

The following describes the intended product scope. Individual capabilities are at different stages of implementation; see [Current development status](#current-development-status).

### Task capture and AI-assisted planning

Users will be able to describe tasks and planning needs through a conversational workflow. The system will use task details and relevant context to suggest a schedule. Users can refine suggestions before confirming them.

### Initial energy profile

During onboarding, the user provides information about their preferred energy or working periods. This is an initial preference signal, not a medical or physiological measurement.

### Observed behavioural scheduling patterns

Smart Planner is designed to calculate patterns from eligible historical task outcomes. For example, it may estimate how reliably a user completes certain categories of tasks in different time windows.

These patterns are behavioural observations, not direct measurements of a person's energy. They should be interpreted with sample size and confidence in mind, and should not replace the user's own preferences.

### Historical context retrieval (RAG)

A retrieval-augmented generation approach is planned to find relevant historical task experiences that may help with a new scheduling decision.

PostgreSQL remains the source of truth for task and workflow records. The retrieval index is intended to provide relevant context, not to replace the application's relational data model.

### Calendar-aware scheduling

Calendar events are treated as commitments and availability constraints. They are not treated as evidence that a Smart Planner task was completed.

### End-of-day task outcomes

Users will be able to report whether tasks were completed, left undone, or rescheduled. These outcomes can inform future behavioural patterns and retrieval, subject to eligibility and data-quality rules.

### User-approved rescheduling

The rescheduling workflow is designed to consider task duration, priority, deadlines, current workload, historical context, and availability in Smart Planner and connected calendars.

The system should propose alternatives rather than silently moving tasks. Before a selected slot is committed, availability should be checked again. Calendar synchronisation failures should be tracked and retried rather than hidden.

### Productivity workspace

The planned dashboard includes:

- **Weekly Planner** — a Monday-to-Sunday view of tasks, with a selected-day task list and task actions.
- **Task History** — previous weeks and historical task outcomes, including completed, missed, and rescheduled work.
- **Insights & Progress** — completion trends, category-level patterns, observed scheduling windows, and rescheduling trends.
- **Settings** — profile, scheduling preferences, calendar connections, notifications, account settings, and account actions.

## How adaptive scheduling is intended to work

At a high level, the planning process is intended to follow this sequence:

1. The user captures tasks and identifies fixed commitments.
2. Smart Planner gathers relevant scheduling context, including preferences and available historical patterns.
3. Relevant task experiences may be retrieved from the user's own history.
4. The AI-assisted planning workflow proposes a schedule that accounts for task requirements and availability.
5. The user reviews, adjusts, and confirms the schedule.
6. At the end of the day, the user reports task outcomes.
7. Eligible outcomes can update behavioural scheduling statistics and the historical retrieval index.
8. Future planning can use the updated context.

The calculation of behavioural patterns is intended to be deterministic backend logic rather than a value invented by the language model. The AI component uses calculated patterns and retrieved records as context when generating recommendations.

## Technology stack

The application is being developed with the following technologies:

| Area | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI components | Material UI (MUI), with Tailwind CSS and custom styling for layout |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| AI capabilities | LLM-assisted task planning and retrieval-augmented generation (RAG) |
| Authentication | Application authentication, Google OAuth, access tokens, refresh-token flow |
| Calendar | Google Calendar integration planned for commitment-aware scheduling |

The exact AI provider, vector-store choice, hosting provider, and deployment configuration should be documented when those implementation decisions are finalised.

## Application architecture

The current application is organised as a frontend and backend:

- **Next.js frontend:** renders the application pages and manages the user-facing experience.
- **NestJS backend:** exposes application functionality, handles authentication and user-specific operations, and coordinates access to persistence and external integrations.
- **PostgreSQL:** stores application records and acts as the source of truth for relational data.
- **AI planning and retrieval components:** support task interpretation, schedule recommendations, and retrieval of relevant historical context as these workflows are implemented.
- **External calendar integration:** supplies calendar commitments and receives confirmed schedule updates when the integration is enabled.

A more detailed architecture, including the request flow and module responsibilities, belongs in [`Documentation/ARCHITECTURE.md`](Documentation/ARCHITECTURE.md).

## Screenshots

Screenshots below show the current user interface. Add or replace the image files in `Documentation/screenshots/` as the UI evolves.

### Landing page

![Smart Planner landing page](Documentation/screenshots/landing-page.png)

### Login page

![Smart Planner login page](Documentation/screenshots/login-page.png)

### Registration page

![Smart Planner registration page](Documentation/screenshots/register-page.png)

### Onboarding

![Smart Planner onboarding](Documentation/screenshots/onboarding-page.png)



## Project structure

The following is a high-level guide. Update it to match the exact repository structure as the project develops.

```text
smart-planner/
├── frontend/                 # Next.js application
├── backend/                  # NestJS application
├── Documentation/
│   ├── screenshots/
│   ├── PROJECT_OVERVIEW.md
│   ├── FEATURES.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── AI_SYSTEM.md
│   ├── AUTHENTICATION.md
│   ├── TESTING.md
│   ├── DEPLOYMENT.md
│   └── TECHNICAL_DECISIONS.md
└── README.md
```

## Development setup

### Prerequisites

Install the versions of Node.js, npm, PostgreSQL, and any other tools required by the project. Use the versions specified in the relevant package files or project configuration where available.

### Clone the repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### Install dependencies

Install frontend and backend dependencies in their respective directories:

```bash
cd frontend
npm install

cd ../backend
npm install
```

### Configure environment variables

Create local environment files using the variable names expected by each application. Do not commit real secrets, access tokens, database passwords, OAuth credentials, or production environment files.

The exact environment-variable names and setup instructions should be added here after checking the current frontend and backend configuration. Do not copy example secrets into a public repository.

### Run the applications

Use the scripts defined in each `package.json`. Check the available scripts before running the development servers:

```bash
cd frontend
npm run
```

```bash
cd backend
npm run
```

The exact commands for starting the frontend, backend, database, and any AI-related services should be recorded once the local development workflow has been verified.

## Current development status

Smart Planner is under active development. The frontend and backend foundations, authentication flow, Google sign-in flow, and onboarding work have been part of the development completed so far. Onboarding has been merged into the `dev` branch.

The dashboard and its supporting productivity views are the next major UI work. Adaptive scheduling, historical retrieval, behavioural pattern calculation, end-of-day processing, and rescheduling are being designed and implemented incrementally.

This README intentionally distinguishes the product's intended capabilities from features that are fully implemented. Update this section as functionality is completed and tested.

## Roadmap

### V1 — Adaptive planning foundation

- User registration, login, and onboarding.
- Initial scheduling preferences / energy profile.
- Task capture and AI-assisted schedule suggestions.
- Calendar-aware planning.
- Historical task retrieval to inform planning.
- Behavioural scheduling patterns derived from eligible task outcomes.
- End-of-day task outcome reporting.
- User-approved rescheduling.
- Weekly planner dashboard, task history, and progress insights.
- Account and scheduling preferences.

### Future evolution

Potential later directions include richer productivity workspace features, additional calendar integrations, habits and goals, project organisation, focus sessions, notes, and a more capable context-aware assistant.

These are roadmap possibilities, not commitments to include every feature in V1. Adaptive planning remains the central product focus.

## Documentation

Detailed technical and product documentation is maintained in the [`Documentation/`](Documentation/) directory.

| Document | Purpose |
|---|---|
| [Project Overview](Documentation/PROJECT_OVERVIEW.md) | Product purpose, problem, objectives, and vision |
| [Features](Documentation/FEATURES.md) | Feature descriptions and implementation status |
| [Architecture](Documentation/ARCHITECTURE.md) | Application components and their interactions |
| [Database](Documentation/DATABASE.md) | Data model, relationships, and persistence decisions |
| [API](Documentation/API.md) | Backend endpoints and request/response contracts |
| [AI System](Documentation/AI_SYSTEM.md) | Planning, retrieval, adaptive patterns, and AI workflows |
| [Authentication](Documentation/AUTHENTICATION.md) | Authentication and session lifecycle |
| [Testing](Documentation/TESTING.md) | Test strategy and quality checks |
| [Deployment](Documentation/DEPLOYMENT.md) | Environments, deployment, and operations |
| [Technical Decisions](Documentation/TECHNICAL_DECISIONS.md) | Important engineering decisions and their rationale |

---

## Project principles

- **User control:** AI recommendations are suggestions; users remain in control of their plans.
- **Evidence-informed adaptation:** historical patterns should be based on eligible observations and communicate uncertainty.
- **Context relevance:** retrieve only useful historical context and keep user data isolated.
- **Reliable workflows:** handle failures, retries, and partial integration failures explicitly.
- **Honest product status:** distinguish implemented, in-progress, and planned functionality.
