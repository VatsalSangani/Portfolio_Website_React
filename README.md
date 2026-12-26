# Portfolio Website

Source code for [vatsalsangani.in](https://www.vatsalsangani.in), the personal portfolio of Vatsal Sangani, AI/ML Engineer.

It is a single-page site with sections for About, Skills, Experience, Projects, Certifications and Contact, plus a light and dark theme.

## Tech stack

- **React 18** with **TypeScript**
- **Vite 5** for development and builds
- **Tailwind CSS 3** for styling
- **Framer Motion** for animations
- **Lucide** icons
- **React Router** and **react-ga4** (Google Analytics 4)

## Getting started

You need Node.js 18 or later.

```bash
npm install
npm run dev
```

The site runs at https://www.vatsalsangani.in/

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Environment variables

Create a `.env` file in the project root. It is ignored by git.

```bash
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_CREDIT_RISK_MODELLING_API_URL=https://your-api.example.com
```

- `VITE_GA_MEASUREMENT_ID` turns on Google Analytics. Without it, the site still works.
- `VITE_CREDIT_RISK_MODELLING_API_URL` is used by `src/pages/CreditRiskDemo.tsx`, which is not currently linked into the site.

Vite builds every `VITE_` variable into the public JavaScript, so never put a real secret in one.

## Editing the content

Most of the text lives in data files, so updating the site rarely means touching components.

| File | Contents |
|---|---|
| `src/data/experiences.ts` | Work experience. Entries appear in array order, newest first. |
| `src/data/academics.ts` | Education |
| `src/data/projects.ts` | Projects. `featured: true` controls which ones are highlighted. |
| `src/data/skills.ts` | Skills. `icon` is a [Lucide](https://lucide.dev/icons) icon name in camelCase, for example `barChart`. |
| `src/data/certifications.ts` | Certifications |

Section text such as the hero, about and footer copy is in `src/components/`. The browser title is set in both `index.html` and `src/App.tsx`, so keep the two in sync.

## Project structure

```
public/            robots.txt and sitemap.xml, copied into the build as-is
src/
  components/      One component per page section
  contexts/        Theme and analytics providers
  data/            Site content
  pages/           Standalone pages
  types/           Shared TypeScript types
index.html         HTML shell, page title and meta description
```

## Deployment

The site is hosted on Hostinger as static files.

1. Run `npm run build`.
2. Upload the contents of `dist/` (not the folder itself) to `public_html`, replacing the old `index.html` and `assets/` folder.
3. Keep the existing `.htaccess` and Google Search Console verification file in `public_html`.

The `.htaccess` in this repo sends unknown paths to `index.html`. The site currently has a single page, so it is only needed if more routes are added.

## License

[MIT](LICENSE)
