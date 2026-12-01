# Smart Planner — Project Overview

## 1. Introduction

Smart Planner is an adaptive daily planning application being developed to help users organise tasks around their commitments, preferences, and observed work patterns.

Traditional task managers make it possible to record tasks, assign dates, and place activities on a calendar. Smart Planner explores a more context-aware approach: use information about the user, their current workload, fixed commitments, and relevant historical task experiences to help produce more realistic daily schedules.

The product is intended to become more useful over time. As users report task outcomes, the system can derive behavioural scheduling patterns and retrieve relevant past experiences to inform future recommendations. The user remains in control of the schedule and approves changes before they are committed.

**Project status:** In active development.

## 2. Problem statement

Planning tools can help users organise what they need to do, but a schedule is not necessarily realistic simply because tasks fit into available calendar slots.

A generic schedule may fail to account for:

- Differences between task categories and the effort they require.
- A user's preferred working periods.
- The user's historical ability to complete different types of tasks at different times.
- Previous postponements and the circumstances surrounding them.
- Existing commitments and changes in availability.
- The need to reconsider a plan when tasks are not completed as expected.

Repeatedly moving an unfinished task to another free slot may not address why the original plan was unsuccessful.

Smart Planner aims to explore how user preferences, observed task outcomes, relevant historical experiences, and calendar constraints can be combined to support more adaptive daily planning.

## 3. Project goal

The goal is to design and develop an AI-assisted planning application that can create and revise daily schedules using current task information, user preferences, fixed commitments, and relevant personal planning history.

The application should provide useful recommendations without removing user control or presenting uncertain behavioural patterns as facts.

## 4. Objectives

The project objectives are to:

1. Provide a clear workflow for users to register, sign in, and configure initial planning preferences.
2. Allow users to capture tasks and provide the information needed for scheduling.
3. Generate schedule suggestions using current tasks, task characteristics, user preferences, and calendar commitments.
4. Explore retrieval-augmented generation (RAG) to find relevant historical task experiences for future planning decisions.
5. Calculate observed behavioural scheduling patterns from eligible task outcomes using deterministic backend logic.
6. Support end-of-day reporting so users can record whether tasks were completed, left undone, or rescheduled.
7. Provide a user-approved rescheduling workflow that checks availability and respects deadlines and other constraints.
8. Present weekly tasks, historical records, and progress information through a productivity dashboard.
9. Design the system to handle failures, retries, and external integration issues without silently losing or misrepresenting user data.

## 5. Intended users

Smart Planner is intended for people who manage multiple personal, academic, or professional tasks and want help creating realistic daily plans.

The application is particularly relevant to users who:

- Need to coordinate tasks with fixed appointments or calendar events.
- Find that their planned schedules frequently need adjustment.
- Want recommendations informed by their own planning history.
- Prefer to review and approve AI-generated suggestions rather than delegate complete control.

## 6. Product approach

Smart Planner is built around four complementary sources of planning context.

### 6.1 Initial user preferences

During onboarding, the user provides an initial profile describing preferred working or energy periods and other relevant scheduling preferences.

This profile provides a starting point when little or no task history exists. It represents the user's self-reported preferences; it is not a physiological or medical measurement.

### 6.2 Observed behavioural scheduling patterns

As users report task outcomes, the backend is intended to calculate patterns from eligible historical records.

For example, the system may estimate the completion reliability of particular task categories in different time windows. These observations can help inform future scheduling.

Important distinctions:

- A task being completed does not prove that the user was physiologically energetic.
- Calendar events represent commitments, not task completion.
- Insufficient observations should result in low-confidence or unavailable patterns, not invented certainty.
- Initial user preferences and observed behavioural patterns should remain distinct.
- Users should be able to override recommendations.

Pattern calculations should be implemented as deterministic backend logic. The language model should receive calculated results as context rather than inventing the statistics itself.

### 6.3 Relevant historical task experiences (RAG)

Historical task records may contain useful context such as:

- Task description and category.
- Estimated duration.
- Original and revised scheduled times.
- Reported outcome.
- Rescheduling history.
- User-provided reasons or feedback.
- Relevant circumstances associated with the task.

Not every record should automatically be embedded. Eligibility and data-quality checks should determine which records are suitable for retrieval.

The retrieval workflow should be scoped to the current user. PostgreSQL remains the source of truth; the vector index is a retrieval aid linked back to the original records.

### 6.4 Fixed commitments and calendar constraints

Calendar events and other fixed commitments define times when the user is unavailable. They should be considered when proposing a schedule or rescheduling a task.

Calendar events should not be used as evidence that a Smart Planner task was completed. Smart Planner remains the source of truth for its own task outcomes.

## 7. Main product workflows

### 7.1 Onboarding and initial profile

A user registers or signs in, completes onboarding, and provides the initial information needed to begin planning. The profile is used as a starting point until sufficient behavioural observations are available.

### 7.2 Task capture and daily planning

The user provides tasks and relevant details. The planning workflow gathers current tasks, fixed commitments, preferences, observed patterns, and relevant historical context. The AI-assisted workflow proposes a schedule that the user can review and refine.

The user confirms the schedule before it becomes the active plan.

### 7.3 Daily execution and end-of-day reporting

The user works through the planned tasks and reports outcomes at the end of the day. The planned outcome states include completed, undone, and rescheduled.

A completion timestamp should represent when the user reported completion unless the application separately captures a more precise execution timestamp. A calendar event alone is not proof of completion.

### 7.4 Learning from task outcomes

After end-of-day reporting, eligible records can be processed to update behavioural scheduling statistics and the historical retrieval index.

This processing should be reliable and should not make the user wait unnecessarily for all background learning operations to finish. Retries and duplicate-processing protection should be considered.

### 7.5 Rescheduling

A task may become eligible for rescheduling when the user reports it as undone or explicitly requests a change. Repeated postponement may prompt the system to offer additional guidance.

The rescheduling workflow is intended to:

1. Retrieve task details and relevant planning context.
2. Check availability in Smart Planner and connected calendar sources.
3. Consider task duration, priority, deadlines, workload, preferences, and relevant history.
4. Propose suitable alternatives and explain relevant trade-offs.
5. Let the user accept, reject, or request other options.
6. Revalidate availability before committing the selected slot.
7. Update the task and preserve rescheduling history.
8. Synchronise the corresponding calendar event and track any synchronisation failure.

The system should not silently move a task. If calendar synchronisation fails after the application update, the failure should be visible and retried through a reliable mechanism.

## 8. Planned dashboard areas

The dashboard is intended to be the main productivity workspace.

### 8.1 Weekly Planner

The main dashboard will present the week from Monday to Sunday. Selecting a day will show that day's tasks, including relevant category, scheduled time, duration, and status information.

The page is also intended to provide a clear entry point for creating tasks and starting the existing planning workflow. Rescheduled tasks should be identifiable without being duplicated.

### 8.2 Task History

Task History will provide a view of previous weeks and their task outcomes. It should distinguish completed, missed or undone, and rescheduled tasks, and preserve useful information about original and revised schedules.

The initial history experience is intended to be primarily read-only so that historical records remain trustworthy for analysis and retrieval.

### 8.3 Insights & Progress

The insights page is intended to present useful measures such as:

- Task completion trends.
- Category-level task outcomes.
- Observed behavioural scheduling patterns.
- Scheduling reliability across time windows.
- Rescheduling and postponement trends.
- Sample sizes and confidence indicators where relevant.

The page should avoid reducing productivity to one unexplained score. Metrics should be clearly defined and interpreted in context.

### 8.4 Settings

The settings experience is intended to include:

- Profile information.
- Scheduling preferences.
- Calendar connections.
- Notification preferences.
- Account and authentication settings.
- Help and product information.
- Logout and account deletion actions.

The profile menu should act as a navigation entry point to the appropriate settings pages. Account deletion should be visually separated and require explicit confirmation.

## 9. Technology overview

The current application stack is:

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI components | Material UI (MUI) |
| Styling and layout | Tailwind CSS and custom styling |
| Backend | NestJS, TypeScript |
| Relational database | PostgreSQL |
| AI approach | LLM-assisted planning and RAG |
| Authentication | Access-token and refresh-token flow; Google OAuth |
| Calendar integration | Google Calendar integration planned for scheduling constraints and event synchronisation |

The exact model provider, embedding model, vector database, hosting platform, and deployment configuration should be added after the implementation choices are confirmed.

## 10. High-level architecture

The application is organised around a Next.js frontend and a NestJS backend.

- The frontend provides the user interface and communicates with the backend.
- The backend handles authentication, user-specific operations, application workflows, and persistence.
- PostgreSQL stores structured application data and remains the source of truth for tasks and related records.
- AI-assisted workflows use relevant task and scheduling context to generate recommendations.
- Retrieval components provide relevant historical task records when appropriate.
- Calendar integration provides external commitments and supports synchronisation of confirmed schedule changes.

The architecture documentation will describe concrete modules, services, database relationships, and request flows after they have been verified against the codebase.

## 11. Design and engineering principles

### User control

AI-generated schedules and rescheduling options are proposals. The user reviews and confirms changes.

### Evidence-informed adaptation

Behavioural patterns must be calculated from eligible records and interpreted with sample size and confidence. The system must not overstate what task completion data can prove.

### Personal data isolation

Historical retrieval must be scoped to the authenticated user. One user's task history must never appear in another user's planning context.

### Separation of responsibilities

PostgreSQL owns application state. Deterministic backend services calculate behavioural statistics. Retrieval provides relevant context. The language model generates recommendations using that context rather than acting as the source of truth.

### Reliability and recoverability

Workflows should account for failures, retries, duplicate processing, stale availability checks, and partial calendar synchronisation.

### Honest product status

Documentation should clearly distinguish implemented functionality, work in progress, and future plans.

## 12. Current development status

Smart Planner is under active development.

The frontend and backend foundations, authentication flow, Google sign-in flow, and onboarding have been part of the work completed so far. Onboarding has been merged into the `dev` branch.

The dashboard is the next major UI milestone. The energy-pattern calculation, RAG workflow, end-of-day processing, and rescheduling workflow are being designed and developed incrementally.

This overview describes the product direction and design decisions. It should not be interpreted as confirmation that every described capability is already implemented.

## 13. Future direction

The initial product focus is adaptive daily planning. Later versions may extend the application into a broader personal productivity workspace with capabilities such as:

- Habit tracking.
- Goals and milestones.
- Project and subtask organisation.
- Notes and supporting information.
- Focus sessions.
- Additional calendar integrations.
- More advanced context-aware assistant workflows.
- Richer analytics and planning controls.

These are possible future directions. They should not expand the first release beyond a reliable, useful adaptive planner.

## 14. Related documentation

The `Documentation/` directory contains the supporting technical documents:

- `FEATURES.md`
- `ARCHITECTURE.md`
- `DATABASE.md`
- `API.md`
- `AI_SYSTEM.md`
- `AUTHENTICATION.md`
- `TESTING.md`
- `DEPLOYMENT.md`
- `TECHNICAL_DECISIONS.md`

Each document will be updated against the actual implementation as the project progresses.
