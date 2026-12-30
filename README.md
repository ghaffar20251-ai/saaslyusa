# SaaSly USA — Premium Merge

This build uses the GitHub/Lovable design as the visual base and adds the SaaSly system underneath it.

## What came from GitHub/Lovable
- Twilight hero, glass surfaces, brand mark, header, footer and homepage rhythm
- Category, comparison and review card language
- TanStack Start routing and SSR foundation

## What was added from our SaaSly build
- 12 tool profiles, 12 reviews, 12 comparisons, 12 best-software lists, 12 guides, 12 blog posts, 6 categories and 6 services
- Category hubs, tool profiles, best-software detail pages, guide/blog detail pages and service detail pages
- Live search suggestions across the full content index
- Affiliate disclosure, sponsored/nofollow affiliate buttons, ad slots, FAQ sections, author boxes and cookie banner
- Contact and Write for Us validated preview forms
- Canonicals, Open Graph/Twitter metadata, Organization/WebSite/Review/Article/ItemList/Breadcrumb/FAQ schema
- Generated `sitemap.xml` with 100 URLs and `robots.txt`

## Run locally
```sh
npm install
npm run dev
```

## Verify
```sh
npm run typecheck
npm test
npm run build
```

## Before public launch
- Replace sample editorial scores and seed copy with verified hands-on findings
- Replace affiliate placeholder URLs and verify current pricing
- Add real product screenshots/logos and final hero artwork if desired
- Connect contact/guest-post forms to Lovable Cloud, Supabase or another backend
- Review legal pages, guest-post pricing and ad provider setup
- Verify repository, hosting project/team and production domain before deployment
