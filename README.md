# SEAMORA EDIT

An academic, browser-local modest fashion storefront and administration portal.

## Run

```powershell
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
fnm use 24
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Deployment

- Framework: Next.js App Router
- Root directory: `seamora-edit`
- Install command: `npm install`
- Build command: `npm run build`
- Start command: `npm start`
- Required environment variables: none
- Browser data: versioned LocalStorage; no backend or payment provider is required

For Vercel, use Node.js 24 and the default managed Next.js output settings. Do not publish or deploy until the user explicitly authorizes it.

## Demonstration credentials

- Customer: `demo@seamora.pk`, with any password of at least 6 characters.
- Administrator: `admin@seamora.pk`, with any password of at least 6 characters.
- Coupon: `SEAMORA10`.

Authentication and payments are demonstrations only. Data persists in browser LocalStorage and is not shared across devices or browser profiles.

## Product image management

Add and Edit Product forms support drag-and-drop or Browse Files uploads, up to four JPG/JPEG/PNG/WebP images, 5 MB original-file limits, local compression, previews, primary image selection, replacement and reordering. Existing approved catalog photographs can also be selected. Uploaded photographs are stored as compressed data URLs in browser LocalStorage with quota protection and must comply with the brand's closed-neckline, loose, opaque and full-length clothing policy.

## Quality

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```
