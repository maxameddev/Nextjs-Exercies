# Next.js practice

Four App Router exercises in TypeScript. Start at the [homepage](app/page.tsx).

## Local setup

1. Install Node.js 22.12+ and run `npm ci --legacy-peer-deps` in this folder. The flag accommodates the existing ESLint plugin peer ranges.
2. Copy [.env.example](.env.example) to `.env.local` if needed. Set `MONGODB_URI` to your local or Atlas connection string. Set `MONGODB_DB` to a dedicated practice database (default `next_practice`). The driver uses the `todos` collection. Keep credentials private.
3. Run `npm run dev` and visit [localhost:3000](http://localhost:3000). Restart after changing environment variables. The first three exercises work without MongoDB. Products require internet access.

## Exercises

- [1 · Routing](app/exercise-1/page.tsx) at `/exercise-1` links to [notifications](app/%28dashboard%29/notifications/page.tsx), a [dynamic user](app/users/%5Busername%5D/page.tsx), the [optional catch-all blog](app/blog/%5B%5B...slug%5D%5D/page.tsx) and a [JSON endpoint](app/api/users/%5Busername%5D/route.ts). The group name is omitted from `/notifications`.
- [2 · Rendering and Components](app/exercise-2/page.tsx) at `/exercise-2` demonstrates [five products](app/products/page.tsx), a [client counter](app/exercise-2/counter/Counter.tsx), [request time](app/exercise-2/time/page.tsx), [static About Us](app/exercise-2/about/page.tsx) and [three-second streaming](app/exercise-2/streaming/page.tsx).
- [3 · Forms and Server Actions](app/exercise-3/page.tsx) at `/exercise-3` uses [server actions](app/exercise-3/actions.ts) to log a submitted email, check password length and greet a visitor. Use test values. Passwords are never logged or saved.
- [4 · Advanced Todo Application](app/exercise-4/page.tsx) at `/exercise-4` combines [form state and timestamps](app/exercise-4/Board.tsx), [CRUD and bulk actions](app/exercise-4/actions.ts) and [MongoDB queries](app/exercise-4/database.ts). Tasks share one collection without authentication. Use locally.

## Verification

Run `npm run build`, `npx tsc --noEmit` and `npm run lint`. Run `npm start` to inspect production rendering. Refresh the server clock after a second and check that the streaming page shows Loading... first.

With MongoDB connected, add tasks at each priority. Check high-to-low order, edit a title, search for a literal bracket, and filter by status. Select two tasks, mark both complete, reopen them and delete them. Refresh to confirm persistence. Relative times refresh every 15 seconds.
"# Nextjs-Exercies" 
