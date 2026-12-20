import type { ServicePageConfig } from '@/lib/services-content';
import { abujaLocationPages } from '@/lib/location-pages-abuja';

/**
 * Location pages passed through the rank-ready-website location decision tree (see seo/decisions.md).
 * Abuja, its districts and Lagos live in location-pages-abuja.ts (added 9 Nov 2026 at Ufuoma's request; Lagos is
 * written honestly as remote work: one Lagos client, SOCASEMP, and no Lagos SEO case study yet). Port Harcourt waits for real work there.
 */
export const locationPages: Record<string, ServicePageConfig> = {
  asaba: {
    slug: 'asaba',
    type: 'service',
    title: 'Web Design & SEO in Asaba',
    subtitle: 'Where much of our work started: Asaba, Okpanam and Delta State',
    description:
      'Website design and local SEO for businesses in Asaba and Okpanam, from the team behind the MR DGN Construction and MansaLuxe Realty websites.',
    detail: {
      metaTitle: 'Web Design & SEO in Asaba',
      metaDescription:
        'Web design and local SEO in Asaba and Okpanam from the team behind MR DGN Construction’s site, found by buyers on ChatGPT. From ₦250,000.',
      h1: 'Web design and SEO in Asaba',
      showMap: true,
      updated: '2026-12-20',
      keyTakeaways: [
        'Our office address is in Asaba, by Okpanam City Gate, and most of our client work so far is for Asaba businesses.',
        'ChatGPT listed MR DGN Construction, our client, first when asked where to buy cement blocks in Asaba with delivery (our test, 6 November 2026).',
        'Asaba search results are thin: on 9 November 2026, page 1 for “web design in Asaba” was mostly a listicle, course pages and blog posts.',
        'A business that does the basics properly can show up here faster than in Abuja or Lagos.',
      ],
      intro: [
        'Much of our work so far has been in Asaba and Okpanam. We build and optimise the websites for MR DGN Group, MR DGN Construction & Developers and MansaLuxe Realty, all based in Asaba.',
        'Our office address is MR DGN’s office: Jossie Excel School, after Okpanam City Gate by the Express, Asaba. You can meet us there by appointment; most projects run over WhatsApp and video calls.',
      ],
      problems: [
        'You run a business in Asaba, Okpanam or Ibusa and want customers to find you when they search Google or ask ChatGPT.',
        'Your competitors are on Google Maps and you’re not, even though you’ve been in business longer.',
        'Customers in Abuja, Lagos or abroad check you online before they send money for a project in Asaba.',
      ],
      included: [
        {
          title: 'A website built around how Asaba customers search',
          detail: 'One page per service, using the place names customers really use, such as Asaba, Okpanam and Ibusa, and only where you actually work.',
        },
        {
          title: 'Google Business Profile at your Asaba premises',
          detail: 'Categories, products, photos and a pin and address that match your signage, plus help with video verification.',
        },
        {
          title: 'Listings, reviews and AI visibility',
          detail: 'Nigerian and global listings, a review request system, and checks on what ChatGPT says when people ask about your trade in Asaba.',
        },
      ],
      process: [
        {
          title: 'Free check',
          detail: 'Send your business name on WhatsApp. We show you what Google and ChatGPT see today.',
        },
        {
          title: 'Build',
          detail: 'Starter sites usually launch in 7 to 10 business days, Business sites in 2 to 4 weeks.',
        },
        {
          title: 'Keep improving (optional)',
          detail: 'The Local SEO Plan keeps your Google, Bing, Apple and Facebook profiles active and in step, helps you answer reviews and reports your map positions.',
        },
      ],
      pricing: {
        summary: 'The same fixed naira prices as everywhere in Nigeria.',
        points: ['Starter Website: ₦250,000', 'Business Website: ₦450,000', 'Local SEO: ₦70,000 setup, then ₦30,000 per month', 'Or the [website + 2 months of Local SEO offer](/google-business-profile-website-offer): the Starter Website with the first 2 months of the Local SEO Plan included, ₦250,000'],
      },
      proof: [
        {
          name: 'MR DGN Construction & Developers, Okpanam',
          url: 'https://construction.mrdgngroup.com',
          detail:
            'A building materials supplier selling cement, blocks and sand. In September 2026 a buyer found the company through ChatGPT and enquired about concrete blocks. Asking ChatGPT “I want to buy concrete blocks for my project in Asaba” listed MR DGN first on 29 September 2026, and it was still listed on 17 October 2026. On 6 November 2026 it was the first answer to “Where can I buy cement blocks in Asaba with delivery?”',
        },
        {
          name: 'MansaLuxe Realty',
          url: 'https://mansaluxerealty.mrdgngroup.com',
          detail: 'A real estate website for land and homes in Asaba and Abuja, with listings and buyer enquiry paths.',
        },
        {
          name: 'MR DGN Group',
          url: 'https://www.mrdgngroup.com',
          detail: 'The group site for its construction, real estate and entertainment companies, headquartered in Asaba. Rebuilt from a JavaScript-only app with 0 readable words into pages search engines can fully read.',
        },
        {
          name: 'Mama Onome Natural Health, Asaba',
          url: 'https://mama-onome.vercel.app',
          detail: 'A natural health store in Asaba. The site shows its products and gives customers a clear way to get in touch.',
        },
        {
          name: 'K-CAP Global Ltd, Owa, Delta State',
          url: 'https://www.k-capgloballtd.com',
          detail: 'An agricultural commodity exporter that sells ginger, sesame seeds and soybeans to buyers abroad, with product pages, its export process and its licences.',
        },
      ],
      localHeading: 'Getting found in Asaba',
      localContext: [
        'Asaba is far less crowded online than Abuja or Lagos. For searches like “cement blocks in Asaba”, several of the top map results have only a handful of reviews and no website at all, so a business that does the basics properly can move up quickly.',
        'Many Asaba projects are paid for by people who don’t live there: Nigerians in Abuja and Lagos, and families abroad building at home. They can’t visit your yard or office first, so they judge you on your website, your Google reviews and what ChatGPT says about you.',
        'Customers here describe places by local landmarks and areas, such as Okpanam, Ibusa, the Express or City Gate. We use those names on your site where they’re true for you.',
      ],
      whyUs: [
        'Real results in Asaba: a building materials client that buyers found through ChatGPT.',
        'We know how people here search, from building and optimising sites in the area.',
        'Fixed naira prices and WhatsApp-first communication.',
      ],
      faqs: [
        {
          q: 'Do you have an office in Asaba?',
          a: 'Yes. Our office is inside MR DGN’s office: Jossie Excel School, after Okpanam City Gate by the Express. Come in any time and ask for Elevate Web & Marketing; the team there will call us. Most projects run over WhatsApp and video calls.',
        },
        {
          q: 'Can my Asaba business show up in ChatGPT?',
          a: 'Yes, if your website and listings give it clear facts to read. MR DGN Construction, a building materials supplier we work with, is suggested by ChatGPT for concrete blocks in Asaba, and the owner has received enquiries that way.',
        },
        {
          q: 'How much does a website cost in Asaba?',
          a: 'The same as anywhere in Nigeria with us: ₦250,000 for a Starter Website and ₦450,000 for a Business Website, both including Google Business Profile setup.',
        },
        {
          q: 'I live abroad and I’m building in Asaba. Can you help my business there?',
          a: 'Yes. Everything runs remotely, so you can manage the project from wherever you are while local customers in Asaba find your business.',
        },
      ],
      nearby: [
        { label: 'Okpanam', href: '/locations/okpanam' },
        { label: 'Abuja', href: '/locations/abuja' },
        { label: 'All of Nigeria', href: '/locations/nigeria' },
      ],
      related: ['local-seo', 'website-design', 'website-redesign', 'website-maintenance'],
    },
  },

  nigeria: {
    slug: 'nigeria',
    type: 'service',
    title: 'SEO Company & Web Design in Nigeria',
    subtitle: 'For businesses in every state, delivered remotely',
    description:
      'SEO and web design for businesses anywhere in Nigeria: websites Google and ChatGPT can read, a Google Business Profile to match, and fixed naira prices from ₦250,000.',
    detail: {
      metaTitle: 'SEO Company & Web Design in Nigeria',
      titleAbsolute: 'SEO Company in Nigeria | Local SEO & Web Design | Elevate',
      metaDescription:
        'Compare local SEO at ₦70,000 setup and ₦30,000 monthly with website design from ₦250,000. See what each includes and how we measure results in Nigeria.',
      h1: 'SEO services for businesses in Nigeria',
      updated: '2026-12-20',
      intro: [
        'For an existing website, local SEO setup costs ₦70,000. Monthly support costs ₦30,000. We check your service pages and business listings, then show you how to measure whether searches lead to enquiries.',
        'Send us your city, website and one service customers struggle to find. [Request a free check](/get-quote) before deciding whether to change your site.',
      ],
      keyTakeaways: [
        'Comparing agencies? Ask for the page they changed, the dates covered and the leads the business confirmed. Our [property case study](/case-studies/mansa-luxe-realty) shows what Search Console can verify.',
        'We work remotely across Nigeria and offer in-person visits in Abuja. Our office is in Asaba.',
        'A new four-page website costs ₦250,000 and includes Google Business Profile setup or cleanup for eligible businesses.',
        'If your website already gets clicks, check what happens between the landing page and the first enquiry before paying for a rebuild.',
      ],
      headings: {
        included: 'Which SEO work does your business need?',
        process: 'How to compare SEO proposals',
        pricing: 'What does SEO cost in Nigeria?',
        proof: 'Examples of our work in Nigeria',
        whyUs: 'Why Nigerian businesses pick Elevate',
      },
      intros: {
        included: [
          'Search for your business name, then search for the service you sell without using your name. If the results differ, the next step depends on where customers lose you.',
        ],
        process: ['Before you hire an SEO company, ask each provider the same three questions. Compare the work included in the fee.'],
        proof: [
          'Our own property business, Mansa Luxe Realty, recorded 46 Google web search impressions in May 2026 and 843 in October. Across those six months Search Console recorded 40 clicks. Impressions count appearances in search results. Neither figure tells us how many buyers booked an inspection.',
          'See the [Mansa Luxe Realty case study](/case-studies/mansa-luxe-realty) for the monthly figures and the work behind the site.',
        ],
        faqs: ['Short, direct answers to the questions Nigerian owners ask most about SEO in Nigeria.'],
      },
      outros: {
        included: [
          'Compare our [local SEO service](/services/local-seo) for an existing site with [website design](/services/website-design) for a new business.',
        ],
        pricing: [
          'No hourly billing and no surprise line items. For what each package includes, read [what a website costs in Nigeria in 2026](/blog/website-cost-in-nigeria-2026), or run our [free AI visibility check](/ai-visibility-check) to see what to fix first.',
        ],
        proof: [
          'When comparing SEO companies, ask for the date range, the starting figures and the page that changed. Then ask which calls or enquiries were actually tracked.',
        ],
        whyUs: [
          'Our office is in Asaba and our founder lives and works in Abuja, where we offer free discovery visits ([website design and SEO in Abuja and Asaba](/)). We work across Nigeria, including [Abuja](/locations/abuja), [Asaba](/locations/asaba), Okpanam and [Lagos](/locations/lagos), and we take on businesses in any other state, Port Harcourt included. Most of it happens remotely. If you want the profile side explained first, read our guide to [Google Business Profile setup in Nigeria](/guides/google-business-profile-setup-nigeria).',
        ],
      },
      problems: [],
      included: [
        {
          title: 'Your business appears by name only',
          detail: 'We compare the search terms in Google Search Console with the pages customers see. For a building supplier, a page about block sizes, delivery areas and quotes can answer questions a company history cannot.',
        },
        {
          title: 'Your website appears but your Maps listing is missing',
          detail: 'We check profile eligibility, ownership, category, service area and contact details. If Google asks for verification, we help you prepare for the method it offers.',
        },
        {
          title: 'Customers visit but rarely contact you',
          detail: 'We follow the mobile journey from the search result to the quote form or WhatsApp button. A click can show intent. Only a received message or submitted form confirms an enquiry.',
        },
      ],
      compare: {
        heading: 'Compare your options',
        head: ['What you need', 'Where to start'],
        rows: [
          ['Improve an existing local presence', '₦70,000 local SEO setup with optional monthly management'],
          ['Launch a simple business site', '₦250,000 Starter Website with four pages and basic on-page SEO'],
          ['Measure enquiries from a campaign', '₦450,000 Business Website with a landing page and lead form tracking'],
        ],
      },
      process: [
        {
          title: 'Which page needs work first?',
          detail: 'Ask for one real search, the page it opens and what a buyer cannot do there today. If customers already find the right page, a broken form may matter more than a new article.',
        },
        {
          title: 'What is included in the monthly fee?',
          detail: 'Our monthly plan covers listing updates, review support and reporting. Ask for separate prices for new pages, website development and advertising before comparing quotes.',
        },
        {
          title: 'How will we know the work helped?',
          detail: 'Compare the same service and time period in Search Console. Then check calls and forms against actual enquiries, quotes and jobs. A higher number of impressions on its own cannot answer that question.',
        },
      ],
      pricing: {
        summary: 'Prices are fixed in naira and identical in every state.',
        points: ['Every website build includes the first month of [Website Care](/services/website-maintenance). Continuing costs ₦30,000 per month in Nigeria and requires your approval. Local SEO is separate.'],
        table: {
          head: ['What', 'Price'],
          rows: [
            ['Starter Website', '₦250,000'],
            ['Business Website', '₦450,000'],
            ['E-commerce Website', '₦600,000'],
            ['Website Care Plan', 'First month included with a new build, then ₦30,000 per month if you continue'],
            ['Local SEO Plan', '₦70,000 setup, optional management at ₦30,000 per month'],
            ['Google Ads or Facebook & Instagram Ads management', '₦100,000 per month per platform, plus your ad spend'],
          ],
        },
        figure: {
          src: '/images/locations/nigeria-how-it-works-and-prices.webp',
          alt: 'Infographic showing the three-step process and the fixed naira price list for SEO and web design in Nigeria',
          width: 1536,
          height: 1024,
        },
      },
      proof: [
        {
          name: 'MR DGN Group and MR DGN Construction, Asaba',
          url: 'https://www.mrdgngroup.com',
          detail: 'Group and building materials sites rebuilt so search engines can read every page. When we first checked the MR DGN Group site, crawlers received 0 readable words.',
        },
        {
          name: 'MansaLuxe Realty, Asaba and Abuja',
          url: 'https://mansaluxerealty.mrdgngroup.com',
          detail: 'A property website serving buyers in two cities.',
        },
        {
          name: 'SOCASEMP Donation Platform, Lagos',
          url: 'https://donate.socasemp.org',
          detail: 'A donation app for a Lagos-based non-profit, with supporter accounts, an admin area and an ambassador programme.',
        },
      ],
      localContext: [],
      whyUs: [
        'One published naira price list for every state, not a private quote.',
        'Every site passes our own crawler check before launch: if Google can’t read it, it doesn’t ship.',
        'Google Business Profile and website done together, with matching wording.',
        'Remote delivery over WhatsApp, so your city is not a barrier.',
        'You deal with the founder, Ufuoma Onakpoyan, not a rotating account manager.',
      ],
      faqs: [
        {
          q: 'How do I check an SEO company’s results before hiring?',
          a: 'Ask for one project in a similar market. Check the starting point, separate brand searches from new customer searches and compare the same pages over equal periods. A review can describe communication and delivery. Ask for separate evidence of bookings or sales.',
        },
        {
          q: 'How much does six months of local SEO cost in Nigeria?',
          a: 'Our ₦70,000 setup plus six months at ₦30,000 totals ₦250,000. A new website, paid advertising and work outside the agreed scope are priced separately.',
        },
        {
          q: 'Should I hire an SEO company if my customers come from several states?',
          a: 'Start with the service your customers ask for most. Explain delivery coverage, lead times and support on that page. If you operate entirely online, check Google Business Profile eligibility before paying anyone to create listings.',
        },
        {
          q: 'Can you build a website for my business if I’m not in Asaba or Abuja?',
          a: 'Yes. We work remotely with businesses anywhere in Nigeria. We use your real service area and only show an address on Google if the location qualifies for customer visits.',
        },
        {
          q: 'How do I pay for a website from another state?',
          a: 'By bank transfer to our official business account, in two parts: a deposit before work starts and the balance at launch. Deposits are non-refundable once work has started, as set out in our service agreement.',
        },
        {
          q: 'Do you build websites for businesses in Lagos and Port Harcourt?',
          a: 'Yes, remotely, with the same packages and prices. See how we check delivery charges and payments with Lagos shops on our Lagos service page. If you only need the search side, our SEO services in Nigeria cover Google Business Profile, local listings and on-page work on your existing site.',
        },
        {
          q: 'What makes a website “SEO-ready”?',
          a: 'We check that public pages load on mobile, have descriptive titles, link to relevant services and can be crawled. We then check indexing in Search Console. Google decides which pages to index and rank.',
        },
      ],
      evidenceIds: ['real-estate-abuja-asaba'],
      cta: {
        heading: 'Talk to us about SEO in Nigeria',
        text: 'Tell us your city and what you sell, and we will tell you what to fix first. It’s free. Request a quote and we will reply within 48 hours.',
      },
      nearby: [
        { label: 'Abuja', href: '/locations/abuja' },
        { label: 'Asaba', href: '/locations/asaba' },
        { label: 'Lagos', href: '/locations/lagos' },
      ],
      related: ['website-design', 'local-seo', 'google-ads', 'landing-pages', 'website-maintenance'],
    },
  },
};

Object.assign(locationPages, abujaLocationPages);

export const locationSlugs = Object.keys(locationPages);
