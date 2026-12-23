# CensusMitra AI — Digital Census 2027

An intelligent, multilingual web portal built for India's Digital Census 2027. It combines a general-purpose AI assistant (with voice-to-text input), digital self-enumeration guidance, verified State/UT schedules, fact-checking & privacy assurance, and interactive demographic analytics.

**Live Demo:** https://census-mitra-ai.vercel.app

## Features

- **Dynamic AI Chat Assistant**: Answers both Census 2027 questions and general topics (science, math, coding, travel, daily Q&A) with markdown formatting, optional interactive charts for data queries, and topic-relevant follow-up suggestions.
- **Voice-to-Text Input & TTS**: Record spoken questions directly in the chat composer with a live audio level indicator and automatic stop on silence (2.2s after speech ends, or 6s if no voice is detected), transcribed server-side via Gemini (`gemini-3.5-transcribe`), plus optional text-to-speech (`gemini-3.1-flash-tts-preview`).
- **Full Dashboard Localization**: Switch languages from the top bar and apply translations across the dashboard and AI replies (even when typing in English). Supports English, Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam, Punjabi, Odia, and Assamese.
- **Fact-Check & Privacy Shield**: Verify Census 2027 rumors or general forwards with color-coded verdict badges (`TRUE` / `FALSE` / `MISLEADING` / `UNVERIFIED`), clean markdown rendering, copy/retry actions, sample claims, and searchable/filterable myth-buster cards backed by Section 15 of the Census Act, 1948.
- **Digital Self-Enumeration Portal**: Step-by-step guided workflow for household enumeration with validation, draft reset, and Reference ID / QR preview.
- **State & UT Schedules Explorer**: Browse and filter active Phase 1 and Phase 2 timelines, self-enumeration windows, and helpline details.
- **Demographic Analytics & Charts**: Interactive visualizations built with Recharts for population, literacy, and housing insights.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide React, Motion, Recharts
- **Backend**: Express (`server.ts` for standalone hosting, `api/index.ts` for Vercel serverless functions)
- **AI**: `@google/genai` Interactions API (server-side only; `gemini-3.5-flash-lite` primary with `gemini-helium` fallback and per-model quota cooldown, `gemini-3.5-transcribe` on `v1beta` for audio transcription, and `gemini-3.1-flash-tts-preview` for TTS)
- **Testing**: Vitest

## Project Structure

```text
├── api/
│   └── index.ts                 # Vercel serverless Express entry point (ESM imports)
├── public/                      # Static assets (favicon)
├── src/
│   ├── components/              # UI modules (Chat, Fact-Check, Schedules, Portal, Analytics)
│   ├── data/censusData.ts       # State schedules, myth-buster DB, and demographic stats
│   ├── i18n/translations.ts     # UI localization strings
│   ├── server/
│   │   ├── apiRouter.ts         # Shared route handlers for dev, Node, and Vercel
│   │   └── geminiService.ts     # Gemini chat, transcription, TTS, and quota fallback logic
│   ├── tests/                   # Vitest unit & validation test suites
│   └── utils/                   # Security sanitization and validation helpers
├── server.ts                    # Standalone Express server (production Node host)
├── vercel.json                  # Vercel build and routing configuration
└── vite.config.ts               # Vite config with /api/* dev middleware
```

## Environment Variables

Create a `.env` file locally (see `.env.example`) and configure these variables in your hosting dashboard:

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes | Server-side API key used by `/api/chat`, `/api/transcribe`, and `/api/tts`. |
| `APP_URL` | No | Public URL of the deployed application. |
| `PORT` | No | Port for `server.ts` standalone mode (defaults to `3000`). |

> Never expose `GEMINI_API_KEY` in client-side code or prefix it with `VITE_`.

## Local Development

```bash
# Install dependencies
npm install

# Start the development server (port 3000 with /api/* middleware)
npm run dev
```

> **Voice Input Note:** Browsers require a secure context (`https://`, `http://localhost`, or `http://127.0.0.1`) for microphone access. If port `3000` is occupied by another process, run on a free port:
> ```bash
> npx vite --port=3001 --host=0.0.0.0
> ```
> and open `http://localhost:3001/`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 with integrated `/api/*` routes |
| `npm run build` | Build the production frontend bundle into `dist/` |
| `npm start` | Run the standalone Express server (`server.ts`) serving `dist/` and `/api/*` |
| `npm run lint` | Run TypeScript type checks (`tsc --noEmit`) |
| `npm test` | Run Vitest test suites |

## API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check |
| `POST` | `/api/chat` | Dynamic AI chat and fact-check verifier (`{ message, history, language }`) |
| `POST` | `/api/transcribe` | Speech-to-text audio transcription (`{ audioData, mimeType, language }`) |
| `POST` | `/api/myth-check` | Search and filter verified myth-buster entries (`{ query, category }`) |
| `GET` | `/api/schedules` | Retrieve State/UT schedules (`?state=&region=&type=`) |
| `GET` | `/api/stats` | Retrieve demographic summary data |
| `POST` | `/api/tts` | Optional text-to-speech audio generation (`{ text, voiceName }`) |

## Deploying to Vercel

This repository includes `vercel.json` and `api/index.ts` (using explicit `.js` ESM relative imports required by Node runtime on Vercel), so Vercel automatically builds the Vite frontend into `dist/` and routes all `/api/*` requests to the serverless Express handler (`maxDuration: 60`).

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel** (or run `npx vercel --prod`).
3. Open **Project Settings → Environment Variables** and add `GEMINI_API_KEY`.
4. Click **Deploy**.
