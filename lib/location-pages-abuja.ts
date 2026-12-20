import type { ServicePageConfig } from '@/lib/services-content';

/**
 * Abuja-area and Lagos location pages (added 9 November 2026).
 * Each page carries facts only it can carry: its own search data, its own client work, its own questions.
 * Sources: seo/research-2026-11-09.md, seo/data/, and Ufuoma's answers of 9 Nov 2026 (see seo/decisions.md).
 */

const PRICING_POINTER = {
  summary:
    'The same fixed packages everywhere. The pricing page shows them in naira for Nigeria, and in pounds or dollars if you’re abroad.',
  points: [
    'Every website build includes the first month of [Website Care](/services/website-maintenance). Continuing costs ₦30,000 per month in Nigeria and requires your approval. Local SEO is separate.',
    'Starter Website: four pages, a year of domain, Google Business Profile setup and core SEO',
    'Business Website: more pages, landing-page support and lead tracking',
    'Local SEO Plan: Google, Bing, Apple and Facebook profiles set up and kept in step, review help and a monthly report',
    'New website and local SEO together: the [website + 2 months of Local SEO offer](/google-business-profile-website-offer)',
    'Google Ads and Facebook & Instagram Ads management, priced per platform; your ad spend is separate',
  ],
};

const UPDATED = '2026-12-20';

export const abujaLocationPages: Record<string, ServicePageConfig> = {
  abuja: {
    slug: 'abuja',
    type: 'service',
    title: 'Web Design & SEO in Abuja',
    subtitle: 'Websites and local SEO for businesses across the FCT',
    description:
      'Web design and local SEO in Abuja: websites Google and ChatGPT can read, a Google Business Profile that matches them, and monthly reports on who called you.',
    detail: {
      metaTitle: 'Web Design & SEO in Abuja',
      metaDescription:
        'Meet your website designer at your Abuja business. Compare four-page websites from ₦250,000, lead tracking and local SEO for an existing site.',
      h1: 'Website design and local SEO in Abuja',
      updated: '2026-12-20',
      keyTakeaways: [
        'Inspect an Abuja project before meeting us. Try finding a vacancy on [FP Conglomerate](https://www.fpconglomerate.com) or a product at [BSG](https://experiencebsg.com).',
        'Our founder, Ufuoma Onakpoyan, works in Abuja and visits your business by appointment. Our office is in Asaba.',
        'Your first discovery visit is free. We usually meet within 24 hours of booking, subject to availability.',
        'Starter websites cost ₦250,000 and usually take 7 to 10 business days. Business websites cost ₦450,000 and usually take 2 to 4 weeks.',
      ],
      intro: [
        'Bring a recent customer question to your free Abuja visit. Show us the search, the page they opened and where they got stuck. We can then discuss whether to fix a listing, change the page or build a new site.',
        'Compare [website packages](/pricing) or see what our [Abuja local SEO review](/services/local-seo) covers.',
      ],
      compare: {
        heading: 'What should we check at your Abuja appointment?',
        head: ['Your situation', 'Where to start'],
        rows: [
          ['People cannot find your premises', 'Show us your Maps pin, opening hours and entrance. Check the directions first. Local SEO setup costs ₦70,000 if you need help.'],
          ['Customers keep asking to see past work', 'Bring three projects you can publish. A ₦250,000 Starter site can show your work and take WhatsApp enquiries.'],
          ['You advertise several services', 'Bring an advert and its destination page. The ₦450,000 Business package includes a landing page and enquiry tracking.'],
        ],
      },
      problems: [
        'You run a business in Abuja, such as a clinic, a law firm, an estate agency, a school or a contractor, and customers can’t find you when they search.',
        'Your competitors in Wuse, Garki or Gwarinpa show on Google Maps and you don’t.',
        'Google has indexed your homepage but the pages for your main services are missing from search.',
      ],
      included: [
        {
          title: 'Pages organised around your services',
          detail:
            'We group related services together. When a service has its own process, examples and pricing, we give it a dedicated page so a customer can make a decision there.',
        },
        {
          title: 'Google Business Profile set up or cleaned up',
          detail:
            'Categories, services, hours, photos and a description that match your website. If you visit customers and never receive them at your premises, we set you up as a service-area business with your address hidden, which is what Google’s rules ask for.',
        },
        {
          title: 'Pages Google and AI tools can read',
          detail:
            'Server-rendered pages, so the text is in the HTML and not only produced by JavaScript, plus a sitemap submitted to Google Search Console and Bing Webmaster Tools.',
        },
        {
          title: 'Listings Abuja buyers check',
          detail:
            'The same name, address and phone number on Google, Bing, Apple Maps, Facebook and Nigerian directories such as VConnect and Finelib. We check for old contact details that could send customers to the wrong place.',
        },
        {
          title: 'A way to ask for honest reviews',
          detail:
            'A short WhatsApp message and a QR card your staff can use with every customer. We never write reviews or tell customers what to say.',
        },
        {
          title: 'Reports on calls and messages',
          detail:
            'We separate recorded calls and submitted forms from clicks on phone and WhatsApp buttons. We report the source when it is available.',
        },
      ],
      process: [
        {
          title: 'Free check',
          detail:
            'Send your business name on WhatsApp. We search for you on Google, Maps and ChatGPT and tell you what we find.',
        },
        {
          title: 'Plan the pages',
          detail:
            'We list every service you want customers to find and match each one to a page and to your Google profile.',
        },
        {
          title: 'Build and submit',
          detail:
            'Starter sites usually take 7 to 10 business days and Business sites 2 to 4 weeks. On launch day we submit the sitemap and check that Google can index every page.',
        },
        {
          title: 'Watch and improve',
          detail:
            'We check Search Console for at least a month, see which searches you appear for, and strengthen the pages that are close to page 1.',
        },
      ],
      pricing: PRICING_POINTER,
      proof: [
        {
          name: 'Mansa Luxe Realty, Abuja and Asaba',
          url: 'https://mansaluxerealty.mrdgngroup.com',
          detail:
            'For our own property business, we built separate pages for homes in Abuja and land in Asaba. A buyer can inspect listing details and enquire about a specific home.',
        },
        {
          name: 'FP Conglomerate, Abuja',
          url: 'https://www.fpconglomerate.com',
          detail:
            'A conglomerate based in Abuja. We built its marketing site with lead capture, a blog, careers and a staff admin portal, running on its own API rather than a third-party CMS.',
        },
        {
          name: 'BSG Beelicious Signatures Global, Abuja',
          url: 'https://experiencebsg.com',
          detail:
            'An Abuja fragrance and home-scent brand. We built its online store with product collections. Their Google review: “I love the website they created for my business. Very professional.”',
        },
        {
          name: 'MR DGN Construction, Asaba and Abuja',
          url: 'https://construction.mrdgngroup.com',
          detail:
            'A building materials and construction company that works on projects in Asaba and Abuja. Separate pages for cement, blocks, pavers and delivery, each written around what buyers ask.',
        },
        {
          name: 'Two enquiries about Google visibility, November 2026',
          detail:
            'Two business owners messaged us within a few days of each other asking how to get found on Google and get more clients. One told us ChatGPT had suggested us. We didn’t ask what she typed, so we can’t tell you the exact question.',
        },
      ],
      evidenceIds: ['real-estate-abuja-asaba'],
      localHeading: 'What to bring to your Abuja website consultation',
      localContext: [
        'Bring your current website or Instagram page, a sample customer question and the price or quote details you normally send in reply. You can leave out customer names and phone numbers.',
        'For an estate agent, we can walk through a listing on a phone and check whether the buyer can find the asking price, area and inspection contact. For a retailer, we can check how a buyer selects a product and confirms delivery before paying.',
        'If you already have a Google Business Profile, share the public Maps link. We can compare the phone number, business hours and service area with your website during the visit.',
      ],
      whyUs: [
        'We show you the Search Console numbers from our own client work, with the chart above.',
        'We build the site and do the SEO, so nobody blames the other party when it doesn’t rank.',
        'No long contracts. Normal projects are invoiced; large builds are 50% upfront and 50% on delivery.',
      ],
      faqs: [
        {
          q: 'Do you have an office in Abuja?',
          a: 'Not yet. Our founder lives and works in Abuja and meets clients at their business. Our office is in Asaba, at MR DGN’s office by Okpanam City Gate.',
        },
        {
          q: 'Can you visit my business in Abuja? Is it free?',
          a: 'Yes. The first visit is a free discovery meeting: we see how customers find you now and tell you what we would change. We usually come within 24 hours of booking, depending on the schedule and when suits you, anywhere in Abuja.',
        },
        {
          q: 'How long does SEO take to work in Abuja?',
          a: 'Google needs time to recrawl pages. We check indexing first, then compare visibility, clicks and actual enquiries over successive months. Competitive searches can take longer and no position is guaranteed.',
        },
        {
          q: 'Can you get my Abuja business recommended by ChatGPT?',
          a: 'We can check whether public pages are accessible and business details agree across sources. Recommendations vary by question and session. We cannot promise inclusion.',
        },
        {
          q: 'How much does a website cost in Abuja?',
          a: 'The same as anywhere in Nigeria with us. The pricing page lists the fixed packages; the Starter Website includes Google Business Profile setup.',
        },
        {
          q: 'Do I need an office in Abuja to show on Google Maps?',
          a: 'You can qualify if you visit customers in person and hide your address when you do not receive visitors. Online-only businesses are ineligible. To display an address, check Google’s requirements for permanent signage, staffing and customer access.',
        },
        {
          q: 'Do you only work with real estate businesses?',
          a: 'No. Mansa Luxe is our Abuja example because it’s the work we can show in numbers. In Abuja we have also built for FP Conglomerate, a conglomerate, and BSG, a fragrance brand with an online store, and elsewhere for building-materials suppliers, coaches, a health store and non-profits.',
        },
        {
          q: 'How will I know it’s working?',
          a: 'We compare search impressions and visits with submitted forms and confirmed enquiries. We label WhatsApp clicks separately because someone can open a chat without sending a message.',
        },
      ],
      nearby: [
        { label: 'Elevate home: Abuja and Asaba', href: '/' },
        { label: 'Katampe Extension', href: '/locations/katampe-extension' },
        { label: 'Guzape', href: '/locations/guzape' },
        { label: 'Asaba', href: '/locations/asaba' },
        { label: 'Lagos', href: '/locations/lagos' },
        { label: 'All of Nigeria', href: '/locations/nigeria' },
      ],
      related: ['local-seo', 'website-design', 'website-redesign', 'ecommerce'],
    },
  },

  'katampe-extension': {
    slug: 'katampe-extension',
    type: 'service',
    title: 'Web Design & SEO in Katampe Extension, Abuja',
    subtitle: 'For estate agents, developers and the businesses that serve Katampe residents',
    description:
      'Websites and local SEO for businesses in Katampe Extension, Abuja, from the team that built Mansa Luxe Realty’s Katampe Extension pages.',
    detail: {
      metaTitle: 'Web Design & SEO in Katampe Ext., Abuja',
      metaDescription:
        'We built Mansa Luxe Realty’s Katampe Extension pages, which ChatGPT now names for property there. Websites and local SEO for Katampe businesses.',
      h1: 'Web design and SEO in Katampe Extension, Abuja',
      updated: UPDATED,
      keyTakeaways: [
        'We built the Katampe Extension area guide and listing pages for Mansa Luxe Realty, which markets four 5-bedroom homes there.',
        'In our tests in November 2026, ChatGPT named Mansa Luxe first or second for property in Katampe Extension.',
        '“Katampe Extension” gets about 8,100 Google searches a month in Nigeria. “House for sale in Katampe Extension” gets about 20, and property portals hold that first page.',
        'The opening for a Katampe business is the area search itself: guides, videos and pages with facts nobody else publishes.',
      ],
      intro: [
        'Katampe Extension is where most of our real estate SEO work has happened. Mansa Luxe Realty sells homes there, and we built the pages that describe the district, its roads and what’s around it, and each property for sale.',
        'If you sell property in Katampe Extension, or you run a business residents use, this page explains what we’ve learned about getting found for Katampe searches.',
      ],
      problems: [
        'You’re an estate agent or developer with Katampe Extension listings, and buyers only find them on property portals.',
        'You run a gym, clinic, school, restaurant or service that Katampe residents use, and you don’t appear when they search nearby.',
        'You post listings on Instagram and WhatsApp but have no website that Google or ChatGPT can read.',
      ],
      included: [
        {
          title: 'An area page with first-hand facts',
          detail:
            'For Mansa Luxe that meant the roads buyers ask about, such as Aminu Sale Road, what is nearby, such as Kahera Country Club on Patrick Yakowa Street, how long homes take to sell, and what buyers ask most (whether the area is safe). Portals don’t publish that.',
        },
        {
          title: 'One page per listing or service',
          detail:
            'Each property or service gets its own page with real photos, the asking price where you publish one, and an enquiry button. We don’t create several pages chasing the same search, because Google then can’t tell which one to rank.',
        },
        {
          title: 'Portal listings that point back to you',
          detail:
            'Nigeria Property Centre and PropertyPro hold most of page 1 for “house for sale in Katampe Extension”. We list your properties there too, with a link to your own page, so you appear on page 1 through them while your site builds up.',
        },
        {
          title: 'Video for the area search',
          detail:
            'YouTube videos rank on page 1 for “Katampe Extension”. A walkthrough with an exact title and a written description, embedded on your area page, can reach that search faster than a new page alone.',
        },
      ],
      process: [
        {
          title: 'Free check',
          detail: 'We search your business and your listings on Google and ChatGPT from an Abuja location and show you what comes up.',
        },
        {
          title: 'Area page and listings',
          detail: 'We write the area page with you, using what you know about Katampe, and build a page per listing.',
        },
        {
          title: 'Portals, video and reports',
          detail: 'We set up the portal listings, help plan the video, and report monthly on enquiries.',
        },
      ],
      pricing: PRICING_POINTER,
      proof: [
        {
          name: 'Mansa Luxe Realty: Katampe Extension',
          url: 'https://mansaluxerealty.mrdgngroup.com/katampe-extension-abuja-property',
          detail:
            'The area guide lists four 5-bedroom detached duplexes for sale (asking prices of ₦400 million to ₦1.3 billion, 27 October 2026) and what the agency has learned selling there. Search Console shows the Katampe Extension pages appearing for Katampe searches, and we’re now combining them into one stronger page.',
        },
      ],
      evidenceIds: ['real-estate-abuja-asaba'],
      localHeading: 'What Katampe Extension searches look like',
      localContext: [
        'On 9 November 2026, “house for sale in Katampe Extension” and “land for sale in Katampe Extension” showed only property portals on page 1: six of the top ten results were Nigeria Property Centre. A single agency site won’t outrank them for that search, so we use the portals rather than fight them.',
        'The search for the district name is different. About 8,100 people a month search “Katampe Extension”, and page 1 has area guides, Facebook posts and two YouTube videos. People also search “where is Katampe Extension located” and “how much is land in Katampe”. Those are questions an agent who works there can answer better than a portal.',
        'We’ve also learned to keep one page per question. Mansa Luxe had six pages that all appeared for “Katampe Extension”, and none of them averaged a page 1 position. We’re merging them into one strong area page.',
      ],
      whyUs: [
        'We’ve done this exact work in Katampe Extension, with the Search Console data to show for it.',
        'Ufuoma, our founder, also works in Abuja real estate, so we know what buyers ask.',
        'We never invent reviews, prices or sales figures for a listing.',
      ],
      faqs: [
        {
          q: 'Can my agency rank for “house for sale in Katampe Extension”?',
          a: 'Not quickly with your own site: property portals own that page. List your properties on the portals with a link to your site, and build your own area page to rank for the district name and the questions buyers ask.',
        },
        {
          q: 'What should a Katampe Extension area page include?',
          a: 'Facts from someone who works there: popular roads, what’s nearby, safety, how long sales take, and what is for sale now. The more of it nobody else publishes, the more likely Google and ChatGPT are to use it.',
        },
        {
          q: 'Do you only work with estate agents in Katampe?',
          a: 'No. Any business that serves Katampe residents can use the same approach: a page per service and a profile that matches it.',
        },
        {
          q: 'How much does it cost?',
          a: 'Our packages are fixed and listed on the pricing page. Portal listing fees, if any, are paid to the portal.',
        },
      ],
      nearby: [
        { label: 'Abuja', href: '/locations/abuja' },
        { label: 'Guzape', href: '/locations/guzape' },
        { label: 'Asaba', href: '/locations/asaba' },
      ],
      related: ['local-seo', 'website-design', 'website-redesign', 'landing-pages'],
    },
  },

  guzape: {
    slug: 'guzape',
    type: 'service',
    title: 'Web Design & SEO in Guzape, Abuja',
    subtitle: 'For property sellers and premium businesses in Guzape',
    description:
      'Websites and local SEO for businesses in Guzape, Abuja: listing pages, area guides and a Google profile that match what buyers search.',
    detail: {
      metaTitle: 'Web Design & SEO in Guzape, Abuja',
      metaDescription:
        'Websites and local SEO for Guzape businesses. A small Guzape-only site ranks #1 for Guzape house searches; we show how to build one that can compete.',
      h1: 'Web design and SEO in Guzape, Abuja',
      updated: UPDATED,
      keyTakeaways: [
        'About 50 people a month search “house for sale in Guzape”, and about 12,100 search “Guzape”.',
        'On 9 November 2026 the #1 result for “house for sale in Guzape” was a small site about Guzape alone, ahead of the big portals.',
        'We built the Guzape listing and price guide for Mansa Luxe Realty, which has a 5-bedroom detached duplex there asking ₦900 million.',
        'A focused site with first-hand detail can win in Guzape, which is harder in Gwarinpa or Katampe.',
      ],
      intro: [
        'Guzape is one of the few Abuja districts where a small, focused website already beats the property portals on Google. On 9 November 2026 the top result for “house for sale in Guzape” was a site about Guzape alone.',
        'We built the Guzape pages for Mansa Luxe Realty: a listing for a 5-bedroom detached duplex and a guide to how Guzape asking prices have moved. If you sell or serve in Guzape, here is how we’d approach it.',
      ],
      problems: [
        'You sell or let property in Guzape and depend on portals and word of mouth for buyers.',
        'You run a premium service in Guzape, such as interiors, security, a clinic or a school, and wealthy residents can’t find you online.',
        'Your site lists Guzape among ten districts on one page, so Google doesn’t rank it for any of them.',
      ],
      included: [
        {
          title: 'A Guzape page that answers buyers first',
          detail:
            'Asking prices and how they’ve moved, what a buyer gets for the price, how long sales take in your experience, and what to check before paying.',
        },
        {
          title: 'Listing pages with real photos',
          detail:
            'Each property gets its own page with its own photos and an enquiry button. We never use construction photos as if they showed the finished house.',
        },
        {
          title: 'Google Business Profile and listings',
          detail:
            'Set up to match the website, with the same name, address and phone number everywhere.',
        },
      ],
      process: [
        { title: 'Free check', detail: 'We look at the Guzape search results with you and see where you could fit.' },
        { title: 'Build', detail: 'A Guzape page, listing pages and your profile, usually within 2 to 4 weeks.' },
        { title: 'Report', detail: 'Monthly reports on the searches you appear for and the enquiries they bring.' },
      ],
      pricing: PRICING_POINTER,
      proof: [
        {
          name: 'Mansa Luxe Realty: Guzape',
          url: 'https://mansaluxerealty.mrdgngroup.com/guides/guzape-abuja-property-prices-then-and-now',
          detail:
            'A 5-bedroom fully detached duplex in Guzape asking ₦900,000,000, and a price guide comparing Guzape asking prices then and now. In the agency’s experience its last Guzape sale took about nine months.',
        },
      ],
      localHeading: 'What Guzape searches look like',
      localContext: [
        'For “house for sale in Guzape” (about 50 searches a month), page 1 on 9 November 2026 had a Guzape-only site at #1, then Jiji, Nigeria Property Centre and PropertyPro, plus a YouTube tour of Guzape homes. A site that covers one district well can sit above the portals.',
        'Far more people search the district name: about 12,100 a month for “Guzape”. Most of them want to know what the area is like before they think about buying, which is a reason to publish an honest area guide.',
      ],
      whyUs: [
        'We’ve built real Guzape listing and price pages, not a template with the district name swapped in.',
        'We tell you which searches you can realistically win before you pay for anything.',
      ],
      faqs: [
        {
          q: 'Is it worth building a site just for Guzape?',
          a: 'If most of your listings or customers are in Guzape, a site or section focused on it can compete; the current #1 result for Guzape house searches is exactly that. If you sell across Abuja, one strong page per district you actually sell in works better.',
        },
        {
          q: 'How long does it take to show up for Guzape searches?',
          a: 'In our experience Google starts showing a properly built site about three weeks after it’s submitted to Search Console. Reaching page 1 for a district search usually takes longer, and we don’t promise a date.',
        },
        {
          q: 'Can you write about Guzape prices for my site?',
          a: 'Yes, from your own asking prices and experience, marked as such. We don’t publish sale prices you haven’t agreed to share, and we don’t invent market figures.',
        },
      ],
      nearby: [
        { label: 'Abuja', href: '/locations/abuja' },
        { label: 'Katampe Extension', href: '/locations/katampe-extension' },
      ],
      related: ['website-design', 'local-seo', 'landing-pages', 'website-maintenance'],
    },
  },

  okpanam: {
    slug: 'okpanam',
    type: 'service',
    title: 'Web Design & SEO in Okpanam, Asaba',
    subtitle: 'For building-materials sellers, builders and trades around Okpanam',
    description:
      'Websites and local SEO for businesses in Okpanam, Asaba, from our office by Okpanam City Gate and the team behind MR DGN Construction’s site.',
    detail: {
      metaTitle: 'Web Design & SEO in Okpanam, Asaba',
      metaDescription:
        'Our office is by Okpanam City Gate. We built MR DGN Construction’s site, which ChatGPT lists first for cement blocks in Asaba. Websites and SEO for Okpanam.',
      h1: 'Web design and SEO in Okpanam, Asaba',
      updated: '2026-12-20',
      keyTakeaways: [
        'Our office address is MR DGN’s office: Jossie Excel School, after Okpanam City Gate by the Express, Asaba.',
        'We built the website for MR DGN Construction, a building-materials supplier in Okpanam. ChatGPT listed it first when asked where to buy cement blocks in Asaba with delivery (our test, 6 November 2026).',
        'Its site appears in Google’s AI Overviews: 279 times from May to October 2026.',
        'Okpanam and Asaba searches are small, so a business that does the basics well can be found quickly.',
      ],
      intro: [
        'Okpanam is where our Asaba work is based. Our office address is MR DGN’s office by Okpanam City Gate, and MR DGN Construction, which sells cement, blocks and sand from the same area, is one of our clients.',
        'Most businesses around Okpanam that we talk to sell to builders and people building at home: materials, transport, labour and fittings. Many of their customers live in Abuja, Lagos or abroad and choose a supplier online before they ever visit.',
      ],
      problems: [
        'You sell building materials or a trade service around Okpanam and customers only find you by word of mouth.',
        'People building in Asaba from Abuja or abroad can’t check your prices, delivery or stock online.',
        'Your shop isn’t on Google Maps, or the pin is in the wrong place.',
      ],
      included: [
        {
          title: 'A page for each product or service',
          detail:
            'For MR DGN that meant separate pages for cement, blocks, pavers and delivery in Asaba, plus one for Okpanam, each written around what buyers ask.',
        },
        {
          title: 'Google Business Profile at your yard or shop',
          detail: 'Correct pin, categories, products, photos and opening hours, and help with Google’s video verification.',
        },
        {
          title: 'Facts AI tools can repeat',
          detail:
            'Clear text about what you sell, where you deliver and how to order, on pages ChatGPT can read. That’s what put MR DGN at the top of ChatGPT’s answer for cement blocks.',
        },
      ],
      process: [
        { title: 'Free check', detail: 'We search for you on Google, Maps and ChatGPT and send you what we find.' },
        { title: 'Build', detail: 'Starter sites usually launch in 7 to 10 business days.' },
        { title: 'Keep improving', detail: 'On the Local SEO Plan we keep your profiles active, help you answer reviews and report on enquiries.' },
      ],
      pricing: PRICING_POINTER,
      proof: [
        {
          name: 'MR DGN Construction & Developers, Okpanam',
          url: 'https://construction.mrdgngroup.com',
          detail:
            'In September 2026 a buyer found the company through ChatGPT and enquired about concrete blocks. On 6 November 2026 we asked ChatGPT “Where can I buy cement blocks in Asaba with delivery?” and MR DGN Construction was the first answer.',
        },
      ],
      localHeading: 'Getting found around Okpanam',
      localContext: [
        'Google reports almost no measurable search volume for Okpanam and Asaba trade searches. That doesn’t mean nobody searches; it means the searches are spread over many small phrases, and ChatGPT questions don’t show up in Google’s numbers at all. MR DGN’s first ChatGPT customer came from exactly that kind of search.',
        'Customers here describe places by landmarks, such as City Gate, the Express and Okpanam Road. We use those names on your pages where they’re true for you.',
      ],
      whyUs: [
        'Our office is in Okpanam, and our proof is a supplier on the same road.',
        'We know how builders and home-builders abroad search for materials, because we’ve watched the data for MR DGN.',
      ],
      faqs: [
        {
          q: 'Can I visit your office in Okpanam?',
          a: 'Yes, any time, at MR DGN’s office: Jossie Excel School, after Okpanam City Gate by the Express. Ask for Elevate Web & Marketing and the team will call us. Most projects run over WhatsApp and calls.',
        },
        {
          q: 'My customers are mostly in Abuja and abroad. Can a website help?',
          a: 'Yes. They can’t visit your yard first, so they decide from your website, your Google reviews and what ChatGPT says. MR DGN’s ChatGPT enquiry came from a buyer who searched before contacting anyone.',
        },
        {
          q: 'How much does it cost?',
          a: 'Our fixed packages are on the pricing page. The Starter Website includes Google Business Profile setup.',
        },
      ],
      nearby: [
        { label: 'Asaba', href: '/locations/asaba' },
        { label: 'Abuja', href: '/locations/abuja' },
      ],
      related: ['local-seo', 'website-design', 'ecommerce', 'website-maintenance'],
    },
  },

  lagos: {
    slug: 'lagos',
    type: 'service',
    title: 'SEO & Web Design in Lagos',
    subtitle: 'Remote support for Lagos businesses, from the first search to the first enquiry',
    description:
      'Local SEO and website design for Lagos businesses. Compare setup fees, monthly support and website packages before requesting a quote.',
    detail: {
      metaTitle: 'SEO Services & Website Design in Lagos',
      metaDescription:
        'Local SEO for Lagos businesses costs ₦70,000 to set up and ₦30,000 for ongoing monthly support. Compare website options from ₦250,000 and see our Lagos project.',
      h1: 'SEO services and website design for Lagos businesses',
      updated: '2026-12-20',
      intro: [
        'Already have a website? Local SEO setup costs ₦70,000. We check how your services appear on Google and whether customers can reach you from the pages they find.',
        'Send your website, the service you want to sell and the parts of Lagos you cover. We’ll review them remotely before recommending any paid work.',
      ],
      keyTakeaways: [
        'Our Lagos example is the [SOCASEMP donation platform](https://donate.socasemp.org). It shows our development work. We do not have Lagos ranking data for this project.',
        'Optional management costs ₦30,000 per month for profile updates, review support and reporting.',
        'A four-page website costs ₦250,000 and usually takes 7 to 10 business days. Basic SEO and eligible Google Business Profile setup are included.',
        'An online store with checkout starts at ₦600,000. If you confirm stock manually, a WhatsApp enquiry may be enough.',
        'Our office is in Asaba. We work with Lagos clients by WhatsApp and video call.',
      ],
      headings: {
        included: 'What we check before recommending a rebuild',
        process: 'How a remote review works',
        pricing: 'What you pay for local SEO in Lagos',
        proof: 'Our Lagos project and a separate search example',
      },
      problems: [
        'Customers find your business by name but miss it when they search for a service.',
        'Your website gets visits but few people request a quote.',
        'Buyers ask about delivery fees and stock before they can place an order.',
      ],
      included: [
        {
          title: 'The search and the page it opens',
          detail: 'We compare the searches in Google Search Console with the pages people reach. A buyer looking for office cleaning in Ikeja needs service coverage, availability and a quote option on the page they open.',
        },
        {
          title: 'Your Google Maps listing',
          detail: 'We check eligibility, ownership, category, phone number and the areas you actually serve. If you travel to customers, we check whether your address should be hidden.',
        },
        {
          title: 'The enquiry on a phone',
          detail: 'We follow the call, WhatsApp or checkout process. A working button still loses buyers if the number is wrong, the delivery fee is unclear or nobody receives the order.',
        },
      ],
      compare: {
        heading: 'Do you need SEO, a new website or a shop?',
        head: ['Your situation', 'Where to start'],
        rows: [
          ['A working website that local buyers rarely find', 'Local SEO setup, ₦70,000. Keep the existing site if it does the job.'],
          ['You quote each job after a conversation', 'Starter Website, ₦250,000 for four pages with phone and WhatsApp contact.'],
          ['You need separate service pages and enquiry tracking', 'Business Website, ₦450,000 for up to six core pages plus a landing page.'],
          ['Customers can choose products and pay immediately', 'Online store, ₦600,000 with product pages, checkout and order alerts.'],
        ],
      },
      process: [
        { title: 'Share a real search', detail: 'Send your site or profile and one phrase a customer would use. We start with a free check.' },
        { title: 'Agree on the priority', detail: 'We explain which page or listing needs attention and agree on scope and price before work begins.' },
        { title: 'Check the result', detail: 'Test the enquiry path with us on your phone. On the monthly plan, compare the same searches over time and check which calls turned into qualified leads.' },
      ],
      pricing: {
        summary: 'Setup costs ₦70,000. With three months of optional management, the total is ₦160,000.',
        points: [
          '₦70,000 once for [local SEO setup](/services/local-seo), including eligible listings, website alignment and guidance on asking for reviews.',
          '₦30,000 per month for profile updates, review support and a report covering map positions, calls, directions and website clicks.',
          'Every website build includes the first month of [Website Care](/services/website-maintenance). Continuing costs ₦30,000 per month in Nigeria and requires your approval. Local SEO is separate.',
          'Compare [website design](/services/website-design), [online stores](/services/ecommerce) and [all package prices](/pricing).',
        ],
      },
      proof: [
        {
          name: 'SOCASEMP Initiative, Lagos',
          url: 'https://donate.socasemp.org',
          detail: 'We built a platform where supporters can donate and manage their accounts. Administrators manage the programme separately. This example shows the website we built. We have no Lagos SEO figures for it.',
        },
        {
          name: 'Search Console example from Abuja and Asaba',
          url: 'https://mansaluxerealty.mrdgngroup.com',
          detail: 'Our own property business recorded 46 Google impressions in May 2026 and 843 in October. The chart below shows how often the site appeared. It cannot tell us how many people booked an inspection. [See the case study](/case-studies/mansa-luxe-realty).',
        },
      ],
      evidenceIds: ['real-estate-abuja-asaba'],
      localHeading: 'How we review a Lagos project remotely',
      localContext: [
        'Choose one common transaction for the video walkthrough. For example, ask a buyer to select an item, check the delivery fee to Lekki or Ikeja and confirm the order. If your team quotes delivery separately, show when the buyer will receive the fee.',
        'Use the preview link on your own phone before approval. Check the WhatsApp destination, the payment confirmation and what your staff receive after a successful order.',
      ],
      whyUs: [
        'Honest about what we have done in Lagos so far: one non-profit platform, no SEO case study yet.',
        'Fixed prices, WhatsApp-first communication and no long contracts.',
      ],
      faqs: [
        {
          q: 'Do you have an office in Lagos?',
          a: 'No. Our office is in Asaba. Lagos clients review the work with us on a video call and test the preview on their own phones.',
        },
        {
          q: 'Do I pay another ₦70,000 when you build my website?',
          a: 'Starter and Business already include basic on-page SEO and eligible Google Business Profile setup or cleanup. Ask for a written list of any extra work before accepting a separate fee.',
        },
        {
          q: 'Can I target several Lagos neighbourhoods with one service page?',
          a: 'Yes. Explain where you work, how travel affects the quote and where delivery charges change. A separate page makes sense only when customers need materially different information.',
        },
        {
          q: 'What should I ask an SEO expert in Lagos to show me?',
          a: 'Give each provider the same brief, for example a repair business serving Ikeja and Yaba. Ask which page they would change first, what the setup fee covers and who will check calls against booked repairs. Look for reviews that describe a similar job and ask to see dated results. No agency can guarantee a top ten position.',
        },
        {
          q: 'Can an Instagram shop start with a website and add checkout later?',
          a: 'Yes. Start with a product enquiry if your team confirms stock and dispatch costs manually. Move to checkout when customers can see the full price, delivery options and stock before they pay.',
        },
      ],
      cta: {
        heading: 'Request a Lagos website or SEO review',
        text: 'Send your website or Google profile, one service and the areas you cover. We’ll tell you what we would check first.',
      },
      nearby: [
        { label: 'Abuja', href: '/locations/abuja' },
        { label: 'All of Nigeria', href: '/locations/nigeria' },
      ],
      related: ['website-design', 'local-seo', 'landing-pages', 'website-redesign'],
    },
  },
};
