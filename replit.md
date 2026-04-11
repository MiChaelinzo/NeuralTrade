# NeuralTrade — AI Trading Agent

## Overview

Full-stack autonomous AI trading agent dashboard for the Kraken + ERC-8004 hackathon. Built with React (Vite) frontend and Express API backend.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite, TailwindCSS, shadcn/ui, Recharts, Wouter routing
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Application Features

### Trading Dashboard
- Mission Control overview: total PnL, win rate, active risk, reputation score
- Cumulative PnL chart (1D/7D/30D) with Recharts AreaChart
- Live market tickers (auto-refresh every 10s) for XBT/USD, ETH/USD, SOL/USD
- Recent activity feed with trade events, signals, alerts

### Trade History (`/trades`)
- Filterable trade table by pair and status
- EIP-712 trade intent hashes per trade
- PnL tracking per trade

### Open Positions (`/positions`)
- Live unrealized PnL with entry price, current price, P&L %
- Stop loss / take profit levels
- Close position button

### Market Intelligence (`/market`)
- Live prices for all configured pairs (bid/ask/volume/24h range)
- AI-generated market analysis with bullish/bearish/neutral sentiment
- Signal feed with RSI, MACD, Bollinger Bands, EMA Cross indicators

### Risk Management (`/risk`)
- Risk score gauge and circuit breaker status
- Sharpe ratio, drawdown, win rate, profit factor, exposure metrics
- Editable risk limits (daily loss, max drawdown, leverage, etc.)

### Agent Configuration (`/agent`)
- Start/stop the trading agent
- Strategy selection: momentum, mean reversion, trend following, scalping
- Trading pair selection, AI model selection (GPT-4o, Claude, Gemini)
- Kraken API key input, max position size, trade frequency
- Auto-trade toggle

### ERC-8004 Reputation (`/reputation`)
- Agent DID identity, ERC-721 token ID, registry address
- Reputation scores: PnL, risk, validation, consistency
- Leaderboard rank
- EIP-712 validation attestations list

## Hackathon Compliance

- **Kraken Challenge**: Agent config page accepts Kraken API key, trade execution generates EIP-712 intent hashes
- **ERC-8004 Challenge**: Full identity registry, reputation scoring, attestation tracking for trade intents, risk checks, strategy checkpoints, PnL reports

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/trading-agent run dev` — run frontend locally

## API Routes

All routes at `/api/`:
- `GET /healthz` — health check
- `GET/PATCH /agent/config` — agent configuration
- `GET /agent/status` — runtime status
- `POST /agent/start`, `POST /agent/stop` — agent control
- `GET /market/tickers`, `GET /market/analysis`, `GET /market/signals` — market data
- `GET/POST /trades`, `GET /trades/:id` — trade management
- `GET /positions`, `POST /positions/:id/close` — positions
- `GET /risk/metrics`, `GET/PATCH /risk/limits` — risk management
- `GET /reputation/identity`, `GET /reputation/score`, `GET /reputation/attestations` — ERC-8004
- `GET /dashboard/summary`, `GET /dashboard/pnl-history`, `GET /dashboard/activity` — dashboard

## Database Tables

- `agent_config` — strategy, trading pairs, AI model settings
- `trades` — trade history with EIP-712 hashes
- `positions` — open positions
- `risk_limits` — configurable risk parameters
- `attestations` — ERC-8004 validation attestations
- `activity_events` — audit log / activity feed
