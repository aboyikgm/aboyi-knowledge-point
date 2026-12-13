# Aboyi Knowledge Point

A bilingual (English + Hausa) knowledge and learning publication built with React, Vite and Supabase. It is deployable to Netlify or Vercel.

## Included
- Responsive home, About, Contact, Privacy, Terms, Disclaimer, Blog, article, category, search and 404 pages
- English/Hausa interface toggle and language tags for articles
- Search, category filtering, featured content and article pages
- Supabase-backed admin dashboard for creating, editing, publishing and deleting articles
- Supabase contact-message storage
- SEO title/description/canonical tags, Open Graph, Article and Organization JSON-LD
- `robots.txt`, `sitemap.xml` (generated at build time), `ads.txt` placeholder and SPA redirects
- 5 original starter articles, in `src/data/articles.js`

## 1. Install and run
Requires Node.js 18 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite.

## 2. Configure Supabase CMS
1. Create a project at https://supabase.com.
2. In Supabase, open SQL Editor and run `supabase/schema.sql`.
3. In Authentication > Users, create your private administrator account.
4. Copy the Project URL and anon/public key from Project Settings > API into `.env`.
5. Set `VITE_SITE_URL` to your eventual canonical domain.
6. Restart the development server.

The site works without Supabase using the included sample articles. The admin dashboard and contact form require Supabase configuration. Log in at `/admin` with the account created in Supabase. Do not enable public sign-ups unless you intend to operate an open publishing platform.

### Supabase security
The included RLS policies allow public visitors to read published articles and submit contact messages. Authenticated users can manage articles and read messages. For a production newsroom with multiple roles, tighten policies to a dedicated admin role and restrict account creation. Never expose a service-role key in a browser app.

## 3. Deploy to Netlify
- Push the project to GitHub.
- In Netlify, choose Add new site > Import an existing project.
- Build command: `npm run build`
- Publish directory: `dist`
- Add all `.env` values in Site configuration > Environment variables.
- Deploy. The `public/_redirects` file enables client-side routing.

## 4. Deploy to Vercel
- Import the Git repository in Vercel.
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Add the `.env` values under Project Settings > Environment Variables.
- Deploy. `vercel.json` provides SPA rewrites.

## 5. Connect your custom domain
Add the domain in your hosting provider's Domain settings, then follow the exact DNS records supplied by Netlify/Vercel at your domain registrar. Set `VITE_SITE_URL` to the preferred canonical URL (https://www.example.com or https://example.com), redeploy, and configure the other hostname to redirect to it.

## 6. SEO launch checklist
- Replace `https://aboyi-knowledge-point.netlify.app` in `public/robots.txt` and `scripts/generate-sitemap.mjs` with your actual domain.
- Build once (`npm run build`) to generate `public/sitemap.xml`, then submit it in Google Search Console.
- Add the property to Search Console and verify domain ownership.
- Use descriptive, original titles, useful internal links, compressed images and accurate article metadata.
- Keep legal pages accurate for your actual business, analytics, cookies and advertising practices.
- Do not publish thin, copied, AI-spun or misleading content. Review and fact-check every article.

## 7. Google AdSense preparation
1. Apply at https://www.google.com/adsense/start/ after your site is live on its own domain.
2. If approved, copy the publisher ID and add it as `VITE_ADSENSE_CLIENT` in the hosting environment.
3. Replace the sample seller line in `public/ads.txt` with the exact line from AdSense. Do not guess your publisher ID.
4. Add responsive ad units only after AdSense provides the slot IDs. The reusable `AdSlot` component is already included; set the slot IDs where used.
5. Keep ads clearly separated from navigation and content, and do not click your own ads.

This project is AdSense-ready in structure only. Approval is decided by Google and is not guaranteed. Review current AdSense policies and eligibility requirements before applying.

## 8. Before publishing
- Replace sample contact email and legal text with your real business details.
- Add a real About page description, author/editorial policy and contact information.
- Add a cookie/consent solution if required by your audience, analytics or ad setup.
- Test keyboard navigation, mobile layout, form submission and admin access.
- Use HTTPS, strong admin credentials and regular backups.

## Project structure
```
src/
  components/   Header, Footer, SEO, AdSlot, ArticleCard
  data/         five original sample articles
  lib/          Supabase client and content helpers
  pages/        all public routes and admin
  App.jsx
  main.jsx
  styles.css
supabase/schema.sql
scripts/generate-sitemap.mjs
public/         robots.txt, ads.txt, favicon, redirects
```
