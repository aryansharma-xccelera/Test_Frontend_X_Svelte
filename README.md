# concurrent-test-1

A focused todo list application for creating tasks, tracking completion, and removing tasks no longer needed. Todo data persists locally between page reloads while mock mode is enabled.

## Tech stack
React + TypeScript, Vite, Tailwind CSS, React Router, axios.

## Getting started
```
npm install --legacy-peer-deps
cp .env.example .env
npm run dev
```
Then open http://localhost:35083

## Environment variables
See .env.example. VITE_API_URL is optional — every entity runs on local mock data (USE_MOCK = true in src/data/store.ts) until it's set and each entity's flag is flipped to false.

## Project structure
src/api — Shared axios client and real-API error handling.
src/components — App shell, navigation, dialogs, and reusable todo UI.
src/data — Typed seed data and the localStorage-backed todo store.
src/pages — Todo list, task creation, and fallback screens.
src/routes — Browser router configuration.
src/types — Shared TypeScript entity definitions.
src/validation — Reusable todo form validation.
