# Sales Dashboard

A responsive sales analytics dashboard built with React and Vite, featuring a full-page data table powered by a live public API.

---

## Table of Contents

- [Project Setup](#project-setup)
- [Project Structure](#project-structure)
- [Features Implemented](#features-implemented)
  - [Part 1 — Dashboard UI](#part-1--dashboard-ui)
  - [Part 2 — API Integration & Data Table](#part-2--api-integration--data-table)
- [Assumptions & Decisions](#assumptions--decisions)

---

## Project Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later (bundled with Node.js)

### Installation

```bash
# 1. Clone or download the repository
git clone <repo-url>
cd sales-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with hot module replacement |
| `npm run build` | Build for production (output in `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Project Structure

```
sales-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CustomerSatisfaction.jsx  # Line chart widget
│   │   ├── Dashboard.jsx             # Main layout for the dashboard page
│   │   ├── Header.jsx                # Top bar (search, language, user avatar)
│   │   ├── Sidebar.jsx               # Navigation sidebar
│   │   ├── SalesMap.jsx              # World map choropleth widget
│   │   ├── TargetVsReality.jsx       # Grouped bar chart widget
│   │   ├── TodaysSales.jsx           # KPI stat cards row
│   │   ├── TopProducts.jsx           # Products table widget
│   │   ├── TotalRevenue.jsx          # Revenue bar chart widget
│   │   ├── UsersTable.jsx            # API-driven users data table (Part 2)
│   │   ├── VisitorInsights.jsx       # Multi-line visitor chart widget
│   │   └── VolumeServiceLevel.jsx    # Grouped bar chart widget
│   ├── App.jsx                       # Root component — page routing state
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## Features Implemented

### Part 1 — Dashboard UI

A pixel-accurate recreation of a sales analytics dashboard layout.

**Layout**
- Fixed sidebar navigation with logo, nav links, and a promotional card
- Sticky header with a search bar, language selector, notification bell, and user avatar
- Three-row widget grid that fills the remaining viewport width

**Widgets**

| Widget | Chart type | Library |
|---|---|---|
| Today's Sales | KPI stat cards | — |
| Visitor Insights | Multi-line area chart | Recharts |
| Total Revenue | Grouped bar chart | Recharts |
| Customer Satisfaction | Line chart with dots | Recharts |
| Target vs Reality | Grouped bar chart | Recharts |
| Top Products | Static table with progress bars | — |
| Sales Mapping by Country | SVG world map | react-simple-maps |
| Volume vs Service Level | Grouped bar chart | Recharts |

**Sidebar navigation** — clicking "Dashboard" or "Users" switches the active page view; all other nav items are present but not yet wired to pages (see [Assumptions](#assumptions--decisions)).

---

### Part 2 — API Integration & Data Table

Accessible by clicking **Users** in the sidebar.

**Data source**
```
GET https://jsonplaceholder.typicode.com/users
```

**Columns displayed**

| Column | API field |
|---|---|
| Name | `user.name` |
| Email | `user.email` |
| Company | `user.company.name` |
| City | `user.address.city` |

**Functional features**

- **Live search** — filters rows by name or email on every keystroke; case-insensitive
- **Sort by name** — clicking the Name column header cycles through three states: A→Z, Z→A, and original API order; the current direction is shown with a chevron icon
- **Filter by city** — a dropdown auto-populated with every unique city from the response; selecting one narrows the table instantly; resets to "All cities" clears the filter
- **Result count** — a line below the table shows "Showing X of Y users" so the user always knows how many rows are hidden by active filters

**State handling**

| State | Behaviour |
|---|---|
| Loading | Spinner centered in the table card while the fetch is in-flight |
| Error | Red error message with the HTTP status text if the request fails or the server returns a non-2xx response |
| Empty results | "No users match your filters." message inside the table body when search/filter combination returns zero rows |

---

## Assumptions & Decisions

**State-based routing instead of React Router**
The project has no routing library installed. Rather than introduce React Router for two pages, a single `activePage` state string in `App.jsx` drives which view renders. This keeps the dependency footprint small and is straightforward to replace with a router if the project grows.

**Unused sidebar items are not wired to pages**
Items like Leaderboard, Order, Products, etc. exist in the sidebar as visual placeholders matching the original design. Only Dashboard and Users navigate to real pages. Clicking the others does nothing, which is intentional — building stub pages would have been out of scope.

**Fetch API instead of Axios**
The native `fetch` API covers everything needed here (a single GET request, JSON parsing, error detection via `res.ok`). Adding Axios would be an unnecessary dependency for a task of this scope.

**Sort state cycles through null → asc → desc → null**
Three-state sorting (unsorted, ascending, descending) preserves the original API order as a valid option. This is a common UX pattern that lets users "undo" a sort without reloading the page.

**City dropdown options are derived from the API response**
The city list is built dynamically from the fetched data rather than being hardcoded. This means the filter always reflects exactly the cities present in the current response.

**AbortController not used; cancelled flag used instead**
The fetch effect uses a `cancelled` boolean flag to ignore stale responses if the component unmounts before the request completes. This avoids a React state-update-on-unmounted-component warning without needing to polyfill or reason about `AbortController` signal propagation.

**All data is static on the Dashboard**
The dashboard widgets use hardcoded data arrays. The task description specifies the API integration only for the Users table, so no additional API calls were made for chart data.
