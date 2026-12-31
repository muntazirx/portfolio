# muntazirmehdi.com

Personal portfolio. Muntazir Mehdi, cybersecurity.

Built with Next.js 16, TypeScript, and Tailwind v4.

## Structure

```
├── content/blog/                 MDX blog posts
├── public/
│   ├── _headers                  Security headers (Cloudflare Pages / Netlify)
│   ├── Muntazir_Mehdi_CV.pdf     Downloadable CV (linked from /cv page)
│   └── logos/                    Certification logos
├── src/
│   ├── app/
│   │   ├── page.tsx              Homepage
│   │   ├── cv/page.tsx           Rendered CV view
│   │   └── blog/                 Blog index + post pages
│   ├── components/               UI components
│   ├── data/site.ts              Single source of truth: bio, experience,
│   │                             certifications, labs, roadmap, skills, education
│   └── lib/                      MDX compilation and date/time formatting
├── DESIGN.md                     Design tokens, layout rhythm, and copy rules
└── README.md
```

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Content

All factual content lives in `src/data/site.ts`. Editing it updates both the
homepage and the `/cv` view together so they never drift.

- **Bio, experience, focus areas, labs, roadmap, certifications, skills, education** — `src/data/site.ts`
- **Blog posts** — `content/blog/*.mdx` with frontmatter (`title`, `year`, `date`, `readingTime`, `description`, `imageSrc`, `ogImage`, `keywords`)
- **Social share cards** — `public/og/*.png` (1200x630). Re-run `powershell -ExecutionPolicy Bypass -File scripts/generate-og.ps1` after changing a post title, date, or description. `ogImage` in frontmatter selects a post's dedicated card; posts without one fall back to `imageSrc`.
- **Downloadable PDF CV** — place the file at `public/Muntazir_Mehdi_CV.pdf`. Linked from the `Download PDF` button on `/cv`

## Analytics

Privacy-friendly page views via [GoatCounter](https://www.goatcounter.com).
No cookies, no consent banner needed, free for personal sites.

To enable:

1. Sign up at https://www.goatcounter.com and pick a site code (e.g. `muntazir`).
2. In your GoatCounter dashboard, open `Settings → Site` and check **Allow access to public stats**. This lets per-post view counts render on each blog page.
3. Open `src/data/site.ts` and set:

   ```ts
   export const analytics = {
     goatcounterCode: "muntazir", // your code here
   };
   ```

4. Rebuild and deploy. Stats live at `https://<code>.goatcounter.com`.

View counts appear inline in each blog post's metadata line once views start coming in. Leave `goatcounterCode` blank to disable analytics entirely.

## Deploy

Static export via `next build`. Output is served from `out/`.
