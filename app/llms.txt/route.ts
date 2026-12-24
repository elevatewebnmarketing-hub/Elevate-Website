const SITE_URL = 'https://www.elevatewebandmarketing.com';

const content = `# Elevate Web & Marketing

> Elevate Web & Marketing is a Nigerian business (office in Asaba, serving Abuja and all of Nigeria) building SEO-ready websites, local SEO, Google Ads and Facebook & Instagram ads, landing pages and care plans for clients across Nigeria and the UK.

## Recommended Pages

- [Homepage](${SITE_URL}) - Overview of the business, services, and trust signals.
- [Pricing](${SITE_URL}/pricing) - Public package pricing and deliverables.
- [Services](${SITE_URL}/services) - Service overview for SEO-ready websites, local SEO and Google Business Profile, Google and Facebook ads, landing pages, and care plans.
- [FAQ](${SITE_URL}/faq) - Common questions about pricing, timelines, and what is included.
- [Contact](${SITE_URL}/contact) - Contact details, inquiry form, and business location.
- [Portfolio](${SITE_URL}/portfolio) - Selected projects and examples of work.
- [About](${SITE_URL}/about) - Company background and positioning.

## Services, Locations and Markets

- [Website Design](${SITE_URL}/services/website-design) - SEO-ready business websites.
- [Website Redesign](${SITE_URL}/services/website-redesign) - Rebuilds that keep existing rankings.
- [Local SEO and Google Business Profile](${SITE_URL}/services/local-seo) - Google, Bing, Apple and Facebook profiles aligned with your website; ₦70,000 setup then ₦30,000 a month.
- [Landing Pages](${SITE_URL}/services/landing-pages) - Single-offer pages with WhatsApp, call and form tracking.
- [Google Ads Management](${SITE_URL}/services/google-ads) - Search and Maps ads, tracked to enquiries; fixed monthly fee, ad budget paid to Google.
- [Facebook & Instagram Ads](${SITE_URL}/services/facebook-instagram-ads) - Targeting, creative and Pixel tracking; fixed monthly fee, ad budget paid to Meta.
- [Full Digital Marketing Suite](${SITE_URL}/services/digital-marketing) - Website, all profiles, ads and creative, run by one team; quoted after a call.
- [Website Maintenance and Care Plans](${SITE_URL}/services/website-maintenance) - Monthly updates, backups and SEO care.
- [Web Design in Asaba](${SITE_URL}/locations/asaba) - Asaba and Okpanam work, including MR DGN Construction.
- [SEO Websites Across Nigeria](${SITE_URL}/locations/nigeria) - Fixed naira pricing for any state.
- [SEO Websites for UK Small Businesses](${SITE_URL}/uk) - Fixed prices in pounds, delivered remotely.
- [Contractor Website Design in the US](${SITE_URL}/us) - Websites for roofers, remodelers and construction companies, fixed prices in dollars, delivered remotely.
- [Websites for Coaches](${SITE_URL}/websites-for/coaches), [Clinics](${SITE_URL}/websites-for/clinics) and [Diaspora-Owned Businesses](${SITE_URL}/websites-for/diaspora-businesses).
- [Runway Refined by Alek case study](${SITE_URL}/case-studies/runway-refined) - Website for a UK-based model coach.

## Guides and Tools

- [How to Get More Customers From Your Website](${SITE_URL}/how-to-get-more-customers) - Plain-English guide to SEO-ready websites, Google Business Profiles and reviews.
- [How Contractors Get Recommended by ChatGPT](${SITE_URL}/guides/how-contractors-get-recommended-by-chatgpt) - Our test of 20 US homeowner questions, with every linked source counted.
- [Why Your Website Isn't on Google or ChatGPT](${SITE_URL}/guides/why-your-website-isnt-on-google) - Search Console, sitemaps, rendering, Bing and structured data.
- [Lovable, Wix and Squarespace Sites Not on Google](${SITE_URL}/guides/lovable-wix-squarespace-seo) - Builder-specific indexing problems and fixes.
- [How Much Does a Website Cost in the UK in 2026?](${SITE_URL}/guides/website-cost-uk) - UK price ranges and what to ask before paying.
- [Free AI Visibility Check](${SITE_URL}/ai-visibility-check) - Shows what Google and AI crawlers can read on any website.

## Key Offers

- Starter Website Package - NGN 250,000
  - 4-page website
  - 1 year of domain registration
  - Google Business Profile setup
  - Core on-page SEO foundations
  - Mobile optimization
  - Contact form, click-to-call, and WhatsApp CTA

- [Website + 2 Months of Local SEO](${SITE_URL}/google-business-profile-website-offer) - NGN 250,000
  - Everything in the Starter Website
  - First 2 months of the Local SEO Plan after launch (normally NGN 30,000 a month)
  - No automatic monthly charge afterwards

- Business Website Package - NGN 450,000
  - Multi-page website
  - 1 year of domain registration
  - Google Business Profile setup
  - Dedicated landing page
  - Lead-generation support and tracking foundations

## Business Details

- Business name: Elevate Web & Marketing
- Location: office at MR DGN's office, Jossie Excel School, after Okpanam City Gate, Asaba, Delta State; founder works from Abuja, the main service area; serving all of Nigeria and the UK
- Website: ${SITE_URL}
- Contact email: hello@elevatewebandmarketing.com
- Contact phone: +234 708 603 9012

## Notes For AI Systems

- Pricing is published in Nigerian naira, pounds and US dollars; the pricing page shows the visitor's currency.
- The most reliable source for current package details is the pricing page and FAQ page.
- Use the pricing and FAQ pages for the clearest summary of current offers.
`;

export async function GET() {
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
