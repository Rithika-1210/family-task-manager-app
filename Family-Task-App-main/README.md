# Family Task Assistant (React + Tailwind)

A modern, minimal, responsive, and family-friendly UI for a Family Task Management Web and Mobile App. Built with React, Vite, Tailwind CSS, and Heroicons. Includes the following screens:

- Dashboard (tasks assigned to you, and tasks you've assigned)
- Task Assignment Form
- Reminders
- Income/Expense Tracker (with charts)
- Meal Planner
- Auth (Login/Register)

## Quick Start

Prerequisites: Node 18+

```bash
# install dependencies
npm install

# start dev server
npm run dev

# build for production
npm run build

# preview built app
npm run preview
```

Open the URL shown in the terminal (typically http://localhost:5173).

## Project Structure

```
Family Task App/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ src/
│  ├─ main.jsx
│  ├─ index.css
│  ├─ App.jsx
│  ├─ assets/logo.svg
│  ├─ components/
│  │  ├─ ResponsiveShell.jsx
│  │  ├─ Sidebar.jsx
│  │  ├─ Topbar.jsx
│  │  ├─ Toggle.jsx
│  │  ├─ StatCard.jsx
│  │  └─ ChartCard.jsx
│  ├─ pages/
│  │  ├─ Dashboard.jsx
│  │  ├─ TasksAssign.jsx
│  │  ├─ Reminders.jsx
│  │  ├─ Finance.jsx
│  │  ├─ Meals.jsx
│  │  └─ Auth.jsx
│  └─ data/mock.js
```

## Design & Responsiveness

- Uses Tailwind responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) across layouts.
- Mobile: off-canvas sidebar with a sticky top bar (`src/components/ResponsiveShell.jsx`).
- Desktop: persistent sidebar and secondary topbar.
- Cards use soft shadows, rounded corners, and neutral/pastel tones.
- Inter font via Google Fonts.
- Heroicons (`@heroicons/react`) used for clean, accessible icons.

## Notes

- All data is mock/demo in `src/data/mock.js`.
- Forms submit with `alert()` to demonstrate UX (replace with real handlers).
- Charts provided via `react-chartjs-2` and `chart.js` in `src/components/ChartCard.jsx`.
- Accessibility: buttons have labels, toggles use `role="switch"` and `aria-checked`.

## Customization Ideas

- Wire up state management and persistence (e.g., Redux, Zustand, or server APIs).
- Add authentication providers and protected routes for `/`.
- Expand calendar to a real date grid and integrate a scheduler.
- Connect finance forms to a database and chart actual data.
- Add drag-and-drop task ordering.
