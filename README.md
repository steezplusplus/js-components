## Steez UI

Small, reusable interface components built with HTML, CSS, and JavaScript when
needed. Component source lives in `components/`; the Vite-powered documentation
and demo site lives in `site/`.

The site imports components using the `@components` alias. Component styles are
available individually or through `components/index.css`, which establishes
the library's cascade-layer order and imports its shared reset and design
tokens.

## Available commands

| Command                | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the local development server.                |
| `npm run build`        | Create a production build in the `dist` directory. |
| `npm run preview`      | Serve the production build locally.                |
| `npm run lint`         | Check the project for linting errors with ESLint.  |
| `npm run format`       | Format project files with Prettier.                |
| `npm run format:check` | Check project files for formatting differences.    |
