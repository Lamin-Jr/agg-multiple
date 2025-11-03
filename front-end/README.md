# Hour Aggregator App

Applicazione web per aggregare le ore di lavoro per progetto, dipendente e data.

## Frontend (React + Vite)

### Setup
1. `cd frontend`
2. `npm install`

### Run
`npm run dev` (runs on http://localhost:5173, proxies API to backend).

### Dependencies
- React, Vite, Tailwind CSS
- @tanstack/react-table (tables)
- axios (API)
- lodash, date-fns, date-fns-tz (utils)

### Key Files
- `src/App.tsx`: Main component, fetches data.
- `src/components/DataTable.tsx`: Renders aggregated table.
- `src/utils/aggregate.ts`: Aggregation logic (groups, sums, sorts).

## Backend (Node.js + Express)

### Setup
1. `cd backend`
2. `npm install`

### Run
`node index.js` (runs on http://localhost:3001).

### Dependencies
- Express (API server)

### Key Files
- `index.js`: Server, exposes GET /activities.
- `data.js`: In-memory data simulation.