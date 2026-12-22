# Deployment Guide

## Local production run

```powershell
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
fnm use 24
npm.cmd install
npm.cmd run build
npm.cmd start
```

Open `http://localhost:3000`.

## Vercel settings

- Framework preset: Next.js
- Root directory: `seamora-edit`
- Install command: `npm install`
- Build command: `npm run build`
- Output: managed by Next.js
- Node.js: 24.x
- Environment variables: none required

## Browser data

The application uses versioned browser-local LocalStorage. Independent browser profiles and devices do not share data. No backend, database or real payment provider is required.

## Playwright browser

Set `PLAYWRIGHT_EXECUTABLE_PATH` to an installed Chrome executable only when needed. If unset, Playwright uses its standard configured Chromium. The `npm.cmd run test:e2e` command expects the Next.js server and can start it automatically.
