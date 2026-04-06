# emCRM MVP (React + Vite + TypeScript)

CRM MVP scaffold built with clean architecture in a feature-based structure.

## Architecture Rules Implemented

Each feature follows:

- `data/`
- `domain/`
- `presentation/`

### `data/`

- `datasources/` (Firebase Realtime Database HTTP communication)
- `models/` (JSON to domain mapping)
- `repositories/` (repository implementations)

### `domain/`

- `entities/`
- `repositories/` (interfaces)
- `usecases/`

### `presentation/`

- `state/` (hook-based state management)
- `pages/`
- `widgets/`

## Feature Screens Implemented

1. Dashboard
Today’s follow-ups, missed follow-ups, active deals, pending payments

2. Leads List
All companies with status: `new -> contacted -> interested -> converted`

3. Lead Detail / Timeline
Lead details + follow-ups/notes/messages/history timeline

4. Follow-ups
Today, upcoming, and missed follow-up sections

5. Pipeline (Deals Kanban)
Drag and drop cards across `prospect -> negotiation -> closed`

6. Projects / Work Delivery
Status, deadlines, and completion progress

7. Finance / Payments
Deal amounts, paid/pending, due date, payment status

8. Tasks / To-Do
Daily action list (calls, meetings, deliveries) with completion toggle

## Project Structure (src)

```txt
src/
  core/
    config/appConfig.ts
    network/firebaseHttpClient.ts
  shared/
    ui/Card.tsx
  features/
    dashboard/
    leads/
    followUps/
    pipeline/
    projects/
    finance/
    tasks/
```

Each feature contains:

```txt
feature-name/
  data/
    datasources/
    models/
    repositories/
  domain/
    entities/
    repositories/
    usecases/
  presentation/
    state/
    pages/
    widgets/
```

## Firebase HTTP Configuration

Create `.env`:

```env
VITE_FIREBASE_DB_URL=https://your-project-id-default-rtdb.firebaseio.com
VITE_FIREBASE_AUTH_TOKEN=your_optional_database_secret_or_token
```

Current communication is done with Firebase Realtime Database REST endpoints using:

- `GET /path.json`
- `PUT /path.json`

If Firebase is not configured or returns empty data, mock fallback data is used so MVP screens still render.

## Run

```bash
npm install
npm run dev
```

## Build Validation

```bash
npm run build
```

Build is passing after implementation.

