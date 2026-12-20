import type { ServicePageConfig } from '@/lib/services-content';

export const landingPages: ServicePageConfig = {
  slug: 'landing-pages',
  type: 'service',
  title: 'Landing Pages',
  subtitle: 'One page, one offer, built to turn ad clicks into enquiries',
  description:
    'Landing page design in Abuja for offers, launches and promotions: one focused page per offer, with WhatsApp and form tracking so you can see where enquiries come from.',
  detail: {
    metaTitle: 'Landing Page Design in Abuja',
    metaDescription:
      'Landing page design in Abuja: one offer, one page, built to turn visitors from your ads, posts or outreach into WhatsApp enquiries. Tracking included.',
    h1: 'Landing page design in Abuja',
    updated: '2026-12-20',
    keyTakeaways: [
      'A standalone landing page costs ₦120,000. The ₦450,000 Business Website already includes one.',
      'Most pages go live within 3 to 5 business days after we receive the brief. Confirm copywriting, forms and integrations in the quote.',
      'Bring the advert, the exact price or offer, a customer example and the action you want visitors to take.',
    ],
    intro: [
      'If an advert promises delivery in Asaba, the page should tell buyers which areas qualify and how much they need to order. See the [MR DGN bulk order page](https://construction.mrdgngroup.com/promo) or our [website and local SEO offer](/google-business-profile-website-offer).',
    ],
    compare: {
      heading: 'Where should your advert send people?',
      head: ['Customer need', 'Where to send them'],
      rows: [
        ['Ask a quick question about stock', 'Try WhatsApp directly if your team can respond promptly. Count conversations that lead to orders.'],
        ['Check eligibility, price and proof for one offer', 'Use a standalone page with the same terms as the advert and one clear action.'],
        ['Research several services or compare packages', 'Link to the relevant service or pricing page. Reuse an existing page if it answers the question.'],
      ],
    },
    problems: [
      'You’re running your own ads or posting on social media and getting clicks but few enquiries.',
      'Your ads or posts send people to your homepage or Instagram profile.',
      'You can’t tell which ad or offer actually produced a customer.',
      'You have a seasonal promotion, a new estate, a course intake or an event, and need a page fast.',
    ],
    included: [
      {
        title: 'One page, one offer',
        detail:
          'Headline that matches the ad, the offer and price, who it’s for, proof, frequently asked questions and one main call to action.',
      },
      {
        title: 'WhatsApp-first contact',
        detail: 'A WhatsApp button with a pre-filled message naming the offer, plus call and a short form if you want one.',
      },
      {
        title: 'Tracking set up',
        detail:
          'We configure separate events for WhatsApp clicks, phone taps and successful form submissions. Where agreed, we connect the relevant ad platform and test the events.',
      },
      {
        title: 'Fast on mobile data',
        detail: 'Compressed images and a light page, because most visitors in Nigeria arrive on phones using mobile data.',
      },
      {
        title: 'Search-readable',
        detail:
          'The page is server-rendered, so it can also rank and be read by AI tools. Use “noindex” instead for short promotions you don’t want in search.',
      },
    ],
    process: [
      {
        title: 'Offer brief',
        detail: 'You tell us the offer, price, deadline, audience and where your traffic will come from.',
      },
      {
        title: 'Copy and layout',
        detail: 'We write the page around the offer and send a draft for approval.',
      },
      {
        title: 'Build and tracking',
        detail: 'We build the page, connect it to your domain, and test every tracked click.',
      },
      {
        title: 'Launch and adjust',
        detail: 'Once traffic arrives, we review where visitors drop off and suggest changes. Most landing pages go live within 3 to 5 business days of receiving your brief.',
      },
    ],
    pricing: {
      summary:
        'A dedicated lead-generation landing page is included in the Business Website package (₦450,000). Standalone landing pages are priced per page.',
      points: [
        'Standalone landing page: ₦120,000.',
        'What changes the price: copywriting from scratch, number of sections, forms and integrations.',
      ],
    },
    proof: [
      {
        name: 'Website + 2 months of Local SEO offer page',
        url: 'https://www.elevatewebandmarketing.com/google-business-profile-website-offer',
        detail: 'Our own single-offer landing page, with a video, one price and one WhatsApp next step, built with the same structure we use for clients.',
      },
      {
        name: 'MR DGN Construction: bulk cement block offer',
        url: 'https://construction.mrdgngroup.com/promo',
        detail:
          'A single-offer page for buyers ordering in bulk (“Buy 10,000 cement blocks, get 30 free, plus free delivery in Asaba”), with one clear next step.',
      },
      {
        name: 'MR DGN Construction: building in Asaba from abroad',
        url: 'https://construction.mrdgngroup.com/building-in-asaba-from-abroad',
        detail:
          'A page for Nigerians abroad who are building at home and need materials delivered to their site in Asaba without being there.',
      },
    ],
    localContext: [
      'For an Abuja campaign, agree which districts you serve before you spend on ads. Put delivery or visit limits beside the price so buyers can check eligibility before messaging.',
      'Show the naira price beside the offer. If the price varies, explain what the starting amount covers and when a customer needs a quote.',
    ],
    whyUs: [
      'Tracking is part of the build, not an extra, so you know your cost per enquiry.',
      'For a recurring offer, keep the URL stable and update the terms when the offer changes.',
      'Pages are light and fast on mobile data.',
    ],
    faqs: [
      {
        q: 'Do you run the ads too?',
        a: 'Only on request. Most clients run their own promotions or outreach and send people to the page; we build the page and the tracking.',
      },
      {
        q: 'How do I pay, and is there a contract?',
        a: 'Most projects are invoiced. Big projects that run for months are paid 50% upfront and 50% on delivery. We don’t lock you into a long contract.',
      },
      {
        q: 'What is the difference between a landing page and a website?',
        a: 'A website has many pages for people who are exploring. A landing page is one page for one offer, built for people who just clicked an ad. It removes menus and distractions so visitors take one action.',
      },
      {
        q: 'Do I need a landing page if I run my own Facebook or Instagram ads?',
        a: 'Try WhatsApp directly for simple questions. If buyers need to check price, location or eligibility first, test a landing page with the same offer. Compare the cost of qualified conversations across both routes.',
      },
      {
        q: 'Can you track WhatsApp clicks from my page?',
        a: 'Yes. A WhatsApp click shows that someone opened a link. It cannot tell us whether they sent a message. Compare campaign clicks with conversations you received and divide spend by qualified enquiries to calculate their cost.',
      },
      {
        q: 'Can the landing page live on my existing domain?',
        a: 'Yes. We can host it on a page of your current domain, such as yourbusiness.com/offer, or on a subdomain.',
      },
    ],
    related: ['website-design', 'local-seo', 'website-maintenance'],
  },
};
