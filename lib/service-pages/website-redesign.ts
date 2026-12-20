import type { ServicePageConfig } from '@/lib/services-content';

export const websiteRedesign: ServicePageConfig = {
  slug: 'website-redesign',
  type: 'service',
  title: 'Website Redesign',
  subtitle: 'Rebuild an old or invisible site without losing what works',
  description:
    'Website redesign in Abuja: we audit your current site, rebuild it so search engines and AI tools can read it, map old links to their new destinations, and make it easier for customers to contact you.',
  detail: {
    metaTitle: 'Website Redesign in Abuja',
    metaDescription:
      'Website redesign in Abuja from ₦250,000. Get a free review of your slow pages, enquiry forms, existing search traffic and redirects before you rebuild.',
    h1: 'Website redesign in Abuja',
    updated: '2026-12-20',
    keyTakeaways: [
      'Start with a free review. Send a page customers struggle with and the action they should be able to finish.',
      'Small redesigns start at ₦250,000. A larger business site typically costs ₦450,000. We quote complex migrations separately.',
      'We check clicks, forms and important URLs before and after launch. Rankings can fluctuate while Google processes changes.',
    ],
    evidenceIds: ['real-estate-abuja-asaba'],
    intro: [
      'Try requesting a quote on your own phone. If the form fails on an otherwise useful page, fix the form first. If every service sends visitors to the same confusing page, review the structure before choosing a new design.',
      'For [MR DGN Group](https://www.mrdgngroup.com), our check found no readable homepage text in the original HTML. After the rebuild it found over 400 words. That tells us what the server delivered. Search Console shows whether people actually found it.',
    ],
    compare: {
      heading: 'Repair one page or rebuild the site?',
      head: ['What you find', 'What to do next'],
      rows: [
        ['The site gets visitors but the enquiry form fails', 'Test delivery to your inbox and check the confirmation message. Ask for a repair quote before replacing the site.'],
        ['Visitors cannot find a service or example of your work', 'Map the tasks to a smaller set of pages. Compare a four-page Starter rebuild with the Business package if you need a campaign page.'],
        ['Important pages are missing from Google', 'Check URL Inspection, indexing rules and the rendered page first. Changing the design alone may leave the problem in place.'],
      ],
    },
    problems: [
      'Your site was built with Lovable, Bolt, a Vite or React template, or another tool, and it doesn’t appear in Google or AI answers.',
      'It looks outdated next to competitors, or doesn’t match your current brand.',
      'Visitors can’t find your prices, location or WhatsApp number.',
      'It’s slow on a phone, especially on mobile data.',
      'Every small text change needs a developer and takes days.',
      'You’re worried a redesign will lose the Google traffic you already have.',
    ],
    included: [
      {
        title: 'Free before-and-after audit',
        detail:
          'We run our crawler check on your current site and record the words, headings and links in the original HTML, plus your titles, sitemap and structured data.',
      },
      {
        title: 'Keep what already ranks',
        detail:
          'We list your pages that get traffic in Search Console, keep their content, and set up 301 redirects from every old address that changes, so visitors and search engines can reach the closest relevant replacement.',
      },
      {
        title: 'Rebuild on a server-rendered stack',
        detail:
          'Pages are rebuilt in Next.js, so the full text reaches search engines and AI crawlers on the first request. If you need to keep your current stack, we can add pre-rendering instead.',
      },
      {
        title: 'Clearer structure and contact paths',
        detail:
          'One page per service, prices or price ranges where you’re happy to publish them, and WhatsApp, call and quote buttons on the first screen.',
      },
      {
        title: 'Design refresh',
        detail: 'A modern layout in your brand colours and fonts, with real photos of your work instead of stock images.',
      },
      {
        title: 'Relaunch checks',
        detail: 'Sitemap resubmitted to Google and Bing, redirects tested, and our crawler check run again to confirm the fix.',
      },
    ],
    process: [
      {
        title: 'Audit',
        detail: 'We check your current site and send you a short report with what’s working and what’s blocking you.',
      },
      {
        title: 'Plan',
        detail: 'We agree which pages stay, which merge, which are new, and how each old address redirects.',
      },
      {
        title: 'Design and rebuild',
        detail: 'We redesign and rebuild on a preview link while your current site stays live.',
      },
      {
        title: 'Switch over',
        detail: 'We move the domain to the new site, turn on redirects and resubmit the sitemap.',
      },
      {
        title: 'Watch the first month',
        detail: 'We check Search Console for errors and lost pages for 30 days after launch, included in the price.',
      },
    ],
    pricing: {
      summary:
        'Most redesigns follow our Starter (₦250,000) or Business (₦450,000) website packages, depending on how many pages you need.',
      points: [
        'Small business site redesign: from ₦250,000, using our standard website packages.',
        'Larger sites, e-commerce or a move away from a JavaScript-only app: quoted after a free audit, usually ₦600,000 to ₦1,000,000.',
        'What changes the price: the number of pages to migrate, redirects needed, and whether new copy and photos are required.',
      ],
    },
    proof: [
      {
        name: 'MR DGN Group',
        url: 'https://www.mrdgngroup.com',
        detail:
          'The site was a JavaScript-only app: our crawler check found 0 readable words, no heading and no links in what search engines received. After the rebuild, the homepage serves over 400 words of real content and passes every blocking check.',
      },
      {
        name: 'MR DGN Construction',
        url: 'https://construction.mrdgngroup.com',
        detail:
          'Rebuilt around what buyers search for, with a page title targeting “Building Materials in Asaba” and over 600 words readable by search engines.',
      },
    ],
    localContext: [
      'For an Abuja service business, test one journey from a mobile search to a booking. Check the service area, opening hours and the phone number on the destination page.',
      'We keep redesigns light for mobile data, and we add the trust details local customers check before they pay: a real address with a landmark, CAC registration, named staff and real photos.',
    ],
    whyUs: [
      'We measure your site before and after with the same crawler check, so you can see the difference in numbers.',
      'We test old links against their new destinations and compare search clicks after launch.',
      'We check rendering, mobile navigation and enquiry forms before recommending design work.',
      'Fixed prices in naira, agreed before we start.',
    ],
    faqs: [
      {
        q: 'How much does a website redesign cost?',
        a: 'We give you a fixed price after the free audit, because it depends on how many pages you have and how much has to be rebuilt. For a sense of scale, our new-build packages are a Starter Website at ₦250,000 and a Business Website at ₦450,000, with the search engine setup included; the [pricing page](/pricing) shows them in pounds or dollars if you’re abroad. For what other agencies charge, see our guides to [website costs in Nigeria](/blog/website-cost-in-nigeria-2026) and [website costs in the UK](/guides/website-cost-uk).',
      },
      {
        q: 'Should I redesign my website or just pay for maintenance?',
        a: 'A [website care plan](/services/website-maintenance) covers routine upkeep. If customers struggle across several pages, review the structure and request a redesign quote. Use these [seven checks](/blog/website-redesign-signs-its-time) to prepare.',
      },
      {
        q: 'How soon will I see results?',
        a: 'We can test links and forms at launch. Google needs time to recrawl changed pages. Compare the same URLs and queries in Search Console over equal periods, then check how many enquiries became customers.',
      },
      {
        q: 'How do I pay, and is there a contract?',
        a: 'Most projects are invoiced. Big projects that run for months are paid 50% upfront and 50% on delivery. We don’t lock you into a long contract.',
      },
      {
        q: 'Will I lose my Google rankings if I redesign my website?',
        a: 'Rankings may change. We preserve useful URLs, redirect moved pages to relevant replacements and check for missing pages after launch. [Google’s site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) explains why rankings can fluctuate.',
      },
      {
        q: 'My site was built with Lovable or another AI builder. Can you fix it?',
        a: 'Yes. Google can render JavaScript. We compare the initial HTML with the rendered page in URL Inspection before deciding whether to fix an indexing rule, adjust rendering or rebuild. See our [website indexing guide](/guides/lovable-wix-squarespace-seo).',
      },
      {
        q: 'How do I know if search engines can read my current site?',
        a: 'Send us your URL for a free check of the text, headings and links in the initial HTML. For Google specifically, compare the result with the rendered version in Search Console’s URL Inspection tool.',
      },
      {
        q: 'Can you redesign the site without changing my domain or email?',
        a: 'Yes. Your domain and your business email stay the same. We only change where the domain points for the website.',
      },
    ],
    nearby: [
      { label: 'Abuja', href: '/locations/abuja' },
      { label: 'Katampe Extension', href: '/locations/katampe-extension' },
      { label: 'Guzape', href: '/locations/guzape' },
      { label: 'Asaba', href: '/locations/asaba' },
      { label: 'Okpanam', href: '/locations/okpanam' },
      { label: 'Lagos', href: '/locations/lagos' },
    ],
    related: ['website-design', 'local-seo', 'website-maintenance', 'landing-pages'],
  },
};
