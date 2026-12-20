import type { ServicePageConfig } from '@/lib/services-content';

/** E-commerce service page (restored 9 Nov 2026; Ufuoma confirmed e-commerce is a current service). */
export const ecommerce: ServicePageConfig = {
  slug: 'ecommerce',
  type: 'service',
  title: 'E-commerce Websites',
  subtitle: 'Online shops that take orders, take payment and can be found on Google',
  description:
    'E-commerce websites for Nigerian and UK businesses: product catalogue, cart, checkout and payment, order notifications, and product pages built for Google.',
  detail: {
    metaTitle: 'E-commerce Website Design in Abuja & Nigeria',
    metaDescription:
      'E-commerce websites with product pages, cart, checkout, payments and order alerts, built so Google can index every product. Fixed prices, 3 to 5 weeks.',
    h1: 'E-commerce website design',
    updated: '2026-12-20',
    keyTakeaways: [
      'The ₦600,000 store includes product pages, a cart, payment setup and order alerts.',
      'The ₦1,000,000 Growth Suite adds ecommerce tracking, Tag Manager and a reporting dashboard.',
      'Allow 3 to 5 weeks for a standard store, including two rounds of revisions.',
      'For a quote, send your product count, delivery areas and preferred payment method.',
    ],
    intro: [
      'We build custom and Shopify stores in Nigeria. Explore the [BSG fragrance shop](https://experiencebsg.com) to see how a customer browses products, then use our [store launch guide](/guides/launch-online-store-nigeria) to prepare your catalogue.',
    ],
    compare: {
      heading: 'When is online checkout worth paying for?',
      head: ['Your situation', 'Where to start'],
      rows: [
        ['You confirm stock or delivery fees by phone', 'Keep WhatsApp ordering until you can quote a reliable total. A product enquiry page may be enough.'],
        ['Customers know what they want and can pay now', 'The ₦600,000 store supports a cart, Paystack or Flutterwave checkout and order alerts.'],
        ['You need to compare sales across campaigns', 'The ₦1,000,000 Growth Suite adds GA4 ecommerce tracking and a dashboard. Compare purchases with payment records before increasing ad spend.'],
      ],
    },
    problems: [
      'You sell products through Instagram or WhatsApp and spend hours answering the same questions.',
      'You have a shop on a platform that Google barely indexes, so your products never appear in search.',
      'Customers abroad want to buy from you but can’t pay easily.',
      'You want to run ads to a shop that actually converts.',
    ],
    included: [
      {
        title: 'Storefront and catalogue',
        detail: 'Product pages, categories and search, designed for phones first.',
      },
      {
        title: 'Cart, checkout and payment',
        detail: 'Paystack, Flutterwave, Stripe (where available), bank transfer with manual verification, or crypto through NOWPayments, with order notifications to you and to the customer.',
      },
      {
        title: 'Product SEO',
        detail:
          'A readable page per product with its own title and description, product structured data that matches the page, and a product sitemap submitted to Google Search Console.',
      },
      {
        title: 'Trust and sales sections',
        detail: 'Delivery and returns information, contact options and clear calls to action on every product.',
      },
      {
        title: 'Analytics and launch support',
        detail: 'Basic analytics and lead capture, two revision rounds and help on launch day.',
      },
    ],
    process: [
      { title: 'Plan', detail: 'We list your products, categories, delivery areas and payment needs.' },
      { title: 'Build', detail: 'Usually 3 to 5 weeks, depending on how many products are ready to upload.' },
      { title: 'Launch and index', detail: 'We submit the sitemap and check that Google can index your product pages.' },
    ],
    pricing: {
      summary: 'For a standard store with 12 months of Website Care, budget ₦930,000. That covers the ₦600,000 build and 11 paid months of care. Payment processing, delivery and any platform subscriptions are separate.',
      points: [
        'Every website build includes the first month of [Website Care](/services/website-maintenance). Continuing costs ₦30,000 per month in Nigeria and requires your approval. Local SEO is separate.',
        'Compare [store packages](/pricing) using the same number of products, variants, delivery zones and payment methods.',
        'Before launch, try a sample order on your phone. Check that the delivery fee appears before payment, a failed payment leaves the order unpaid and a successful payment produces one confirmed order.',
        'E-commerce Growth Suite: everything above plus GA4 e-commerce tracking, Tag Manager, Search Console and a reporting dashboard',
      ],
    },
    proof: [
      {
        name: 'BSG Beelicious Signatures Global',
        url: 'https://experiencebsg.com',
        detail: 'An e-commerce and brand site for a luxury fragrance and home brand.',
      },
    ],
    localContext: [
      'Most of our clients are in Abuja and Asaba, and we build shops for businesses anywhere in Nigeria and the UK. Delivery areas, payment options and prices on the shop are set to your market.',
    ],
    whyUs: [
      'We give products their own pages so shoppers can share a direct link to the item they want.',
      'Fixed prices and no long contracts. Large builds are paid 50% upfront and 50% on delivery.',
    ],
    faqs: [
      {
        q: 'How much does an e-commerce website cost in Nigeria?',
        a: 'The standard store costs ₦600,000. Growth Suite costs ₦1,000,000 and adds sales tracking and reporting. Before comparing quotes, ask which product uploads are included and what the payment provider charges per transaction.',
      },
      {
        q: 'How long does it take to build an online shop?',
        a: 'Usually 3 to 5 weeks. The biggest factor is how quickly product photos, descriptions and prices are ready.',
      },
      {
        q: 'Will my products show up on Google?',
        a: 'We build each product as a page Google can read and submit them in a sitemap. Whether a product ranks depends on the search and the competition, so we can’t promise positions.',
      },
      {
        q: 'Can I update products myself?',
        a: 'Yes. You can add products, change prices and mark items out of stock. On a care plan we can do it for you.',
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
    related: ['website-design', 'landing-pages', 'local-seo', 'website-maintenance'],
  },
};
