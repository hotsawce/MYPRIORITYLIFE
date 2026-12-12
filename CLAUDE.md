# My Priority Life website

Marketing site for **My Priority Life**, Josh's independent life insurance brokerage. The name is "My Priority Life", never "Priority Life".

## What Josh wants
- The site should make the agency look like an established company with a real brand, not a solo agent's page. Don't put Josh personally front and center.
- It should feel modern, sleek and sharp, drawing on top-tier sites. **No basic or default UI.** Act as an expert designer.
- Use scroll-triggered motion: elements slide, fade and fill the space as you scroll.
- Cover five products, each with its own section on the homepage, linked from the nav and the cards: final expense whole life, whole life, indexed universal life (IUL), term and mortgage protection (added 2026-12-12; it is really term or permanent life sized to the mortgage, positioned as family-first: keep the family in the home, breathing room, paid to the family not the lender, fully customizable). Each also has an in-depth page (see Product pages).
- Interactive charts and calculators are welcome ("embellish it a little"), always labeled hypothetical. Chart bars must sit just above a 0% floor line, never dip below it.
- Position it as a brokerage with 40+ carriers, "all the biggest names", and show a carrier logo strip near the bottom using Family First Life's carrier lineup.
- Trust stats: licensed in all 50 states, 10+ years in business, 10,000+ clients helped, $100M+ coverage placed. These are placeholders Josh approved.
- Inspiration: woodagencylife.com (he likes it). His old site, joshuadubin.onyxverifiedagent.com, is the look to avoid.
- Josh wants changes applied automatically. Edit, commit and push to `main`, and the site goes live. Don't hand him files to upload.

## Files
| File | What it is |
|---|---|
| `index.html` | The homepage: HTML, CSS (in `<style>`) and JS (one `<script>` at the end of body). No build step, no dependencies besides Google Fonts. |
| `iul/`, `whole-life/`, `final-expense/`, `term/`, `mortgage-protection/`, `riders/` | In-depth product pages (`index.html` each) with interactive charts/calculators, riders and FAQ. Linked from the homepage "Full guide" buttons and footer. |
| `assets/pages.css` | Shared CSS for product pages (homepage styles + page components). |
| `assets/site.js` | Shared JS for product pages: header, reveals, riders data `R` (rendered into `#ridergrid` filtered by `data-product`), and `window.MPL` (SVG line-chart engine `MPL.chart`, Play/Pause timeline `MPL.player`). |
| `privacy/`, `terms/` | Privacy policy and Terms and SMS policy (A2P 10DLC language: no sharing of mobile opt-in data, STOP/HELP, frequency, rates). Added 2026-12-11. |
| `archive/` | Removed features kept for later (IUL market-years tool, term planner, full rider list). Not deployed (`.assetsignore`). |
| `README.md` | Short repo description. |
| `CLAUDE.md` | This brief. |

## Hosting, repo and domain
- **GitHub:** `hotsawce/MYPRIORITYLIFE`, branch `main`.
- **Cloudflare:** a Worker (static assets) named `myprioritylife` on Josh's account, Git-connected to `main`. Every push auto-builds and deploys in about a minute. Settings: framework None, no build command, output `/`.
- **Live URLs:** https://myprioritylife.com and https://www.myprioritylife.com (custom domains on the Worker). Fallback: https://myprioritylife.dubin-josh-m.workers.dev
- **Domain:** registered at GoDaddy. DNS is hosted on Cloudflare, with nameservers `kirk.ns.cloudflare.com` and `novalee.ns.cloudflare.com` (switched 2026-12-11).
  - Keep the Google Workspace MX (`smtp.google.com`) and `_dmarc` TXT records in Cloudflare DNS.
  - GoDaddy's old parking A records were deleted.
- **Cost:** Cloudflare free plan (500 deploys/month, unlimited bandwidth, free SSL). The domain renews at GoDaddy.

## Design system
- **Palette:** Graphite.
  - Colors: primary `#16191f`, deep `#0b0c0f`, tint `#f3f4f6`, accent sky blue `#8ecbff` with dark text on accent buttons.
  - Set by `data-pal="graphite"` on `<html>`. All colors are CSS variables (`--blue` primary, `--deep`, `--tint`, `--coral` accent, `--soft` chart line, `--area`, `--bar`, `--glow`, `--onacc`).
  - Alternate palettes `bordeaux`, `pacific`, `royal` and `spruce` are still defined in CSS. Change the attribute to switch.
  - Josh rejected the original ultramarine + orange palette.
- **Type:** Schibsted Grotesk 500–800 for headings, Inter for body.
- **Layout:** max width 1240px, rounded 22–28px cards, full-bleed dark bands alternating with white and tint sections.
- **Motion:**
  - Elements with `.rv` (plus `.l`, `.r` or `.s` variants) reveal on scroll via IntersectionObserver. `.d1`–`.d4` set stagger delays.
  - Headings with `data-split` rise in word by word.
  - Stats with `data-count` count up.
  - Charts use `.draw` (stroke draw) and `.fade`.
  - Scroll progress bar at the top, sticky header that turns solid, ticker and carrier marquees.
  - All motion is disabled under `prefers-reduced-motion`.

## Page sections, top to bottom
1. **Header:** "P" monogram logo (placeholder) + My Priority Life, nav links (Coverage, which opens a hover dropdown `.dd` of the 4 full guides while a click still jumps to #coverage; on mobile the guides are listed under Coverage. Then How it works, Why a brokerage, Carriers, FAQ), and a "Get my quote" button. No phone number in the header (Josh wants it low-key: quote section and footer only). Mobile hamburger menu.
2. **Hero:** "Forty carriers. One priority. Your family." with two CTAs, badges, and an animated "Carrier comparison" card that cycles sample quotes every 5.2 seconds. The quotes are labeled "Illustrative rates for display only".
3. **Ticker:** a scrolling list of products and selling points.
4. **Stats:** 50 states, 10+ years, 10,000+ clients, $100M+ placed, with count-up.
5. **Coverage cards (`#coverage`):** four cards linking to the product sections.
6. **Product sections**, each with facts, bullet points, a CTA and a dark visual panel:
   - `#final-expense`: animated approval checklist.
   - `#whole-life`: cash value curve against the death benefit line.
   - `#iul`: index return vs. credited interest bars with a 0% floor.
   - `#term`: level coverage against a declining mortgage balance.
7. **How it works (`#how`):** three steps with a progress line that fills.
8. **Why a brokerage (`#why`):** bar comparison of a captive agent (1 carrier), a typical independent agent (5–10) and My Priority Life (40+).
9. **Free policy review (`#review`):** "Already covered? Let's make it better." Reviews existing policies for more coverage per dollar or living benefits, with an animated review card. Also has a ticker item, a footer link and a "Review my current policy" option in the quote form.
10. **Carriers (`#carriers`):** two-row marquee of 24 carriers from Family First Life's lineup, shown as styled wordmarks.
   - Carriers: Mutual of Omaha, Transamerica, Americo, American Amicable, Aetna, Aflac, Corebridge, American National, Athene, Columbus Life, Ethos, F&G, Foresters, Global Atlantic, John Hancock, Lafayette Life, Liberty Bankers, Lincoln Financial, Nassau, National Life Group, North American, Royal Neighbors, United Home Life, SBLI.
   - The data lives in the `C` array in the script. To use real logos, add image files under `/logos/` and render `<img>` in place of the wordmarks.
11. **FAQ (`#faq`):** six accordion questions, stored in the `faqs` array.
12. **Quote (`#quote`):** phone CTA and a form (first and last name, phone, email, state, coverage interest).
    - Sends each submission by email to info@myprioritylife.com via FormSubmit (`https://formsubmit.co/ajax/info@myprioritylife.com`, no account; the first submission triggers a one-time activation email that must be confirmed). Has a honeypot and an optional, unchecked SMS consent checkbox (A2P 10DLC wording with STOP/HELP).
    - Product sections (6) each have a "Full {product} guide" button to the product page.
13. **Footer:** link columns, phone, compliance disclaimer, "Licensed insurance agency. NPN 22203286", links to /privacy/ and /terms/, and a large faded wordmark.

## Product pages (added 2026-12-11)
Each is a static `index.html` that loads `/assets/pages.css` and `/assets/site.js`. Shared layout: dark hero with breadcrumb and chips, sticky "On this page" jump links, content bands, riders grid, FAQ, "Keep exploring" cards, CTA band, footer with full compliance disclaimer. Nav: Final expense, Whole life, IUL, Term life, Riders. The pages were generated by scripts that no longer exist, so edit the HTML directly.
- Simplified 2026-12-11 (Josh): fewer tools and sliders. Removed tools are in `archive/`.
- Charts: hover (or tap) anywhere on the IUL and whole life charts to see a tooltip with each line's value at that age (`MPL.hover`). Premiums paid legend swatch is a dashed line. The "On this page" bar slides up while scrolling down and returns on scroll up.
- IUL: one interactive illustration. Single design, no "max cash value / max death benefit" option (Josh, 2026-12-11: never show a design where cash value runs out; the toggle and the "Max cash vs. max death benefit" section are archived). Loads at a baseline: only premiums paid and IUL cash value shown; Death benefit, Whole life and Retirement income toggles start off. Starting age 25 to 70. Premium slider is monthly, $75 to $3,000, default $100/mo ($1,200/yr). Death benefit line is the same thickness as cash value (3.5). Assumed credit 4-8% (default 6.5%; Josh mentioned ~7.4%). The S&P "keep the good years" tool was removed (archived).
- Whole life: death benefit is LEVEL and only rises if cash value passes it. Guaranteed growth 2% (Josh: guaranteed rates run 1-4%). Dividends toggle starts off (5% dividend-inclusive when on); Death benefit toggle starts ON. Pay for life (default) / Pay to 65 / 20-pay / 10-pay. Starting age 0 to 70. Premium monthly, default $100/mo. PUA toggle removed.
- Mortgage protection (`/mortgage-protection/`, `data-product="mp"`): why it matters tiles, one coverage matcher (`.tool.fit`: balance, years left, extra for family; Term to match / Permanent toggle; fixed 6.5% loan; level coverage vs. amortizing balance), options cards (term, permanent, ROP), lender-plan comparison table, living benefits (all three), FAQ incl. PMI. Product page nav label is "Mortgage".
- Term: DIME calculator with 4 sliders (income, years, mortgage and debts, children); college $100k/child and final expenses $15k are fixed. "Pick your term" planner removed (archived). ROP section stays.
- Final expense: NFDA 2023 funeral cost calculator (burial/cremation, items, medical bills and debts sliders).
- Fit to screen: IUL and whole life tools use `.tool.fit`; `MPL.fitH` in site.js sizes the chart so the whole tool fits between the sticky header/jump nav and the bottom of `100svh` (fits even with the mobile browser bar showing). Disclaimers sit just below the tool box.
- Riders: living benefits only. Terminal, chronic and critical illness on IUL and term; terminal only on whole life and final expense (Josh: "our typical whole life" has terminal). Full list archived.

## Decisions and history
- Family embrace video (real stock footage, playing on scroll near the stats section): on hold per Josh, 2026-12-11. Don't build it until he asks.
- REJECTED: an Insurance Toolkits FEX Lite quoter embed (Josh: "looks god awful"). Don't re-propose it as-is. The `quoter-mockup` branch is abandoned.

## Content facts
- Phone: (617) 545-3441, shown in the nav, the quote section and the footer.
- Email: info@myprioritylife.com (quote section and every footer).
- Office hours: Mon–Fri 8 AM–7 PM ET, Sat 10 AM–5 PM ET (quote section and every footer).

## Open items
- A real logo. (NPN 22203286 is in every footer.)
- Real carrier logo image files.
- Never invent testimonials, reviews, credentials or license numbers. Use labeled placeholders until Josh provides them.

## Editing workflow
1. Pull `main` first (other work also pushes to it), then edit `index.html` or the product page.
2. Spot-check it: desktop at 1440px and mobile at 390px, with no horizontal overflow and no console errors.
3. Commit and push to `main`. Cloudflare deploys automatically.
4. Confirm the change is live at myprioritylife.com.
