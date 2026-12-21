# React To-Do App

A responsive task manager built with React.js for Week 04 Mini Project.

## Features

- Add, edit, delete, and complete tasks
- Pending and completed status indicators
- All, Pending, and Completed filters
- Optional due dates
- Automatic local storage persistence
- Responsive mobile and desktop interface

## Technologies

- React.js
- JSX and functional components
- React Hooks (`useState`, `useEffect`, `useMemo`)
- JavaScript ES6+
- CSS3
- Vite

## Project Structure

- `src/components/` – reusable task components
- `src/App.jsx` – application state and behavior
- `src/main.jsx` – React entry point
- `src/styles.css` – responsive styling

## Setup

### Go Live / Live Server

Open `index.html` in VS Code and select **Go Live**. The root entry uses the
pre-built files in `dist/`, so no React compilation or terminal server is needed.

### Vite development server

```bash
npm install
npm run dev
```

Open the URL shown by Vite. To create a production build:

```bash
npm run build
```
