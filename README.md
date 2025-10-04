# MISSU Burn Bot

A full-stack Solana burn tracker and dashboard built with Bun, Next.js, Express, Supabase, Helius, and Birdeye.

## Setup

1. Copy `.env.example` to `.env` and fill in your keys.
2. In Supabase SQL editor, run `backend/src/schemas/supabase.sql` to create tables.

## Run

```bash
# Start both frontend and backend
cp .env.example .env
docker compose up
```
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend:  [http://localhost:5000/api/health](http://localhost:5000/api/health)

## Register Helius Webhook

Use your Codespaces/Vercel/Render public URL:
- Endpoint: `POST {BACKEND_URL}/api/helius`
- Filters: program = **Token Program** and **Token-2022**, instruction = **Burn**.
- Secret: `HELIUS_WEBHOOK_SECRET` (same as in `.env`).

Sample registration (replace URL and secret):
```bash
curl -X POST https://your-backend-url/api/helius \
  -H 'x-webhook-secret: YOUR_HELIUS_WEBHOOK_SECRET' \
  -H 'Content-Type: application/json' \
  -d '{"transactions":[]}'
```

## Test Locally

- Use Helius test payload (sample burn) to `POST /api/helius`; expect a row in `burns` and aggregates updated.

## Safety

- You are burning your own tokens; irreversible.

## Acceptance Criteria

1. `docker compose up` starts two services; `/api/health` returns `{status:"ok"}`.
2. Visiting `/` shows “MISSU Burn Bot” dashboard with cards + tables (even if empty).
3. Connect Phantom/Backpack works; **Dopel Wallet** displays if present (Wallet Standard).
4. Burn flow:
	- Enter mint + amount → tx sends a **Burn** instruction → success toast + explorer link.
	- When webhook fires, dashboard updates with new burn and % burned.
5. `GET /api/tokens` returns tokens with `percent_burned` computed as:
	```
	percent_burned = total_burned / (total_burned + current_supply) * 100
	```
6. USD values appear for burns when `BIRDEYE_API_KEY` is provided.