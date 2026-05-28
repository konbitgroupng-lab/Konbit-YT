# Design Agency Income Scale

A premium landing page and AI-powered income scaling tool for design agencies. Powered by **Claude AI** (Anthropic).

## Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env.local` and fill in your key:
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```

3. **Run in development**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
# Build for production
npm run build

# Start the production server
npm start
```

The build outputs a `dist/` folder with the frontend bundle and a compiled `dist/server.cjs` for the Node server.

### Deploying to Cloud Run / Railway / Render

Set the `ANTHROPIC_API_KEY` environment variable in your hosting provider's secrets panel. The server listens on `0.0.0.0:3000` by default.

## How it works

- The Express server exposes `POST /api/scale-strategy`
- It calls the Anthropic Messages API with Claude's tool-use feature to enforce a strict JSON output schema
- The React frontend sends agency metrics and renders the returned strategy blueprint — no frontend logic changes needed when switching AI providers
