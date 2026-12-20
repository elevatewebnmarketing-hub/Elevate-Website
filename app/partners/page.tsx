import type { Metadata } from 'next';
import ServiceDetailPage from '@/components/sections/ServiceDetailPage';
import type { ServicePageConfig } from '@/lib/services-content';

const partners: ServicePageConfig = {
  slug: 'partners',
  type: 'service',
  title: 'Agency and referral partnerships',
  subtitle: 'Website development and SEO support for agencies, freelancers and consultants',
  description: 'Choose a delivery partner for a client project or introduce a business that needs a website or local SEO.',
  detail: {
    metaTitle: 'Web Design and SEO Partnerships',
    metaDescription: 'Bring Elevate a client brief or make a referral. Compare who handles the client, approvals, pricing, support and handover before sharing any private details.',
    h1: 'Partner with Elevate Web & Marketing',
    updated: '2026-12-20',
    intro: [
      'If you want to manage the client relationship, bring us a brief and we’ll quote the work your team needs. If you prefer to step back, ask the client for permission to introduce us and we can handle the project conversation directly.',
    ],
    keyTakeaways: [
      'Agency projects start with a page list, deadline and a named approver.',
      'For a referral, start with the service needed and a public website. No customer database is required.',
      'Agree on branding, responsibilities and any referral fee in writing before the introduction.',
    ],
    trust: ['Based in Nigeria', 'Remote collaboration', 'Project-by-project quotes'],
    compare: {
      heading: 'Who should manage the client relationship?',
      head: ['Agency delivery', 'Client referral'],
      rows: [
        ['You collect feedback and approve milestones.', 'The client works directly with Elevate after a permitted introduction.'],
        ['We send a project quote to your team.', 'We discuss scope and pricing with the client.'],
        ['We agree who handles changes after launch.', 'The client chooses ongoing support directly with us.'],
      ],
    },
    problems: [],
    headings: { included: 'Work you can bring us', process: 'From first brief to handover', pricing: 'Project fees and referral terms', proof: 'Examples to share with a prospective client' },
    included: [
      { title: 'Design to development', detail: 'Have an approved layout? Send the page list, mobile designs and required interactions. We can scope the build, forms and launch checks.' },
      { title: 'Paid campaign support', detail: 'Bring the advert, offer and desired action. We can build a focused landing page and separate contact clicks from successful form submissions.' },
      { title: 'Website and search reviews', detail: 'Send one public page and the search it should answer. We can investigate indexing, page content and the enquiry journey before recommending a rebuild.' },
    ],
    process: [
      { title: 'Send a short brief', detail: 'For example, “We have approved designs for a roofing company. We need four pages and an estimate form. Our agency will handle client feedback.”' },
      { title: 'Agree on responsibilities', detail: 'Confirm who signs the contract, pays invoices, supplies assets, approves changes and communicates with the client.' },
      { title: 'Review and hand over', detail: 'Test the agreed tasks on the preview. Check form delivery, account ownership and who handles updates before switching the site live.' },
    ],
    pricing: {
      summary: 'Agency work is quoted per project. We confirm the cost and timeline after reviewing your brief. A referral does not automatically earn a commission.',
      points: [
        'Discuss any fee, payment trigger and timing before introducing a client.',
        'Confirm branding and permission to publish a case study separately.',
        'Share only public links at first. Arrange secure access after the client approves the work.',
      ],
    },
    proof: [
      { name: 'Construction and home services', url: 'https://construction.mrdgngroup.com', detail: 'See a building materials catalogue in Nigeria and compare our [US contractor website packages](/us) for an estimate-led business.' },
      { name: 'Real estate', url: 'https://mansaluxerealty.mrdgngroup.com', detail: 'Explore our Nigerian property site and see how we would scope [a Dubai real estate website](/ae/real-estate-website-design).' },
    ],
    localContext: [],
    whyUs: ['Direct access to the people doing the work.', 'A written scope and preview before launch.', 'Separate decisions about client communication, branding and ongoing support.'],
    faqs: [
      { q: 'Can you work under our agency brand?', a: 'Ask about this in your brief. Agree on attribution, confidentiality, client contact and handover before commissioning the work.' },
      { q: 'Can I refer a business without sharing its private details?', a: 'Yes. Send the public website or share this page with the business so they can contact us directly. Make an introduction only with their permission.' },
      { q: 'Can we start with a single page?', a: 'Yes. A campaign page with an agreed offer, conversion action and approval date is a useful first project.' },
    ],
    cta: { heading: 'Discuss a partnership', text: 'Start your message with “Agency project” or “Referral” and tell us what the business needs.' },
    related: ['website-design', 'landing-pages', 'local-seo', 'ecommerce'],
  },
};

export const metadata: Metadata = {
  title: partners.detail!.metaTitle,
  description: partners.detail!.metaDescription,
  alternates: { canonical: '/partners' },
  openGraph: { title: partners.detail!.metaTitle, description: partners.detail!.metaDescription, url: '/partners' },
};

export default function PartnersPage() {
  return <ServiceDetailPage config={partners} detail={partners.detail!} parent={null} />;
}
