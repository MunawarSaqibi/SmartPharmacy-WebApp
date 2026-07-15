# SmartPharmacy Web App (Local)

Simple single-page React application scaffold for the Smart Pharmacy inventory monitoring UI.

What I added
- Client-side routing with `react-router-dom`.
- Pages: `Login`, `Dashboard`, `Medicines` (with dynamic `/medicines/:id`), `Inventory`, `Expiry`, `Billing`, `Reports`.
- `Sidebar` and `Header` layout with responsive CSS.
- Sample data in `src/utils/sampleData.js` for quick testing.

Run locally
1. Install dependencies:

```bash
npm install
```

2. Start the dev server (Parcel is configured):

```bash
npm start
```

3. Open `http://localhost:1234` (Parcel default) and you should see the login page. Navigate to `/dashboard` after login or directly open `/medicines` to view the list.

Notes
- This is a UI scaffold using static sample data for demonstration. Connect `onLogin` in `src/components/Login.jsx` to your auth backend to enable real authentication.
- Run `npm install react-router-dom` if your package manager didn't automatically do it.

Files of interest
- `src/App.jsx` — router and route definitions
- `src/AppLayout.jsx` — sidebar + header + outlet
- `src/components/*` — pages and layout components
- `main.css` — global styles used across the app

If you'd like, I can:
- Wire `onLogin` to a simple local auth mock and persist session to `localStorage`.
- Implement CRUD for medicines using `localStorage` as a simple backend.
