# Repository Guidelines

## Project Structure & Module Organization

This repository is a React 19, TypeScript, and Vite frontend. Application code lives in `src/`: `main.tsx` mounts the app, `App.tsx` defines the top-level layout, and `index.css` contains Tailwind theme and global styles. Place feature components in `src/components/` and reusable shadcn-style primitives in `src/components/ui/`. Shared helpers belong in `src/lib/`; use the `@/` alias for imports from `src` (for example, `@/lib/utils`). Store bundled images in `src/assets/` and files served unchanged in `public/`.

## Build, Test, and Development Commands

- `npm install` installs the locked dependencies from `package-lock.json`.
- `npm run dev` starts Vite with hot module replacement for local development.
- `npm run build` runs TypeScript project checks and creates the production bundle in `dist/`.
- `npm run lint` checks all TypeScript and TSX files with ESLint.
- `npm run preview` serves the production build locally for final verification.

Run lint and build before submitting changes.

## Coding Style & Naming Conventions

Use TypeScript and functional React components. Follow the existing style: two-space indentation, semicolons, double-quoted imports, and Tailwind utility classes for styling. Name exported components in PascalCase (`Login`, `Button`), component files in lowercase (`login.tsx`, `button.tsx`), and functions or variables in camelCase. Keep UI primitives generic; place feature-specific behavior in feature components. TypeScript rejects unused locals and parameters, and ESLint enforces React Hooks and Vite refresh rules.

## Testing Guidelines

No automated test framework or coverage threshold is configured yet. For every change, run `npm run lint` and `npm run build`, then exercise the affected flow with `npm run dev`. Check responsive layouts and keyboard interaction for UI work. If tests are introduced, colocate them as `*.test.ts` or `*.test.tsx` beside the code they cover and add the test command to `package.json`.

## Commit & Pull Request Guidelines

Recent commits use short, imperative summaries such as `Create modern login experience`. Keep each commit focused and describe the user-visible outcome. Pull requests should include a concise summary, validation steps, and linked issues when applicable. Add before/after screenshots for visual changes and call out new dependencies or configuration changes.
