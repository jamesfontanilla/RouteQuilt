# RouteQuilt

RouteQuilt is a collaborative travel planning workspace for individuals, families, travel creators, and small agencies. The MVP includes a seeded demo, protected workspaces, trip planning, a synced 3D globe boundary, read-only sharing, and server-side integration routes.

## Quick start

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). With no database configured, the app runs in demo mode and the seeded login is:

- Email: `mina@routequilt.app`
- Password: `routequilt`

## PostgreSQL + Prisma

1. Set `DATABASE_URL` and `AUTH_SECRET` in `.env.local`.
2. Run `npm run db:push`.
3. Run `npm run db:seed`.
4. Start the app with `npm run dev`.

The Prisma schema covers users, workspaces, workspace members, trips, destinations, itinerary items, and collaborator invites. The app keeps a safe demo fallback when a database is not available, which makes the UI easy to preview without hiding the production data path.

## Spline

Set `NEXT_PUBLIC_SPLINE_SCENE_URL` to a Spline Viewer scene URL. RouteQuilt lazy-loads the native `<spline-viewer>` only when the URL exists and motion is allowed. Without a URL, it renders a polished CSS/SVG route globe. With reduced motion enabled, it keeps the route visible without auto-animation.

The app broadcasts a `routequilt:destination-highlight` browser event with `{ destinationId }` whenever a destination is selected. In Spline, use a variable or Code API listener to bind that event to the corresponding pin state. The route pins remain keyboard reachable in the fallback view.

## Server integrations

All integrations are proxied through server routes and cached with Next.js `unstable_cache`:

- `GET /api/integrations/weather?lat=35.0116&lon=135.7681`
- `GET /api/integrations/holidays?country=JP&year=2026`
- `GET /api/integrations/currency?from=USD&to=JPY`

The browser never calls the upstream services directly. External API failures return a recoverable error state and the routes send stale-while-revalidate cache headers.

## Verification

```bash
npm run typecheck
npm run build
npm run test:e2e
```
