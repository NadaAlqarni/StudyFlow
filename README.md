# StudyFlow — Student Task Manager

A responsive student planner built with vanilla HTML, CSS and JavaScript. No framework, account, API key or installation is needed.

## Run locally

1. Extract the ZIP file.
2. Open `index.html` in a modern browser (Chrome, Edge or Firefox).
3. Select **New task** to create your first assignment.

For a local HTTP server, optionally run `python -m http.server 8000` in this folder and open `http://localhost:8000`.

## Features

- Create, edit and delete tasks, with a deletion confirmation.
- Mark tasks as completed or in progress.
- Set optional deadlines and identify overdue assignments.
- Categorize by subject and filter by subject or status.
- View live task counts.
- Switch between dark and light themes.
- Save tasks and theme preferences locally using browser localStorage.
- Responsive layout for desktop and mobile.

## Project structure

- `index.html` — page structure and forms
- `style.css` — responsive styling and themes
- `script.js` — task management, filtering and persistence
- `README.md` — setup and documentation

## Notes

Data is stored in the current browser, not on a server. Clearing browser storage can remove tasks. Local file storage behavior varies by browser; use the optional HTTP server if persistence does not work. There is no cross-device synchronization or login.

## Development attribution

This version was generated with Grok Build Agents.