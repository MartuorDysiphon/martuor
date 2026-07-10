# Martuor — React rebuild

This is a 1:1 React conversion of the original single-file Martuor HTML/CSS/JS app.
The UI, layout, colors, copy, and behavior are preserved — it's just now built with
React, React Router, and CSS Modules instead of a giant inline `<script>`.

## Structure

```
src/
  index.js                  entry point (CRA convention)
  App.jsx / App.module.css layout shell (sidebar + routed page + bottom nav)
  context/
    AppDataContext.jsx     all app state + actions (documents, cards, trips, etc.)
    ModalContext.jsx       tracks which modal is open + its payload
  data/
    constants.js           banks, FX rates, icon-name helpers
    initialData.js         seed data (same numbers as the original demo)
    iconMap.jsx            kebab-case icon name -> lucide-react component
  styles/
    globals.css             design tokens + shared primitives (buttons, cards,
                             tables, forms, badges, etc.) used across every page
  components/
    Sidebar/, BottomNav/, Modal/, ToastContainer/, BankCard/, RouteBlur/
    modals/                 one folder per modal (23 total), each with its own
                             <Name>.jsx + <Name>.module.css
  pages/
    Dashboard/, Identity/, Travel/, Finance/, Housing/, Work/,
    Education/, Services/, Ecosystem/
      each page = its own folder with Page.jsx + Page.module.css
```

Every page/component folder follows the same pattern: `ComponentName.jsx` +
`ComponentName.module.css`. Layout that's unique to a component lives in its
module CSS; shared visual primitives (buttons, cards, badges, tables, forms,
empty states, etc.) live once in `src/styles/globals.css` so the whole app
stays visually consistent, exactly like the original stylesheet's
"primitives" section.

## Running it

This project was set up with `create-react-app` (react-scripts), not Vite.

```bash
npm install
npm start
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
```

This outputs a static build to `build/` that you can deploy anywhere.

## Notes

- All data lives in memory (`AppDataContext`) and resets on page reload —
  same as the original, which kept everything in a single in-memory
  `AppData` object.
- Routing uses React Router (`/`, `/identity`, `/travel`, `/finance`,
  `/housing`, `/work`, `/education`, `/services`, `/ecosystem`) instead of
  the original hash-based `#page` router, so the sidebar/bottom-nav links
  are now real routes.
- Icons use `lucide-react` (the React version of the same Lucide icon set
  the original used via CDN).
