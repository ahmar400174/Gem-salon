# GEMS Salon — multipage client MVP

Live public demo: **https://gems-salon-client-demo.aibitsol59.chatgpt.site**

An original luxury presentation for GEMS Salon with its real logo, larger reading sizes, local concept photography, a categorized service catalog, and an interactive service cart and appointment planner.

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| Service menu | `/services` |
| About GEMS | `/about` |
| Artist directory | `/artists` |
| Cassondra | `/artists/cassondra` |
| Marsena | `/artists/marsena` |
| Jasmine | `/artists/jasmine` |
| Lookbook | `/lookbook` |
| Visit & contact | `/visit` |
| Appointment planner | `/book` |
| Service cart | `/cart` |

Each page has a distinct URL, page title, description, and prerendered HTML file. Direct visits and refreshes work without relying on a landing-page scroll position. A custom 404 page is included.

## Run and build

Use Node.js 22.13+ or 24+.

```sh
npm install
npm run dev
```

Development preview: http://127.0.0.1:5175/

```sh
npm run build
npm test
```

The build produces deployable pages in `dist/` and a portable `GEMS-client-preview.html`. Open the portable file directly in Chrome or Edge; its navigation uses hash routes when opened from disk. It contains all scripts, fonts, imagery, and the original GEMS logo. External social, directions, review, and real-booking links require internet.

## Cart and booking

- Add services from any category, open the cart from the header, remove a service, clear the cart, review estimated price/duration, and continue to booking.
- Service IDs are stored in `sessionStorage`, so the cart survives page navigation and refreshes within the same browser tab. No personal contact information is stored in the cart.
- Book with a chosen artist from their profile page. The planner carries service and artist choices through a direct URL.
- The four-step planner supports multiple services, stylist preference, sample date/time, contact validation, a final demo summary, and a downloadable plan.
- **This is an appointment demonstration.** It does not reserve times, charge money, notify the salon, or store contact details on a server. Name/email remain only in React state until the planner is left or refreshed. Real bookings use the original Square calendar.

## Branding, content, and social links

- The original logo is downloaded unchanged from the source website and used in the header, footer, About page, and favicon. Source: `public/images/LOGO-SOURCE.txt`.
- Footer social icons link to the user-provided addresses: https://www.facebook.com/GEMSsalonVirgil/ and https://x.com/gemsalon.
- Standard body copy uses approximately 16–18px; regular navigation, cart, and booking controls use approximately 14–16px. Smaller text is reserved for decorative captions and secondary metadata.
- Services, prices, durations, and available times are illustrative. Confirm the approved menu with GEMS before public customer use.
- Artist names and Core/Protégé roles are from the existing Square catalog. Cassondra’s owner/stylist role is supported by public descriptions. Portraits, full biographies, experience, and exact specialties await salon approval; no unrelated people’s portraits or invented credentials are shown.
- Photography is AI-generated concept imagery from the shared workspace, not GEMS premises or client results. No fabricated before-and-after transformations are presented. See `public/images/CONCEPT-IMAGE-CREDITS.md`.
- Two review excerpts retain source links. No live feed or invented aggregate rating is displayed.
- Address/phone are supported by the Cortland Area Chamber listing. Published hours carry a call-to-confirm note. The illustrated map is labeled and links to Google Maps directions.

## Deployment

### Vercel

Deploy the repository root, which contains `package.json`, `vercel.json`, `src/`, `scripts/`, and `public/`. These application files must be committed and pushed to GitHub; a README-only repository can deploy successfully while serving Vercel's `404 NOT_FOUND` page.

The tracked configuration sets Framework Preset **Vite**, Install Command **npm ci**, Build Command **npm run build**, and Output Directory **dist**. Node.js is pinned to **24.x**. The build creates `dist/index.html` and all eleven page routes. Do not set Root Directory to `public`, `dist`, or the separate ChatGPT Sites checkout. For this repository, leave Root Directory at the repository root (`./`).

After pushing the source files, check the newest deployment in Vercel and open `/`, `/about`, `/services`, `/artists/cassondra`, `/cart`, and `/book` directly. The generated page files support direct visits and refreshes without rewriting missing assets to the homepage.

### ChatGPT Sites

ChatGPT Sites project: `appgprj_6b33aa679d1c8191b1dc1c5b3b80ef51`.

The source checkout is `sites/gems-salon-client-demo/`, with `.openai/hosting.json` declaring `dist` as the static output. Copy the current source and built output there before using the Sites source workflow and publishing. `sites/deployment.json` records the latest confirmed publication. Preserve the public audience and existing Site identity during updates. `vercel.json` also describes a compatible static Vite deployment.

## Validation

Eight automated checks cover multi-service totals, catalog validity, portable assets, React rendering, the static page outputs, deep booking links, and DOM interactions through category filtering, adding/removing/clearing cart services, cart persistence, stylist preference, required date/time selection, and the complete four-step demo. The test browser is simulated with JSDOM; this does not replace a visual viewport review.

## Sources

- Original website, catalog, and logo: https://gems-107467.square.site/
- Visual reference: https://bubblessalons.com/
- Business identity, address, telephone, and mission: https://www.cortlandareachamber.com/list/member/gems-salon-3485
- Published hours and first review excerpt: https://www.loc8nearme.com/new-york/cortland/gems/4098562/
- Second review excerpt: https://localitybiz.com/new-york/hair-treatments-in-cortland

Cormorant and Geist font licenses are included under `public/fonts/`.
"# Gem-salon" 
