import type { ServicePageConfig } from '@/lib/services-content';
import MarketPage, { marketMetadata } from '@/components/sections/MarketPage';

const dubai: ServicePageConfig = {
  slug: 'ae/real-estate-website-design',
  type: 'service',
  title: 'Dubai real estate websites',
  subtitle: 'Property websites for Dubai brokers, agencies and developers',
  description: 'Plan a property website with listing filters, WhatsApp enquiries and viewing requests. Delivered remotely from Nigeria.',
  detail: {
    metaTitle: 'Real Estate Website Design in Dubai',
    metaDescription: 'Compare a Dubai project landing page, a searchable property website and CRM integration. See a live property example and request a scoped quote.',
    h1: 'Real estate website design for Dubai agencies',
    updated: '2026-12-20',
    intro: [
      'Marketing one development? Start with a page that explains the price, payment plan and next viewing. For a changing inventory, choose searchable listings with an agent responsible for each enquiry. We quote the build and timeline after reviewing a sample listing and how you update availability.',
    ],
    keyTakeaways: [
      'Show prices in AED, floor area in square feet and the date availability was checked.',
      'Carry the property reference into WhatsApp so agents know which unit the buyer means.',
      'Agree on who updates sold units before connecting a CRM or listing feed.',
      'Explore [Mansa Luxe Realty](https://mansaluxerealty.mrdgngroup.com), our own property project in Nigeria.',
    ],
    trust: ['Remote delivery from Nigeria', 'Dubai is three hours ahead', 'Written scope before work starts'],
    compare: {
      heading: 'One project, several listings or a live feed?',
      head: ['What you sell', 'Best fit and main tradeoff'],
      rows: [
        ['One off-plan development', 'A campaign page with floor plans, payment milestones and a brochure request. Update the starting price when the cheapest unit sells.'],
        ['Resale or rental inventory', 'Searchable listings with community, budget and bedroom filters. Your team needs a routine for checking availability.'],
        ['A portfolio managed in a CRM', 'Scope a feed after checking API access, field mappings and update frequency. Include failure alerts and a manual fallback.'],
      ],
    },
    problems: [],
    headings: { included: 'What a buyer needs before requesting a viewing', process: 'How we test a listing before launch', pricing: 'What changes the price and delivery date?', proof: 'Our property work in Nigeria' },
    included: [
      { title: 'A clear price and status', detail: 'Distinguish an asking price from a starting price. For rentals, show the rent period. For off-plan units, separate the booking amount, payment schedule and expected handover.' },
      { title: 'A useful comparison', detail: 'Show location, floor area, bedrooms, parking and current photos. Label renders and floor plans clearly. Add approved permit details and links supplied by your team.' },
      { title: 'An enquiry that reaches the right agent', detail: 'Offer a viewing, video tour or callback. Include the listing reference and preferred time zone, and let visitors use a form if they do not use WhatsApp.' },
      { title: 'A plan for unavailable units', detail: 'Hide the viewing request when a unit is sold. Show the updated status and available alternatives in the same community or price range.' },
    ],
    process: [
      { title: 'Map one actual listing', detail: 'Send a public listing, the fields your agents maintain and how you decide who receives the lead. Remove private buyer details.' },
      { title: 'Test on a phone', detail: 'Choose a community and budget, open a listing and request a viewing. Check that the correct agent receives the reference and can reply.' },
      { title: 'Change the availability', detail: 'Mark the test unit unavailable. Check filters, saved links and the enquiry button before approving the launch.' },
    ],
    pricing: {
      summary: 'Dubai projects are quoted individually. Send the number of active units, how often they change and whether you need English only or a second language. We confirm the invoice currency, fees and delivery milestones in writing.',
      points: [
        'A single project page has a smaller scope than a searchable catalogue with staff logins.',
        'CRM integration, data migration, Arabic layouts, translation and third-party subscriptions need separate confirmation.',
        'For a feed, share the provider name and public documentation. Keep passwords and API keys out of your brief.',
      ],
    },
    proof: [
      { name: 'Mansa Luxe Realty, Abuja and Asaba', url: 'https://mansaluxerealty.mrdgngroup.com', detail: 'Compare a district guide with a single listing. The guide helps someone choose an area. The listing helps them decide which home to inspect. Our [property case study](/case-studies/mansa-luxe-realty) shows the search data behind this Nigerian project.' },
    ],
    evidenceIds: ['real-estate-abuja-asaba'],
    localHeading: 'Working with us from Dubai',
    localContext: ['Elevate is based in Asaba, Nigeria. A 2 pm Dubai review is 11 am for our team. Your agency approves listing details, advertising permissions and publication dates before launch.'],
    whyUs: ['We run a property website ourselves and understand how quickly availability changes.', 'We separate WhatsApp taps and submitted forms from confirmed viewings and completed sales.'],
    faqs: [
      { q: 'Can we start without a CRM?', a: 'Yes. If one person maintains a small inventory, start with manual updates and an assigned agent. Add a feed when duplicate updates become a recurring problem.' },
      { q: 'Can the site include English and Arabic?', a: 'We can scope a right-to-left layout and language switcher. Confirm who will supply and approve translated copy before pricing.' },
      { q: 'Can a marketing agency commission a campaign page?', a: 'Yes. Review our [agency partnership options](/partners) and send the approved offer, launch date and contact route.' },
    ],
    cta: { heading: 'Get a quote for your property website', text: 'Send one public listing, the number of active units and the name of your CRM, if you use one.' },
    related: ['landing-pages', 'website-design', 'website-maintenance'],
  },
};

export const metadata = marketMetadata(dubai, 'en_AE');

export default function DubaiRealEstatePage() {
  return <MarketPage config={dubai} country="United Arab Emirates" />;
}
