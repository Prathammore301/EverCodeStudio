# Evercode Studio

Premium software engineering company website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Requirements

- Node.js 20+
- npm 10+

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript checks |
| `npm run format` | Format with Prettier |

## Project Structure

```
src/
├── app/                 # Next.js App Router pages & layouts
├── components/          # UI components by feature
│   ├── common/          # Shared primitives (SectionDivider, BackToHomeLink)
│   ├── contact/
│   ├── home/
│   ├── layout/          # GlobalHeader, GlobalFooter, PageShell
│   ├── legal/
│   ├── portfolio/
│   ├── services/
│   └── who-we-are/
├── config/              # Site configuration (domain, company info)
├── constants/           # Brand tokens, navigation, routes, social links
├── data/                # Static content data (contact, services, portfolio)
├── lib/                 # Utilities
├── seo/                 # Metadata & structured data helpers
├── styles/              # Global CSS & Tailwind theme
└── types/               # Shared TypeScript types
public/
└── images/              # Static assets
```

## Configuration

Update production values in:

- `src/config/site.config.ts` — domain, company name, contact info
- `src/constants/social.ts` — social profile URLs
- `src/constants/navigation.ts` — header/footer navigation
- `src/constants/routes.ts` — route map

## Production Domain

https://evercodestudio.com
