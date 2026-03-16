# Bidar Wedding Venue & Marriage Planner Web App

This project is a simple front-end web app inspired by wedding venue listing experiences like WedMeGood, customized for **Bidar city**.

## Features
- Browse function halls in Bidar
- Filter by hall name/locality, minimum capacity, maximum budget, and venue type
- View booking criteria for each hall:
  - advance payment policy
  - required documents
  - cancellation policy
  - booking timing
- Wedding accessories checklist for bride, groom, ceremony, and logistics
- Marriage event timeline planner

## Run locally
Open `index.html` directly in browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files
- `index.html` – app structure
- `styles.css` – UI styling
- `app.js` – data + filtering + rendering logic

## If interface is not visible
- Make sure you open `index.html` (not `README.md`).
- Best option: run a local server and open the URL in browser:

```bash
python3 -m http.server 8000
```

Then go to `http://localhost:8000/index.html`.
- If filters return no venues, increase budget or reduce minimum capacity.
