# Zenvix Solution

Premium international EdTech + Career platform (React + Vite frontend and modular Express backend).

## Run locally

```bash
cd frontend
npm install
npm run dev
```

The React/Vite application lives in `frontend/`, and its dependencies are installed in that folder. From the repository root, `npm run dev`, `npm run build`, `npm run preview`, and `npm run lint` still forward to the frontend.

## Backend

The backend follows a route/controller/model/service structure. The public enquiry endpoint stores submissions in MongoDB and sends a confirmation email to the enquirer plus a notification to the configured Zenvix inbox. Both existing enquiry forms continue to update the local admin leads dashboard.

The backend requires Node.js 20.19 or newer.

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Set `MONGO_URI`, optional additional comma-separated `FRONTEND_URL` origins, and mail settings in `backend/.env`. The backend allows the production origins `https://zenvixsolution.com` and `https://www.zenvixsolution.com` plus local Vite development by default. If Node.js cannot resolve MongoDB's SRV record through the system DNS server, set `MONGO_DNS_SERVERS` to a comma-separated DNS server list (for example, `1.1.1.1,1.0.0.1`). Gmail can use `EMAIL_USER` and an account-specific Google App Password as `EMAIL_PASSWORD`, with `MAIL_TO` for the enquiry inbox; other SMTP providers can use `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_TO`. Keep credentials out of source control. In production, frontend API calls default to the same-origin `/api`; set `VITE_API_BASE_URL` only if the backend uses a different public origin.

## What's built so far

- **Architecture** — full component/data/page structure in place (see below).
- **Navbar** — sticky glass navbar, animated dropdowns (Programs / Career / Resources), mobile hamburger menu with accordion submenus.
- **Hero** — full headline/copy/CTAs/trust-indicator layout, plus the signature "career journey dashboard" visual (`ProgressRail` component) with floating status cards.

## Architecture

```text
frontend/  React/Vite pages, components, assets, and browser services
backend/   Express API routes, controllers, MongoDB models, and email services
```

## Frontend structure

```
src/
  components/
    Navbar.jsx
    Logo.jsx
    ProgressRail.jsx   ← signature journey-rail visual, reused across sections
    Hero.jsx
    Programs.jsx
    LearningExperience.jsx
    CareerSupport.jsx
    HowItWorks.jsx
    SuccessStories.jsx
    About.jsx
    Footer.jsx
  data/
    navigation.js
    programs.js
  pages/
    Home.jsx
  App.jsx
  main.jsx
  index.css
```

## Design tokens (tailwind.config.js)

- **Colors** — `paper`/`surface` (light neutrals), `navy` (primary text/dark anchor), `slate` (secondary text), and an accent system: `violet`, `electric` (blue), `cyan`, `emerald` — used across the journey stages (Learn → Build → Prepare → Get Hired) and section icons.
- **Type** — `font-display` (Space Grotesk, headlines/CTAs), `font-body` (Inter, copy/nav), `font-mono` (JetBrains Mono, eyebrows/labels/stage numbers — gives the "dashboard" feel).
- **Signature element** — `ProgressRail`: a stepped rail with a gradient connector line, used in the Hero's dashboard card and intended for reuse in Learning Experience / How It Works so the journey motif stays consistent site-wide.

Light mode only — no dark theme is implemented, per spec.
