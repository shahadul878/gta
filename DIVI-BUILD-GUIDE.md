# GTA Business Broker — Updated Divi Homepage Build Guide

## Brand direction
The supplied transparent logo uses a charcoal wordmark and a deep royal-blue tagline. The updated direction keeps the current brand recognizable while giving the brokerage a more premium, trustworthy and restrained visual system.

- Primary navy: `#111D3A` — top information bar, dark hero overlays, footer and major dark sections.
- Brand blue: `#172C86` — primary CTA, links, navigation active state and icon accents; chosen to harmonize with the blue logo tagline.
- Charcoal: `#252A35` — body text.
- Warm gold: `#B99555` — small premium accent only (eyebrows, fine borders, numbers); not a dominant color.
- Soft grey: `#F4F6FA` — alternate section backgrounds.
- White: `#FFFFFF` — main navigation/header and cards.

Avoid the previous red accent. The logo's blue is the clearest existing brand cue, so blue is now the action color. Gold is only a subtle supporting accent.

## Header layout (requested)
### Top information bar
- Full-width navy background.
- Left: phone `+1 416 364 5550` and email `info@gtabusinessbroker.ca`.
- Right: social icons for LinkedIn, Facebook, Instagram and YouTube.
- The social destinations are intentionally placeholders in the HTML; replace `#` with the company's official profile URLs before publishing. Do not publish dead links.

### Main header
- White background, logo left (use supplied `assets/gta-business-broker-logo.png`).
- Main navigation: Home, About, Services, Sellers, Buyers, Listings, Franchising, Blog.
- Right: one blue CTA — **Book a Confidential Consultation**.
- Sticky desktop header; responsive collapsible mobile navigation.
- Keep the CTA prominent but not oversized. Use the supplied logo at its natural aspect ratio (260 × 40).

## Homepage order
This follows the supplied GTA Business Broker brief:
1. Header with top contact/social bar and main navigation.
2. Hero with the H1 “Business Sales, Valuations & Franchise Advisory in the GTA”.
3. Four conversion paths: Sell a Business, Buy a Business, Explore Franchises, Expand Your Franchise Brand.
4. Trust and credentials strip: Broker of Record / ProClient Brokers Inc., Brokerage / confidentiality / GTA-Ontario coverage and professional affiliations.
5. Core services: business brokerage, valuation, M&A, franchise advisory.
6. Opportunities: businesses for sale, franchises for sale and buyer registration.
7. Why work with GTA Business Broker.
8. Separate seller, buyer and franchise process journeys.
9. Existing client testimonial.
10. Educational resources / recent articles.
11. Consultation form with visitor-type dropdown: Seller, Buyer, Franchise Buyer, Franchisor, Other.
12. Footer with navigation, contact details and legal links.

## Divi Theme Builder — header
Build the Global Header in **Divi → Theme Builder**:
- Top bar: Regular Section → one Row with two columns (left 70%, right 30%). Use a Text module for phone/email on the left and Social Media Follow module on the right.
- Main row: Regular Section → three columns (approximately 25% / 55% / 20%). Image module with the uploaded logo in column 1; Menu module in column 2; Button module in column 3.
- Set top bar background to `#111D3A`; main header background to `#FFFFFF`; add a subtle `#E7EAF0` bottom border.
- CTA background `#172C86`, white text, 3px radius. CTA link to the existing contact page or consultation anchor.
- Set header to sticky if desired; test menu wrapping at tablet widths.
- Mobile: keep logo and hamburger visible; place CTA in the mobile menu or use a compact contact action.

## Divi section mapping
- Hero: Regular Section, two-column Row. Left Text + Button modules; right Text/Blurb module for four quick links. Use a licensed business/office image with navy overlay.
- Four paths: one four-column Row with Blurb modules; stack to two columns on tablet and one column on phone.
- Trust strip: Text modules; use the real IBBA, CBI, CM&AP and IBBA Canada credential images already used by the current website, after confirming the correct image files.
- Services: four Blurb modules in a four-column Row.
- Opportunities: three cards linking to current Listings / Franchising / Buyer Registration pages. Do not invent or publish sample businesses.
- Why us: two-column Row, licensed business meeting image plus benefit list.
- Process: three-column Row for seller, buyer and franchise client journeys.
- Testimonial: retain the existing approved testimonial and attribution only if still approved.
- Resources: three Blog modules or manually selected recent posts.
- Contact: two-column Row; left contact details, right form module with visitor-type dropdown.
- Footer: four-column layout; include company disclosure, contact, navigation and legal links.

## Important implementation checks
1. Confirm the exact WordPress page URLs before replacing links. Several URLs in the HTML are representative paths and may need mapping to the site's existing permalink structure.
2. Add real official social profile URLs.
3. Use the original supplied logo file in the Divi Image module. Keep its transparent background; do not add a black or colored box behind it.
4. Use the actual credential logo image assets from the current site rather than text-only labels, if available.
5. Only display individual featured opportunities when there is current written marketing authorization. Verify asking price/investment, territory, format, availability/status and last-verified date.
6. Replace resource placeholders with real published articles. Retain the current testimonial only after confirming approval.
7. Connect the form to the site's WordPress form plugin; configure notifications, spam protection, consent/privacy text and CRM routing. The HTML preview form is not connected to a mail service.
8. Confirm the brokerage disclosure and legal wording with the business before launch.
9. Preserve existing indexed URLs or set 301 redirects if URLs are changed. Add canonical tags and appropriate structured data; noindex expired, inactive or unapproved opportunity pages.
10. Track form submissions, phone clicks, listing enquiries and category views in GA4 / Search Console.

## SEO baseline
- Homepage title: `GTA Business Broker | Business Sales, Valuations & Franchises`
- Meta description: `Confidential business brokerage for sellers, buyers and franchisors across the GTA and Ontario. Explore business sales, valuations and franchise opportunities.`
- One H1 on the homepage.
- Use descriptive internal links to Sellers, Buyers, Business Valuation, Listings and Franchising.
