# Maitreyee Anil Kulkarni — Premium Portfolio

A responsive Next.js portfolio with a scroll-driven project journey, interactive FolderFloat skills, animated TextType hero, FlowingMenu navigation, and optional interaction / car-engine audio.

## Requirements
- Node.js 20.9 or newer
- npm 10 or newer

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Checks and production build
```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Deploy to Vercel
1. Push this project folder (the folder containing `package.json`) to a GitHub repository.
2. Sign in at https://vercel.com using GitHub and choose **Add New → Project**.
3. Import the portfolio repository. Keep Framework Preset as **Next.js** and Root Directory as `./` (or choose the project folder if you placed it inside a larger repository).
4. Leave Build Command and Output Directory on their defaults. No environment variables are required by this project.
5. Select **Deploy**. Vercel will provide a live `*.vercel.app` URL. Future pushes to the connected branch trigger deployments automatically.

For a custom domain, open the deployed Vercel project → **Settings → Domains**, add the domain you own, and follow Vercel's DNS instructions. The free Hobby plan is suitable for a personal portfolio; review Vercel's current plan terms before commercial/team use.

## Audio behaviour
- Sound is off by default and only starts after a user gesture.
- The global click cue is used for interactive links and buttons.
- The engine recording is restricted to movement in the project journey and stops when movement ends or the section is left.
- The preference is stored in session storage for the current browser tab session.

## Awards & recognition images
The `public/images/recognition-*.jpeg` files are the three photographs supplied in the `IMGS.rar` archive:
- DIPEX 2025 — WATI State-Level Award presentation.
- SEISM 2026 — Best Paper Award presentation.
- Sanjivani Navratrotsav 2026 — Elocution Competition Winner presentation.

## Other assets and components
- `public/audio/` — supplied interaction and car-engine MP3 files.
- `components/FolderFloat.tsx` — interactive technical skill folders.
- `components/TextType.tsx` — rotating hero headline.
- `components/FlowingMenu.tsx` — responsive animated navigation overlay.
- `components/Portfolio.tsx` — portfolio sections and scroll interactions.

## Verification status for this delivery
- RAR extraction and all three supplied image files: verified.
- Image references and corresponding public assets: verified.
- ZIP archive integrity: verified after packaging.
- TypeScript/TSX syntax parsing: passed for all source/config files. A full `tsc --noEmit` was attempted but cannot complete because dependencies and React/Next.js type declarations are not installed. ESLint and `next build` were attempted but cannot start because the local `next` executable is unavailable. Run `npm install`, then rerun all three checks locally before production deployment.
