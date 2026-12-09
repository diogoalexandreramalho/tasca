# Tasca

A voice agent that takes table bookings for **Tasca Tagarela**, a fictional restaurant in Lisbon, plus an admin dashboard the restaurant staff use. Customers talk to the agent on the restaurant's website in order to book tables and cancel bookings. The restaurant staff use the admin dashboard to check the bookings and calls made by customers.

## Try it

- **Website:** [tasca-tagarela.netlify.app](https://tasca-tagarela.netlify.app) → **Talk to Tasca** (limited to a few conversations a day, 3 minutes each)
- **Dashboard:** [tasca-tagarela-admin.netlify.app](https://tasca-tagarela-admin.netlify.app) → **Explore as a guest** (read-only for guests)

Book a table on the website, then find the booking and the conversation in the dashboard. The API sleeps when idle, so the first call can take up to a minute to connect.

| Website | Dashboard | A call |
|---|---|---|
| ![The Tasca Tagarela website with the Talk to Tasca button](docs/screenshots/website.webp) | ![The dashboard's day view, bookings grouped by sitting](docs/screenshots/dashboard-day.webp) | ![A call open in the dashboard: summary, booking and conversation](docs/screenshots/dashboard-call.webp) |

## Key features

**Customers**
- Book a table by talking to the agent
- Find or cancel a booking

**Staff**
- Bookings by day and sitting
- Create, cancel and search bookings
- Every call with its outcome, summary and transcript

## How it works

<p align="center">
  <img src="docs/how-it-works.svg" width="680" alt="Customers talk to the ElevenLabs agent from the website; the agent uses the API's tools; the API stores bookings and calls in the database; staff see them in the dashboard.">
</p>

<details>
<summary><b>A booking call, step by step</b></summary>

```mermaid
sequenceDiagram
  actor C as Customer
  participant W as Website
  participant API as API
  participant A as ElevenLabs agent
  participant DB as Database
  actor S as Staff
  C->>W: Clicks "Talk to Tasca"
  W->>API: Asks for a call token
  API-->>W: Single-use token
  W->>A: Starts the voice call
  C->>A: "A table for 4 on Friday at 8pm"
  A->>API: check_availability
  API->>DB: Free tables?
  API-->>A: Free times
  A->>API: create_reservation
  API->>DB: Saves the booking
  A-->>C: "You're booked!"
  A->>API: Call ended: transcript (signed)
  API->>DB: Saves the call, linked to the booking
  S->>API: Opens the dashboard
  API-->>S: Bookings and calls
```

</details>

The agent's prompt, tools and settings are mirrored in [`agent/`](agent/).

## Stack

- **Voice Agent:** ElevenLabs Agents
- **Backend:** Python, FastAPI, SQLAlchemy, Alembic, Postgres
- **Frontend:** 2 apps built with React, TypeScript, Vite, Tailwind
- **Hosting:** Netlify (frontend) → Render (backend) → Neon (db); CI on GitHub Actions

## Run locally

Requires Docker, [uv](https://docs.astral.sh/uv/) and Node 24.

```bash
cp backend/.env.example backend/.env       # then set the admin password hash and JWT secret (see the file)
docker compose up --build                  # Postgres, API (runs migrations) and dashboard
docker compose exec backend env PYTHONPATH=src python -m db.seed   # once: the 15 tables and 4 sittings
```

- Dashboard: http://localhost:5173
- API docs: http://localhost:8000/docs
- Website: `cd website && npm install && npm run dev` → http://localhost:5175 (talking to the agent also needs the ElevenLabs variables in `backend/.env`)

Tests: `cd backend && uv run pytest`, `cd frontend && npm test`, `cd website && npm test`.

## Repo layout

```
agent/      the ElevenLabs agent: prompt, tools, settings
backend/    FastAPI app, booking rules, agent tools, webhook, migrations
frontend/   the staff dashboard
website/    the customer website
```

## Roadmap

- **Add capacity view:** add view to understand seats taken per sitting and free tables for walk-ins
- **Add search calls** by name, similar to bookings
- **UX/UI improvements:** improve navigation layout
- **Add phone number and SMS confirmations:** a real number for the agent, once a Portuguese number is available at Twilio. Not available currently.
- **Conversation tests:** scripted scenarios run against the agent in ElevenLabs
- **Add multi-restaurant capability:** restaurants sign up, staff accounts and agent
