# Chances Community Football Academy

Public website and interest forms for free weekly football training for 12–16s in Sydenham and Penge (SE26 / SE20, South East London).

## What this site does

- Mobile-first public pages covering the programme, safeguarding and FAQs
- Player / parent interest form
- Referrer / community partner / supporter form
- SQLite persistence for every submission
- Password-protected `/admin` view with filters and CSV export

## Local setup

```bash
cp .env.example .env
# Set ADMIN_PASSWORD and SESSION_SECRET in .env
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000). Admin is at [http://localhost:3000/admin](http://localhost:3000/admin).

`ADMIN_PASSWORD` is required. If it is missing, `/admin` stays locked and admin APIs refuse access.

## Environment variables

| Name | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `SESSION_SECRET` | Signs the admin session cookie |
| `DATABASE_PATH` | Optional SQLite path. Defaults to `./data/chances.db` |

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm start` — run the production server

Public form `POST` endpoints stay open. Listing, updating or exporting submissions requires a valid admin session.
