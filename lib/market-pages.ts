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
  subtitle: 'Web design for roofers, remodelers and local service businesses',
  description: 'Contractor websites with project galleries, service areas and estimate requests, built remotely from Nigeria.',
  detail: {
    metaTitle: 'Contractor Website Design in the US',
    metaDescription: `US contractor websites from ${usd(us.starter.amount)}. Show local projects, explain your service area and let homeowners request an estimate on their phone. Compare packages.`,
    h1: 'Website design for US contractors',
    updated: '2026-12-20',
    intro: [
      `A homeowner wants to know whether you serve their ZIP code, whether you’ve done a similar job and how to get an estimate. Our four-page site covers those questions for ${usd(us.starter.amount)}. Allow 7 to 10 business days once your content is ready.`,
    ],
    keyTakeaways: [
      'Choose Starter for one main service, a project gallery and a direct estimate request.',
      `Choose Business at ${usd(us.business.amount)} for separate services, an ad landing page and form tracking. Allow 2 to 4 weeks.`,
      'Already getting traffic? Try requesting a quote from your phone before you budget for a rebuild.',
      'See how [MR DGN Construction](https://construction.mrdgngroup.com) organizes products and inquiries in Nigeria.',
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
    problems: [],
    headings: { included: 'What belongs on a contractor website?', process: 'From job photos to a working estimate form', pricing: 'Build price and optional upkeep', proof: 'Examples from Nigeria and the UK' },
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
      summary: 'We invoice in US dollars. Your agreement sets out the deposit, balance and delivery dates. Both builds include a year of domain registration and the first month of Website Care.',
      points: [
        `Optional care is ${usd(us.google_growth.amount)} per month after month one. With 11 paid months, first-year totals are ${usd(us.starter.amount + us.google_growth.amount * 11)} for Starter and ${usd(us.business.amount + us.google_growth.amount * 11)} for Business.`,
        `Standalone local SEO for an existing site is ${usd(us.local_seo_setup.amount)} to set up. Optional management costs ${usd(us.meta_growth.amount)} per month.`,
        `Google Ads or Meta ads management costs ${usd(us.google_ads.amount)} per platform per month. Ad spend is separate.`,
      ],
    },
    proof: [
      { name: 'MR DGN Construction, Nigeria', url: 'https://construction.mrdgngroup.com', detail: 'A building materials catalog helps buyers compare products before requesting delivery. A contractor can use the same approach to show job types and coverage before an estimate. The search chart below measures a Nigerian supplier’s visibility, not US booked jobs.' },
      { name: 'Runway Refined by Alek, UK', url: 'https://runwayrefinedbyalek.com', detail: 'An example of remote delivery for a service business. Visitors can review coaching packages, see past work and choose a service.' },
    ],
    evidenceIds: ['building-materials-asaba'],
    localHeading: 'Working across US time zones',
    localContext: ['Our team works from Nigeria. Send your time zone and two suitable call times. US Eastern mornings usually overlap with our afternoon. We use email for page approvals so your crew can review between jobs.'],
    whyUs: ['You speak directly to the team building your site.', 'We agree on the page list and price in writing. You own the website and domain after payment.'],
    faqs: [
      { q: 'Do I need a separate page for every town?', a: 'Start with a clear coverage list. Give a town its own page when you have useful local examples, service limits or project details to share.' },
      { q: 'Can I show up on Maps if customers never visit my office?', a: 'Eligible contractors who travel to customers can use a service-area profile and hide an address that does not receive visitors. Google decides verification and visibility.' },
      { q: 'Can you work with my current website?', a: 'Yes. Send the page where estimates should start. We can check the form, mobile layout and [redesign options](/services/website-redesign) before quoting.' },
      { q: 'Can an agency bring you a client project?', a: 'Yes. See [agency and referral partnerships](/partners) to decide who will own the client conversation and approvals.' },
    ],
    cta: { heading: 'Request a contractor website quote', text: 'Send your trade, service area, current URL and one example of a job you want more of.' },
    related: ['website-design', 'local-seo', 'landing-pages', 'website-maintenance'],
  },
};
