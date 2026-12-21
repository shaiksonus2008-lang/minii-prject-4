# React Notes App

A responsive note-taking application built with React.js for Week 04 Mini Project.

## Features

- Create, edit, view, and delete notes
- Search titles and note content
- Create and filter by categories
- Creation and update timestamps
- Automatic local storage persistence
- Responsive card layout for mobile and desktop

## Technologies

- React.js
- JSX and functional components
- React Hooks (`useState`, `useEffect`, `useMemo`)
- JavaScript ES6+
- CSS3
- Vite

## Project Structure

- `src/components/` – reusable notes components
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
