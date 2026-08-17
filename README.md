# Nipun Patel Thumu — Portfolio

Recruiter-focused personal portfolio presenting backend systems, applied AI
projects, full-stack work, and Teaching Assistant experience.

**Live site:** [nipun-patel-thumu.vercel.app](https://nipun-patel-thumu.vercel.app)

## Highlights

- Detailed case studies for ScribeFlow, Distributed Search Typeahead System,
  and LexGuard
- Additional systems, AI, backend, and coursework projects
- Data-driven Teaching Assistant experience and academic profile
- Responsive editorial interface with accessible navigation and reduced-motion
  support
- Downloadable résumé and direct professional contact links

## Stack

- React 19
- Next.js 16 and TypeScript
- Custom responsive CSS
- Vinext and Vite for the Cloudflare-compatible build
- Vercel for the public production deployment

## Local development

```bash
npm install
npm run dev
```

The local Vinext preview is available at the URL printed by the development
server.

## Validation

```bash
npm run lint
npm test
npm run build:vercel
```

`npm test` validates the Vinext production build and rendered portfolio routes.
`npm run build:vercel` verifies the standard Next.js deployment build used by
Vercel.

## Deployment

The `main` branch is connected to the `nipun-portfolio` Vercel project. Changes
pushed to `main` create a new production deployment.
