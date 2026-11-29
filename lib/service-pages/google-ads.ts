import type { ServicePageConfig } from '@/lib/services-content';

export const googleAds: ServicePageConfig = {
  slug: 'google-ads',
  type: 'service',
  title: 'Google Ads Management',
  subtitle: 'Show up at the top when people search for what you sell, and know what each enquiry cost',
  description:
    'Google Ads management in Abuja and across Nigeria: campaign setup, keywords, ad copy, conversion tracking and monthly optimisation, for a fixed monthly fee. You pay your ad budget to Google directly.',
  detail: {
    metaTitle: 'Google Ads Management in Abuja',
    metaDescription:
      'Google Ads management in Abuja: setup, keywords, ad copy, call and WhatsApp tracking, and monthly changes for ₦100,000 a month. Your ad budget goes to Google.',
    h1: 'Google Ads management in Abuja',
    updated: '2026-11-29',
    keyTakeaways: [
      'Google Ads can place your business in sponsored results for relevant searches. Placement depends on the auction, your budget, targeting and eligibility.',
      'We set up the account, campaigns, keywords, ads and tracking, then check and adjust them every month.',
      'Our fee in Nigeria is ₦100,000 a month. Your ad budget is separate and paid to Google directly, so you always see what was spent.',
      'We measure phone and WhatsApp clicks separately from successful forms, then use your enquiry records to assess lead quality and cost.',
      'We don’t promise a number of leads. We promise the setup, the tracking and honest monthly reports.',
    ],
    intro: [
      'Local SEO takes weeks to months to build. Google Ads can put you in front of people searching “plumber in Gwarinpa” or “estate agent in Katampe” the day your ads are approved. You pay when someone clicks.',
      'The risk with ads is paying for clicks that never become customers: the wrong searches, a weak page, or no tracking. We research searches with buying intent, add negative keywords and check the landing page. Tracking distinguishes contact clicks from submitted forms; your enquiry records establish whether a conversation became a qualified lead.',
      'Ads work best alongside a good Google Business Profile and website. If your page isn’t ready, we’ll tell you before you spend a naira on clicks.',
    ],
    problems: [
      'You tried boosting or running Google Ads yourself, spent money, and can’t say what came back.',
      'Your ads show for searches that have nothing to do with what you sell.',
      'Clicks land on your homepage, and visitors leave without calling.',
      'Competitors appear above you on Google every day, while your SEO is still building.',
      'You have a new service, estate or promotion and need enquiries this month, not in three months.',
    ],
    included: [
      {
        title: 'Account and conversion tracking setup',
        detail:
          'A Google Ads account in your name (you own it), linked to Google Analytics 4 and your Google Business Profile, with tracking for calls, WhatsApp clicks and forms.',
      },
      {
        title: 'Keyword research and negative keywords',
        detail:
          'We find the searches your buyers actually type in your area, and block the ones that waste money, such as “free”, “jobs” or “DIY”.',
      },
      {
        title: 'Ad copy and assets',
        detail:
          'Search ads written for each service, with call, location, sitelink and price assets where they fit. You approve the wording before anything goes live.',
      },
      {
        title: 'Landing page check',
        detail:
          'We check the page each ad sends people to. If it won’t convert, we fix it or build a focused landing page (priced separately) before spending your budget.',
      },
      {
        title: 'Location and schedule targeting',
        detail:
          'Ads shown only in the areas you serve and at the hours you can answer the phone.',
      },
      {
        title: 'Weekly checks and monthly changes',
        detail:
          'We watch search terms, costs and enquiries every week, then adjust bids, keywords and ads each month.',
      },
      {
        title: 'Monthly report',
        detail:
          'What you spent, how many calls, WhatsApp messages and forms came in, what each enquiry cost, and what we’re changing next month.',
      },
    ],
    process: [
      { title: 'Call (day 1)', detail: 'A short call about what you sell, where, your margins and how many customers you can handle.' },
      { title: 'Plan and budget (week 1)', detail: 'We research keywords and competitors in your area and recommend a starting daily budget you’re comfortable with.' },
      { title: 'Setup (week 1 to 2)', detail: 'Tracking, campaigns, ads and landing page checks. You approve the ads, Google reviews them, and they go live.' },
      { title: 'Learn (first month)', detail: 'Early weeks show which searches bring enquiries. We cut what wastes money and move budget to what works.' },
      { title: 'Improve (monthly)', detail: 'Monthly changes and a report. No long contract: month to month with 30 days’ notice.' },
    ],
    pricing: {
      summary:
        'Our management fee is fixed. Your ad budget is separate and paid straight to Google with your own card, so you always see exactly what was spent.',
      points: [
        'Google Ads management: ₦100,000 per month (Nigeria). Visitors from the UK, US, Canada and Australia see their own currency on the pricing page.',
        'Ad budget: paid to Google directly. We recommend a starting amount after looking at your area and competitors.',
        'Running Facebook and Instagram ads too: ₦100,000 per month per platform, or ask about the Full Digital Marketing Suite.',
        'A new landing page, if your current page won’t convert, is priced separately.',
      ],
    },
    proof: [
      {
        name: 'Our own ad tracking',
        detail:
          'On 29 November 2026 we connected this website’s enquiry events to its existing GA4 tag through Google Tag Manager. A live preview verified the form-start event, its channel and page path. Successful forms have their own event; contact-page visits are no longer counted as enquiries. This demonstrates the measurement setup, not an advertising return or a promise of leads.',
      },
      {
        name: 'Pages built to convert',
        url: 'https://construction.mrdgngroup.com',
        detail:
          'Ads only work if the page does. We build the service pages and landing pages our clients send traffic to, such as MR DGN Construction’s building materials pages in Asaba.',
      },
    ],
    localContext: [
      'Search volumes in Abuja are small for many trades, often tens or low hundreds of searches a month. That makes every click count: tight location targeting and negative keywords matter more here than in a big market.',
      'Most Nigerian searchers are on phones and prefer WhatsApp to forms. We use call and WhatsApp as the main actions and track both.',
      'Google bills in naira for Nigerian accounts. You add your own card to your account, so the budget never passes through us.',
    ],
    whyUs: [
      'The account is yours. If you leave, you keep the campaigns, data and history.',
      'Reports distinguish contact clicks, submitted forms and qualified leads confirmed in your enquiry records.',
      'We build websites too, so we can fix the page your ads send people to.',
      'Month to month. No lock-in contract.',
    ],
    faqs: [
      {
        q: 'How much does Google Ads management cost?',
        a: 'In Nigeria our fee is ₦100,000 a month. Your ad budget is separate and paid to Google directly. The pricing page shows the fee in pounds or dollars if you’re abroad.',
      },
      {
        q: 'How much should I spend on Google Ads?',
        a: 'It depends on your trade, your area and how much a customer is worth to you. We look at keyword costs and competitors in your area and recommend a starting budget you can afford, then adjust once we see what an enquiry costs.',
      },
      {
        q: 'Is the ad budget included in your fee?',
        a: 'No. Our fee pays for the work. The budget goes straight to Google from your own card, so you can see every naira spent.',
      },
      {
        q: 'Will Google Ads guarantee me customers?',
        a: 'No one can guarantee that. Ads put you in front of people searching for what you sell; whether they call depends on your offer, price, page and how fast you answer. We track everything so we can see what works and fix what doesn’t.',
      },
      {
        q: 'Should I do SEO or Google Ads first?',
        a: 'Ads bring enquiries quickly but stop when you stop paying. SEO takes longer but keeps working. Many businesses run ads while their SEO builds. We explain the trade-off in [SEO or Google Ads first](/blog/seo-or-google-ads-small-business-nigeria).',
      },
      {
        q: 'Do I own the Google Ads account?',
        a: 'Yes. It’s created in your name, and we work in it as managers. If you stop working with us, you keep everything.',
      },
      {
        q: 'Is there a contract?',
        a: 'No long contract. Ads management runs month to month with 30 days’ notice.',
      },
    ],
    nearby: [
      { label: 'Abuja', href: '/locations/abuja' },
      { label: 'Asaba', href: '/locations/asaba' },
      { label: 'Lagos', href: '/locations/lagos' },
      { label: 'Nigeria', href: '/locations/nigeria' },
    ],
    related: ['facebook-instagram-ads', 'digital-marketing', 'landing-pages', 'local-seo'],
  },
};
