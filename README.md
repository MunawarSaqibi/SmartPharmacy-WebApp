# SmartPharmacy Web App (Local)

Lightweight single-page React UI for managing pharmacy inventory, billing, and reports.

Overview
- Client-side routing with `react-router-dom`.
- Pages: `Login`, `Dashboard`, `Medicines`, `MedicineDetail`, `Inventory`, `Expiry`, `Billing`, `Reports`.
- Layout components: `Header`, `Sidebar`, and responsive CSS.
- Sample data in `src/utils/sampleData.js` for quick testing.

Prerequisites
- Node.js (16+) and npm or an equivalent package manager.

Install

```bash
npm install
```

Run (development)

```bash
npm start
```

This runs Parcel and serves the app at `http://localhost:1234` by default.

Build (production)

```bash
npm run build
```

Available scripts
- `npm start` — start dev server (`parcel index.html`)
- `npm run build` — build production bundle (`parcel build index.html`)

Notes
- The current project uses static sample data. To enable authentication or persistence, connect the front-end to a backend API (see `src/utils/api.js`).
- `src/components/Login.jsx` contains the `onLogin` handler you can wire to an auth endpoint or a local mock.

Files of interest
- [src/App.jsx](src/App.jsx) — router and route definitions
- [src/AppLayout.jsx](src/AppLayout.jsx) — layout wrapper (sidebar + header)
- [src/components](src/components) — pages and UI components
- [main.css](main.css) — global styles

If you want, I can:
- Add a local auth mock and persist sessions to `localStorage`.
- Implement CRUD for medicines using `localStorage` or a small Express backend.
