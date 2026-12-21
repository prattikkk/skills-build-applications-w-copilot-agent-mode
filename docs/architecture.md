# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Keep React routes responsible for fetching and rendering their own capability data through a shared API client. Preserve loading, empty, success, and API-error states with accessible `role="status"` and `role="alert"` elements.
- Logic tier decision: Use Express routes and small service functions for validation and data aggregation. Verify ObjectIds and referenced records before writes so malformed or unknown activity references return a 4xx rather than a Mongoose cast error.
- Data tier decision: Model users, teams, activities, and workouts as Mongoose documents with required fields and relationships. Make seed creation repeatable by preserving unrelated data and re-linking or updating the representative fixtures instead of duplicating them.
- Activity tracking approach: Validate `userId`, `teamId`, `type`, and `minutes`; confirm that both referenced records exist; store the normalized references plus computed points and an `occurredAt` timestamp.
- Team management approach: Require `name` and `mascot`, default `members` to an empty array, and retain submitted member ObjectIds only when creating or listing teams.
- Leaderboard approach: Aggregate activity points by team, sort totals in descending order, and add 1-based ranks to entries containing `teamName` and `totalPoints`.
- Workout suggestions approach: Find the user by email, determine a focus from the user's fitness goal or recent activity type, match that focus to seeded workout records, and include a reason based on the matched goal or activity.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Start here; 4 of 5 tests currently fail because required model fields and validation are incomplete. The seed/idempotency test passes.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Run after the data models and seed are stable. All 4 tests currently fail: activity/team mutations are placeholder routes, leaderboard aggregation is missing, and workout ordering is not derived from each user's activity or goal.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Run after the API contract is stable. All 15 tests currently fail because route pages and API-driven loading, empty, success, and error states are incomplete.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Run after API and data tests pass to catch TypeScript errors without MongoDB or HTTP behavior.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Run after frontend tests pass to verify the React/Vite bundle and TypeScript compilation.
