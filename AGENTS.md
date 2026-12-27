# Championship frontend

Read `.github/copilot-instructions.md` for the existing frontend conventions. Keep that file as the shared reference for Copilot and Codex.

## Project conventions

- Use Vue 3 with TypeScript, `<script setup lang="ts">`, and Quasar components.
- Organize features under `src/modules/` with descriptive file names for pages, components, services, and composables.
- Keep API calls in services using the shared Axios client from `src/boot/axios.ts`.
- Put business logic and query mutations in composables. Keep local UI state in components.
- Use TanStack Query for server data and Pinia when shared client state is needed.
- Type API requests, responses, and component props. Avoid `any`.
- Use `src/platform/tools/utils/` for shared utilities and `src/platform/tools/validations/` for shared validation helpers.
- Use the shared notification utilities and the Axios interceptor for errors.
- Prefer responsive Quasar classes. Put custom styles in `src/css/app.scss`.
- Use descriptive names and lazy imports for routed pages. Avoid barrel `index.ts` files.
