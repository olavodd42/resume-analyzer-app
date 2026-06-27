# Resume Analyzer

AI-powered resume analyzer that extracts text from PDF resumes and provides structured feedback using Claude — including a quality score, strengths, gaps, recommended keywords, and a top improvement suggestion.

## Tech Stack

- **Runtime:** Node.js + TypeScript (strict mode)
- **Backend:** Fastify 5, @fastify/multipart, @fastify/static
- **PDF Parsing:** pdf-parse
- **AI:** @anthropic-ai/sdk (claude-sonnet-4-6)
- **Frontend:** Vanilla HTML/CSS/JS (no build step)

## Setup

1. Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd resume-analyzer
npm install
```

2. Create a `.env` file from the example and add your Anthropic API key:

```bash
cp .env.example .env
# Edit .env and set ANTHROPIC_API_KEY
```

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |

## Screenshots

<!-- Add screenshots here -->

## Deploy on Railway

1. Push your code to a GitHub repository.
2. Connect the repository on [Railway](https://railway.app) and add the `ANTHROPIC_API_KEY` environment variable.
3. Railway auto-detects the Node.js project — set the start command to `npm run build && npm start`.
