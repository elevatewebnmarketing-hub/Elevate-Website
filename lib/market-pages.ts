import type { ServicePageConfig } from '@/lib/services-content';
import { STATIC_PRICING_FALLBACK } from '@/lib/pricing-config';

/** Country pages for clients abroad. Elevate has no office there: these target non-local searches only. */
const gb = STATIC_PRICING_FALLBACK.GB;
const gbp = (n: number) => `£${n.toLocaleString('en-GB')}`;

export const ukPage: ServicePageConfig = {
  slug: 'uk',
  type: 'service',
  title: 'SEO Websites for UK Small Businesses',
  subtitle: 'Websites built to be found on Google and ChatGPT, delivered remotely from Nigeria',
  description:
    'SEO-ready websites for UK small businesses, coaches and personal brands: service pages, structured data and AI readability built in, at fixed prices in pounds.',
  detail: {
    metaTitle: 'SEO Websites for UK Businesses',
    metaDescription: `SEO-ready websites for UK small businesses and coaches, built to be found on Google and ChatGPT. Fixed prices from ${gbp(gb.starter.amount)}, delivered remotely.`,
    h1: 'SEO websites for UK small businesses',
    intro: [
      'We build websites for UK small businesses, coaches and personal brands that need the site to bring in enquiries, not just look good. Every site is built so Google, Bing and AI assistants like ChatGPT can read every page.',
      'We’re based in Nigeria and work with UK clients remotely. Nigeria is in the same time zone as the UK for much of the year, so calls happen during your working day. One of our clients is Runway Refined by Alek, a UK-based model coach.',
    ],
    trust: ['Based in Nigeria, serving the UK', 'UK working hours', 'Fixed prices in pounds', 'Replies within 48 hours'],
    problems: [
      'You built your site with Wix, Squarespace or an AI builder, and it barely shows up on Google.',
      'You’re a coach, consultant or personal brand getting attention on Instagram or TikTok, but no website turning that attention into paying clients.',
      'UK agencies have quoted you thousands of pounds for a small business website.',
      'You want to show up when people ask ChatGPT or Google’s AI for a recommendation in your field.',
    ],
    included: [
      {
        title: 'A page for every service or package',
        detail: 'Each with its own title, description and answers to the questions your clients ask, so Google can match you to more searches.',
      },
      {
        title: 'Readable by search engines and AI',
        detail: 'Server-rendered pages, structured data, a sitemap and Search Console and Bing setup. We check what crawlers see before launch.',
      },
      {
        title: 'Bookings, payments and lead capture',
        detail: 'Contact forms, booking links, email sign-ups and checkout where you need them, with enquiries sent straight to your inbox.',
      },
      {
        title: 'UK basics handled',
        detail: 'Privacy policy and cookie consent for UK GDPR, your Companies House number if you’re a limited company, and fast loading on mobile.',
      },
      {
        title: 'Google Business Profile, if you have premises',
        detail: 'Set up or cleaned up with your UK address and postcode written exactly as Royal Mail lists them, matched to your website.',
      },
    ],
    process: [
      { title: 'Free check', detail: 'Send your website or business name. We show you what Google and ChatGPT see today, and quote a fixed price.' },
      { title: 'Plan', detail: 'A short video call and an intake form for your services, prices and photos. We send the page plan for approval.' },
      { title: 'Design and build', detail: 'You review the design and the full site on a preview link before anything goes live.' },
      { title: 'Launch', detail: 'We connect your domain, submit the site to Google and Bing, and run our crawler check.' },
    ],
    pricing: {
      summary: 'Fixed prices in pounds, invoiced in £ and paid to our business receiving account: a deposit before work starts and the balance at launch.',
      points: [
        `Starter Website: ${gbp(gb.starter.amount)}`,
        `Business Website: ${gbp(gb.business.amount)}`,
        `Website Care Plan: ${gbp(gb.google_growth.amount)} per month; Local SEO: ${gbp(gb.local_seo_setup.amount)} setup, then ${gbp(gb.meta_growth.amount)} per month`,
        `Google Ads or Facebook & Instagram Ads management: ${gbp(gb.google_ads.amount)} per month per platform, plus your ad spend`,
      ],
    },
    proof: [
      {
        name: 'Runway Refined by Alek, UK',
        url: 'https://www.runwayrefinedbyalek.com',
        detail:
          'A website for a UK-based model coach working with clients worldwide: coaching packages priced in pounds with checkout on the page, portfolio, resources, journal and testimonials. Alek’s Google review: “Amazing work, very professional! I’m pleased with my website.”',
      },
      {
        name: 'MR DGN Construction, Nigeria',
        url: 'https://construction.mrdgngroup.com',
        detail:
          'Our SEO work in practice: after we rebuilt and optimised the site, a buyer found the company through ChatGPT and enquired, in September 2026.',
      },
    ],
    localHeading: 'Working with a Nigeria-based team from the UK',
    localContext: [
      'We’re open about where we are, because you should know who you’re paying. You get a written agreement, a fixed price before work starts, and you see the full site on a preview link before the final payment.',
      'Calls happen within UK working hours, and evening calls can be booked. Most day-to-day communication runs over WhatsApp and email.',
      'UK rules matter for your site: UK GDPR and cookie consent if you use analytics, and the fake-reviews ban under the DMCC Act, in force since 6 April 2025. We only ever add real reviews.',
      'Comparing quotes? Our guide to [how much a website costs in the UK in 2026](/guides/website-cost-uk) shows typical UK prices and the questions to ask.',
    ],
    whyUs: [
      'SEO and AI readability built in, not sold as an extra.',
      'Fixed prices in pounds, below typical UK freelancer quotes.',
      'You own the site and domain once it’s paid for.',
      'You can talk to the person building your site.',
    ],
    faqs: [
      {
        q: 'Is it safe to hire a web designer in Nigeria?',
        a: 'Ask any agency the same questions: can you see their live work, speak to them on video, and get a written agreement with a fixed price? With us you get all three, and you review the finished site on a preview link before paying the balance.',
      },
      {
        q: 'Can you help my business rank in my UK town?',
        a: 'For Google Maps, your Google Business Profile must use your real UK address, which we set up for you. Your website can also rank for your services and the questions your clients ask. We can’t promise positions, and nobody honest can.',
      },
      {
        q: 'How do I pay from the UK?',
        a: 'You receive an invoice in pounds and pay to our business receiving account: a deposit before work starts and the balance at launch, as set out in our agreement.',
      },
      {
        q: 'What time zone are you in?',
        a: 'West Africa Time, which matches UK time during British Summer Time and is one hour ahead in winter. We work UK hours and can book evening calls.',
      },
    ],
    related: ['website-design', 'local-seo', 'landing-pages', 'website-maintenance'],
  },
};

const us = STATIC_PRICING_FALLBACK.US;
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export const usPage: ServicePageConfig = {
  slug: 'us',
  type: 'service',
  title: 'US contractor websites',
  subtitle: 'For roofers, remodelers, construction companies and home service trades',
  description: 'Contractor websites with project galleries, service areas and estimate requests, built remotely from Nigeria.',
  detail: {
    metaTitle: 'Contractor Website Design',
    metaDescription: `Contractor website design from ${usd(us.starter.amount)} for US roofers, remodelers and construction companies. See prices, what each page needs and real search results.`,
    h1: 'Contractor website design for US construction and home service companies',
    updated: '2026-12-24',
    intro: [
      `A homeowner wants to know whether you serve their ZIP code, whether you’ve done a similar job and how to get an estimate. We build websites that answer those questions, so Google and ChatGPT can read the answers too. A four-page site costs ${usd(us.starter.amount)} and takes 7 to 10 business days once your content is ready.`,
      'We work remotely from Nigeria, and you see the full site on a preview link before the final payment.',
    ],
    keyTakeaways: [
      'Choose Starter for one main service, a project gallery and a direct estimate request.',
      `Choose Business at ${usd(us.business.amount)} for separate services, an ad landing page and form tracking. Allow 2 to 4 weeks.`,
      'Already getting traffic? Try requesting a quote from your phone before you budget for a rebuild.',
      'Our sister company’s site went from 53 Google impressions a month to 974 after we started its search work. [See the chart](/us#proof).',
    ],
    trust: ['Remote team in Nigeria', 'Quotes in USD', 'Preview before launch'],
    compare: {
      heading: 'Which setup fits your next job?',
      head: ['How you win work', 'Where to start'],
      rows: [
        ['Referrals that need proof', `Starter · ${usd(us.starter.amount)}. Use four pages for your business, services, recent jobs and contact details. One revision round.`],
        ['Different crews or paid campaigns', `Business · ${usd(us.business.amount)}. Up to six core pages and one campaign page. Two revision rounds.`],
        ['An existing site with missed inquiries', 'Test the phone link, form delivery and response time first. A repair may be enough.'],
      ],
    },
    problems: [
      '**Roofing website design.** Separate pages for leak repair, storm damage and full replacement. Show your license number, insurance, manufacturer certifications and a phone number for urgent calls.',
      '**Construction company and general contractor websites.** A page for each type of project, such as additions, custom homes or commercial work, with who manages the job and how estimates and changes are priced.',
      '**Kitchen, bath and basement remodelers.** Before-and-after photos with the scope, materials and town.',
      '**HVAC, plumbing and electrical.** A page for each repair or installation, your hours, and tap-to-call at the top for someone whose system has just failed.',
    ],
    headings: {
      problems: 'What each trade’s website needs to show',
      included: 'What we put on a contractor website',
      process: 'How the build works',
      pricing: 'How much does a contractor website cost?',
      proof: 'Real results from our own search work',
    },
    intros: {
      problems: [
        'On 24 December 2026 we asked ChatGPT 20 questions a US homeowner might ask, such as who to call for a leaking roof in Rochester. It linked to 37 pages on contractors’ own websites, and 21 of those were about one service or one location. [Read the full test](/guides/how-contractors-get-recommended-by-chatgpt).',
      ],
      proof: [
        'We have not built for a US contractor yet, so we won’t show you one as if we had. What we can show is our own search work with the numbers. Mansa Luxe Realty is a property company run by our founder. Google showed its site 53 times in April 2026, before the work began, and 974 times in November.',
        'The same method applies to a contractor: a clear page for each job and each area, written around what customers ask.',
      ],
    },
    outros: {
      proof: ['Read the [Mansa Luxe Realty case study](/case-studies/mansa-luxe-realty) for what we changed and when. These figures are for that site and are not a forecast for yours.'],
    },
    included: [
      { title: 'Scope and service area', detail: 'For a roofer, separate leak repairs from full replacements. Tell homeowners which towns you cover and whether you handle emergency calls.' },
      { title: 'A project gallery with context', detail: 'Pair approved photos with the problem, materials, neighborhood and work completed. Keep exact home addresses and customer details private.' },
      { title: 'A short estimate request', detail: 'Ask for job type, ZIP code, a brief description and a way to reply. Put a tap-to-call link beside the form for urgent work.' },
      { title: 'Local search basics', detail: 'Use your real business details on each relevant page. Eligible businesses get Google Business Profile setup or cleanup. Ongoing local SEO is optional.' },
    ],
    process: [
      { title: 'Send a sample job', detail: 'Tell us the trade, the areas you serve, your preferred jobs and who answers estimate requests. Include photos you have permission to use.' },
      { title: 'Review the preview', detail: 'Open it on your phone. Can you find a similar job, check coverage and ask for an estimate without zooming?' },
      { title: 'Verify the handoff', detail: 'Confirm that a test request reaches the right inbox. Keep a record of which estimates turn into booked work.' },
    ],
    pricing: {
      summary: `A contractor website costs ${usd(us.starter.amount)} for four pages or ${usd(us.business.amount)} for up to six pages plus a campaign page. We invoice in US dollars. Your agreement sets out the deposit, balance and delivery dates. Both builds include a year of domain registration and the first month of Website Care.`,
      points: [
        `Optional care is ${usd(us.google_growth.amount)} per month after month one. With 11 paid months, first-year totals are ${usd(us.starter.amount + us.google_growth.amount * 11)} for Starter and ${usd(us.business.amount + us.google_growth.amount * 11)} for Business.`,
        `Standalone local SEO for an existing site is ${usd(us.local_seo_setup.amount)} to set up. Optional management costs ${usd(us.meta_growth.amount)} per month.`,
        `Google Ads or Meta ads management costs ${usd(us.google_ads.amount)} per platform per month. Ad spend is separate.`,
      ],
    },
    proof: [
      {
        name: 'MR DGN Construction, Nigeria (sister company)',
        url: 'https://construction.mrdgngroup.com',
        image: { src: '/images/portfolio/screens/mrdgn-construction.webp', alt: 'Homepage of the MR DGN Construction website', width: 1280, height: 720 },
        detail: 'A building materials and construction site with a page for each product and delivery area. In September 2026 a buyer found the company through ChatGPT and asked about concrete blocks.',
      },
      {
        name: 'Runway Refined by Alek, UK',
        url: 'https://www.runwayrefinedbyalek.com',
        image: { src: '/images/portfolio/screens/runway-refined.webp', alt: 'Homepage of the Runway Refined by Alek website', width: 1280, height: 720 },
        detail: 'A client abroad, delivered remotely. Visitors compare coaching packages, see past work and pay on the page. Alek’s Google review: “Amazing work, very professional! I’m pleased with my website.”',
      },
    ],
    evidenceIds: ['real-estate-abuja-asaba'],
    localHeading: 'Working across US time zones',
    localContext: ['Our team works from Nigeria. Send your time zone and two suitable call times. US Eastern mornings usually overlap with our afternoon. We use email for page approvals so your crew can review between jobs.'],
    whyUs: ['You speak directly to the team building your site.', 'We agree on the page list and price in writing. You own the website and domain after payment.'],
    faqs: [
      { q: 'How much does a contractor website cost?', a: `With us, ${usd(us.starter.amount)} for a four-page Starter site or ${usd(us.business.amount)} for a Business site with up to six core pages and one campaign page. Both include a year of domain registration and the first month of Website Care. The price goes up with more service pages, more towns with real projects to show, and extras like online payments.` },
      { q: 'Have you built websites for US contractors?', a: 'Not yet. Our construction example is our sister company in Nigeria, and our client abroad is a coach in the UK. You can visit both sites, talk to us on video and review your full site on a preview link before paying the balance.' },
      { q: 'Will my website show up in ChatGPT?', a: 'We can make sure it can be read and that it answers what homeowners ask. Nobody can promise a place in the answer. Our [test of 20 US contractor questions](/guides/how-contractors-get-recommended-by-chatgpt) shows what ChatGPT linked to.' },
      { q: 'Do I need a separate page for every town?', a: 'Start with a clear coverage list. Give a town its own page when you have useful local examples, service limits or project details to share.' },
      { q: 'Can I show up on Maps if customers never visit my office?', a: 'Eligible contractors who travel to customers can use a service-area profile and hide an address that does not receive visitors. Google decides verification and visibility.' },
      { q: 'Can you work with my current website?', a: 'Yes. Send the page where estimates should start. We can check the form, mobile layout and [redesign options](/services/website-redesign) before quoting.' },
      { q: 'Can an agency bring you a client project?', a: 'Yes. See [agency and referral partnerships](/partners) to decide who will own the client conversation and approvals.' },
    ],
    cta: { heading: 'Request a contractor website quote', text: 'Send your trade, service area, current URL and one example of a job you want more of.' },
    related: ['website-design', 'local-seo', 'landing-pages', 'website-maintenance'],
  },
};
