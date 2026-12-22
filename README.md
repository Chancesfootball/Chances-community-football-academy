# Chances Community Football Academy

Public website and interest forms for free scholarship places and free weekly football training for 12–16s in Sydenham, Penge and surrounding areas, South East London.

## What this site does

- Mobile-first public pages covering the programme and FAQs
- Player / parent interest form
- Referrer form
- Supporter / sponsor form, including £100 kit, £240 scholarship for a 3-month block, and £1,500 pitch hire packages
- Volunteer coach / support staff form
- SQLite persistence for every submission
- Optional email alerts for every new enquiry
- UK GDPR privacy notice at `/privacy`
- Private guardian registration form at `/guardian-registration` (not linked from public pages)
- Private player code of conduct at `/code-of-conduct` (not linked from public pages)
- Private player start form at `/player-start` (not linked from public pages)
- Private player end form at `/player-end` (not linked from public pages)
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
| `DATABASE_PATH` | Optional SQLite path. Defaults to `./data/chances.db`. On Render use `/var/data/chances.db` |
| `SITE_URL` | Public site URL. Defaults to `https://chancesacademy.co.uk` |
| `CONTACT_EMAIL` | Privacy contact address. Defaults to `hello@chancesacademy.co.uk` |
| `NOTIFY_EMAIL` | Where enquiry alerts are sent |
| `FROM_EMAIL` | Sender for enquiry alerts. Defaults to `Chances Academy <hello@chancesacademy.co.uk>` |
| `RESEND_API_KEY` | Resend API key for enquiry alerts |
| `SMTP_HOST` | Optional SMTP host if Resend is not used |
| `SMTP_PORT` | Optional SMTP port. Defaults to `587` |
| `SMTP_USER` | Optional SMTP username |
| `SMTP_PASS` | Optional SMTP password |

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm start` — run the production server on `0.0.0.0` and `PORT` (defaults to 3000)

## Render

Use the Node runtime.

- Build command: `npm ci && npm run build`
- Start command: `npm start`
- Health check path: `/`

Set `ADMIN_PASSWORD` and `SESSION_SECRET` in the Render dashboard. Attach a persistent disk and set `DATABASE_PATH=/var/data/chances.db` so enquiries survive redeploys. Add `NOTIFY_EMAIL` and `RESEND_API_KEY` when email alerts are ready. If those are unset, forms still save and the site keeps working.

Public form `POST` endpoints stay open. Listing, updating or exporting submissions requires a valid admin session.
