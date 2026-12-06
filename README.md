# Northwork

**Find work that works for you.**

Northwork is a job board built with React and Vite. You can search and filter job listings, open a detailed view of each role, and bookmark jobs. Bookmarks are stored in the browser so they're still there after a reload. Job data comes from a mock REST API run by [json-server](https://github.com/typicode/json-server).

## Features

- **Search as you type:** matches job title, company, location, type and skill tags. Input is debounced (300 ms) so results don't flicker while you type.
- **Filters:**
  - Job type (Full-time, Part-time, Contract, Internship), with a count next to each type
  - Location, built from the locations in the data
  - Remote only toggle
  - Minimum salary (Any, 200k+, 300k+, 500k+, 700k+)
- **Active filter chips:** each active filter shows as a chip you can remove on its own, plus a "Clear all" button.
- **Sorting:** newest first, or highest salary first.
- **Saved jobs:** bookmarks are kept in `localStorage` under `northwork:savedJobs` and stay in sync across components and browser tabs. The header shows how many jobs are saved, and the results list can be limited to saved jobs.
- **Load more:** results show 5 at a time.
- **Job detail page:** description, requirements, salary summary, an Apply button and a Save button.
- **Loading, empty and error states:** skeleton cards while data loads, an empty state that can clear your filters, a Retry button when a request fails, and a dedicated page when a job can't be found (404).
- **Accessibility:** semantic landmarks, ARIA labels and pressed states, toast notifications announced by screen readers, and reduced animation when `prefers-reduced-motion` is set.

## Tech stack

| Area      | Tool                                                              |
| --------- | ----------------------------------------------------------------- |
| UI        | [React 19](https://react.dev)                                     |
| Build/dev | [Vite](https://vite.dev) with `@vitejs/plugin-react`              |
| Routing   | [React Router 7](https://reactrouter.com)                         |
| Icons     | [lucide-react](https://lucide.dev)                                |
| Mock API  | [json-server](https://github.com/typicode/json-server) (v0.17)    |
| Linting   | ESLint with `react-hooks` and `react-refresh` plugins             |
| Styling   | Plain CSS (`src/index.css`) using the Inter font from Google Fonts |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.19+ or 22.12+ (the versions current Vite releases require)
- npm

### Install

```sh
npm install
```

### Run locally

The app needs two processes running at once, so open two terminals.

**1. Start the mock API** (serves `src/data/jobs.json` on port 8000):

```sh
npm run server
```

**2. Start the Vite dev server:**

```sh
npm run dev
```

Then open the URL Vite prints, usually <http://localhost:5173>.

The frontend sends every request to `/api/*`. Vite proxies those requests to `http://localhost:8000` and strips the `/api` prefix (see `vite.config.js`). For example, `/api/jobs/3` becomes `http://localhost:8000/jobs/3`.

## Scripts

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Starts the Vite dev server with hot module reload  |
| `npm run server`  | Starts json-server on port 8000 and watches `src/data/jobs.json` |
| `npm run build`   | Creates a production build in `dist/`              |
| `npm run preview` | Serves the production build locally                |
| `npm run lint`    | Runs ESLint on the project                         |

## Routes

| Path        | Page                                  |
| ----------- | ------------------------------------- |
| `/`         | Job search with filters and results   |
| `/jobs/:id` | Detail page for one job               |
| `*`         | Not found page                        |

## API

json-server creates REST endpoints from the top-level keys in `src/data/jobs.json`. The app uses these two:

| Method | Endpoint     | Used by                       |
| ------ | ------------ | ----------------------------- |
| GET    | `/jobs`      | `useJobs()` on the home page  |
| GET    | `/jobs/:id`  | `useJob(id)` on the job page  |

### Job shape

```json
{
  "id": 1,
  "title": "Frontend Developer",
  "company": "TechNova",
  "location": "Lagos, Nigeria",
  "type": "Full-time",
  "remote": true,
  "salaryMin": 150000,
  "salaryMax": 300000,
  "postedAt": "2026-11-20T09:30:00Z",
  "tags": ["React", "JavaScript", "CSS", "HTML"],
  "description": "We are looking for a frontend developer to build...",
  "requirements": ["Proficiency in HTML, CSS, and JavaScript", "..."]
}
```

> **Note:** `type` must match one of the values in `JOB_TYPES` in `src/utils/constants.js`. Otherwise the job-type filter can't match it.

## Project structure

```
src/
├── App.jsx                 # Router setup
├── main.jsx                # Entry point
├── index.css               # Global styles
├── data/
│   └── jobs.json           # Mock database used by json-server
├── layout/
│   └── MainLayout.jsx      # Header and page outlet
├── pages/
│   ├── HomePage.jsx        # Search, filters, results and pagination
│   ├── JobPage.jsx         # Job details, apply and save
│   └── NotFoundPage.jsx
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── FilterPanel.jsx     # Sidebar filters
│   ├── ActiveFilters.jsx   # Removable filter chips
│   ├── Results.jsx         # Result count, sort and saved-only toggle
│   ├── JobList.jsx / JobCard.jsx
│   ├── SaveButton.jsx / ApplyButton.jsx
│   ├── SkeletonCard.jsx / EmptyState.jsx / ErrorState.jsx
│   ├── Toast.jsx
│   └── FilterSheet.jsx     # Mobile filter sheet (not implemented yet)
├── hooks/
│   ├── useJobs.js          # Fetching with abort, retry and loading/error state
│   ├── useLocalStorage.js  # localStorage state synced across tabs, plus useSavedJobs
│   └── useDebounce.js
└── utils/
    ├── constants.js        # Filter options, defaults and storage key
    ├── filterJobs.js       # Filtering and sorting logic
    └── formatters.js       # Salary, date, location and tag formatting
```

## Configuration

Most settings live in `src/utils/constants.js`:

- `JOB_TYPES`: the job type checkboxes
- `SALARY_OPTIONS`: the minimum salary pills
- `SORT_OPTIONS`: the sort dropdown
- `DEFAULT_FILTERS`: the starting filters, which "Clear all" also restores
- `SEARCH_DEBOUNCE_MS`: how long to wait after typing before searching
- `SAVED_JOBS_KEY`: the `localStorage` key for saved jobs

The page size for "Load more" is `PAGE_SIZE` in `src/pages/HomePage.jsx`.

## Deployment

`npm run build` produces a static site in `dist/`. Two things need handling in production:

1. **The API.** The `/api` proxy only exists in the Vite dev and preview servers. In production, either serve a real backend at `/api` on the same origin or set up an equivalent rewrite on your host.
2. **Client-side routing.** The app uses `createBrowserRouter`, so your host must send unknown paths to `index.html`. Otherwise a reload on `/jobs/3` will return a 404.

## Known limitations / roadmap

- The **Companies**, **Salaries** and **Saved jobs** links in the header don't have routes yet, so they open the Not found page.
- **Post a job** doesn't do anything yet.
- `FilterSheet` (the mobile filter drawer) is a stub.
- Clicking **Apply** only changes local UI state. It isn't saved or sent anywhere.
- There are no automated tests yet.

## Changelog

`CHANGES.md` lists the logic bug fixes made so far, as before/after diffs for each file.
