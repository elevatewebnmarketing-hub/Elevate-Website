import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FaqJsonLd from '@/components/seo/FaqJsonLd';
import { siteConfig } from '@/lib/site-config';
import { STATIC_PRICING_FALLBACK } from '@/lib/pricing-config';
import LandingPageVideo from '@/app/google-business-profile-website-offer/LandingPageVideo';
import LandingPageViewTracker from '@/app/google-business-profile-website-offer/LandingPageViewTracker';
import TrackedActionLink from '@/app/google-business-profile-website-offer/TrackedActionLink';
import TrackedWhatsAppLink from '@/app/google-business-profile-website-offer/TrackedWhatsAppLink';
import TikTokViewContent from '@/components/analytics/TikTokViewContent';
import {
  ArrowRight,
  BadgeCheck,
  Globe,
  MapPinned,
  MessageCircleMore,
  PlayCircle,
  SearchCheck,
  Star,
} from 'lucide-react';

const SITE_URL = 'https://www.elevatewebandmarketing.com';

// The offer: the Starter Website at its normal price, with the first months of the Local SEO Plan included.
// Prices come from the same config as /pricing, so this page can't drift from it.
// Approved by the owner 2026-12-05 (see seo/decisions.md).
const NG = STATIC_PRICING_FALLBACK.NG;
const ngn = (n: number) => `₦${n.toLocaleString('en-NG')}`;
const INCLUDED_MONTHS = 2;
const OFFER_PRICE = ngn(NG.starter.amount);
const CARE = ngn(NG.google_growth.amount);
const MONTHLY = ngn(NG.meta_growth.amount);
const NORMAL_TOTAL = ngn(NG.starter.amount + NG.meta_growth.amount * INCLUDED_MONTHS);
const OFFER_NAME = `Website + ${INCLUDED_MONTHS} Months of Local SEO`;

const faqs = [
  {
    q: `What is included in the ${OFFER_PRICE} offer?`,
    a: `Everything in our Starter Website (a 4-page website, a year of domain registration, Google Business Profile setup or cleanup, core on-page SEO, mobile optimisation, and a contact form, click-to-call and WhatsApp button), plus the first ${INCLUDED_MONTHS} months of our Local SEO Plan after launch: Google Business Profile posts and photos, help answering reviews, your business listings kept in step with your website, and a plain-language report each month.`,
  },
  {
    q: 'How is this different from the Starter Website on the pricing page?',
    a: `Both packages include the first month of Website Care. This offer also includes Local SEO for ${INCLUDED_MONTHS} months after launch, which would normally cost ${MONTHLY} a month. That is ${NORMAL_TOTAL} of work at our normal prices.`,
  },
  {
    q: `What happens after the ${INCLUDED_MONTHS} months?`,
    a: `Nothing is charged automatically. Near the end of month ${INCLUDED_MONTHS} we send you your report and ask whether you want to continue the Local SEO Plan at ${MONTHLY} a month. If you stop, you keep the website, the domain for the rest of the year, the profile and everything we set up.`,
  },
  {
    q: 'When does Website Care renew?',
    a: `Your first month of Website Care starts on launch day. After that, care costs ${CARE} per month if you opt in. Local SEO is separate and runs for ${INCLUDED_MONTHS} months. Neither plan renews automatically.`,
  },
  {
    q: 'Why do I need both a website and a Google Business Profile?',
    a: 'Your Google Business Profile helps people find your business on Google Search and Maps. Your website gives them the details and confidence they need to contact you. One helps you get found, the other turns that attention into enquiries.',
  },
  {
    q: 'Why keep working on the profile after launch?',
    a: 'A profile that is set up once and then left alone goes quiet: no new photos, no posts, reviews left unanswered. The monthly work keeps it current and shows you, each month, what is happening on it.',
  },
  {
    q: 'Do I need to already have a Google Business Profile?',
    a: 'No. If you already have one, we clean it up. If you do not, we set it up properly, as long as your business is eligible for a Google Business Profile.',
  },
  {
    q: 'Is Google Business Profile right for every kind of business?',
    a: 'It is for businesses that serve customers in person, at a shop or office or at the customer’s location. If your business is online-only, we will tell you before you pay and suggest the right approach instead.',
  },
  {
    q: 'Will you help us verify the Google Business Profile if needed?',
    a: 'Yes. If verification is required, we guide you through the steps and tell you what is needed. Google requires a verified profile for some features and for the performance data we report on.',
  },
  {
    q: 'How do you handle reviews?',
    a: 'We show you how to ask every customer for an honest review and help you answer the reviews you get, including the bad ones. We never tell customers what to write or offer anything in return for a review; both break Google’s rules.',
  },
  {
    q: 'How long does it take?',
    a: `The website usually launches in 7 to 10 business days once we have your content and photos. The ${INCLUDED_MONTHS} months of Local SEO start from launch day.`,
  },
  {
    q: 'Will I need to provide anything?',
    a: 'Yes: your business details, contact information, logo if you have one, a short description of each service, photos of your work, and access to any existing Google Business Profile or website accounts.',
  },
  {
    q: 'Can you guarantee that my business will rank number one on Google?',
    a: 'No one can honestly guarantee that. Google says local results depend on relevance, distance and prominence. What we promise is the work: a complete, accurate website and profile, kept active, with a monthly report so you can see what is changing.',
  },
  {
    q: `Are hosting or other third-party costs part of the ${OFFER_PRICE}?`,
    a: 'One year of domain registration is included. If anything else from a third party is needed, such as a paid tool you ask for, we tell you the cost before you commit.',
  },
  {
    q: 'How do I get started?',
    a: 'Tap the WhatsApp button on this page and send us a message. We confirm your business details, answer any final questions and send you an invoice to begin.',
  },
];

export const metadata: Metadata = {
  title: `${OFFER_NAME} for ${OFFER_PRICE} | Elevate Web & Marketing`,
  description: `A business website with Google Business Profile setup, plus ${INCLUDED_MONTHS} months of Local SEO after launch, for ${OFFER_PRICE}. Message us on WhatsApp to start.`,
  alternates: { canonical: '/google-business-profile-website-offer' },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/google-business-profile-website-offer`,
    siteName: siteConfig.companyName,
    title: `${OFFER_NAME} for ${OFFER_PRICE} | Elevate Web & Marketing`,
    description: `Website, Google Business Profile setup and ${INCLUDED_MONTHS} months of Local SEO for ${OFFER_PRICE}. Watch the video and message us on WhatsApp.`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Elevate Web & Marketing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${OFFER_NAME} for ${OFFER_PRICE} | Elevate Web & Marketing`,
    description: `Website, Google Business Profile setup and ${INCLUDED_MONTHS} months of Local SEO for ${OFFER_PRICE}.`,
    images: ['/twitter-image'],
  },
};

export default function GoogleBusinessProfileWebsiteOfferPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi Elevate Web & Marketing, I am interested in the website + ${INCLUDED_MONTHS} months of Local SEO offer for ${OFFER_PRICE}.`
  )}`;

  const offerItems = [
    'One month of Website Care for hosting, monitoring, backups and small changes.',
    'A 4-page business website with a contact form, click-to-call and a WhatsApp button.',
    'Google Business Profile setup or cleanup for eligible businesses.',
    `${INCLUDED_MONTHS} months of Local SEO after launch: profile posts, photos, review replies and a monthly report.`,
  ];

  const whyItMatters = [
    {
      title: 'People search before they buy',
      body: 'When someone hears about your business, they often check Google before they message or call. If your presence looks weak or incomplete, you can lose them before the conversation starts.',
      icon: SearchCheck,
    },
    {
      title: 'Your profile helps you get found locally',
      body: 'A complete Google Business Profile shows your service area, contact details, reviews and website link to people searching on Google and Maps.',
      icon: MapPinned,
    },
    {
      title: 'Your website turns attention into enquiries',
      body: 'Your website gives people the full story: what you do, who you help, why they can trust you, and how to contact you.',
      icon: Globe,
    },
  ];

  const timeline = [
    {
      title: 'Week 1 to 2: build and launch',
      body: 'We build your website, set up or clean up your Google Business Profile, link the two and check that Google can read every page.',
    },
    {
      title: 'Month 1: keep the profile active',
      body: 'New photos and posts on your profile, help answering reviews, your listings kept in step with your website, and your first monthly report.',
    },
    {
      title: `Month ${INCLUDED_MONTHS}: same work, second report`,
      body: `The same monthly work, and a report that compares month ${INCLUDED_MONTHS} with month 1. Then you decide whether to continue at ${MONTHLY} a month.`,
    },
  ];

  return (
    <>
      <TikTokViewContent contentName="Google Business Profile Offer" />
      <a className="skip-content" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-background pt-24 pb-16 dark:bg-slate-900">
        <LandingPageViewTracker />
        <FaqJsonLd faqs={faqs} />

        <section className="relative overflow-hidden">
          <div className="absolute inset-0 hero-radial opacity-40" aria-hidden />
          <div
            className="absolute inset-0 bg-[linear-gradient(135deg,rgba(79,156,249,0.14),transparent_40%,rgba(11,31,58,0.08))]"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-7xl 2xl:max-w-[88rem] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-20">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-[#1559a5] dark:text-[#93c5fd]">
                {OFFER_NAME}
              </div>
              <h1 className="font-heading text-4xl font-bold leading-tight text-primary dark:text-white sm:text-5xl lg:text-6xl">
                A website, your Google profile set up, and {INCLUDED_MONTHS} months of work after launch.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/80 dark:text-gray-300 sm:text-xl">
                We build your
                website, include one month of Website Care and manage your eligible Google Business Profile for{' '}
                {INCLUDED_MONTHS} months and report to you each month. All for
                <span className="font-bold text-primary dark:text-white"> {OFFER_PRICE}</span>.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <TrackedActionLink
                  href="#watch-video"
                  eventName="PlayVideoLinkClick"
                  eventLabel="hero_play_video_cta"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#1559a5] px-7 py-4 font-heading text-base font-semibold text-white shadow-soft transition-colors hover:bg-[#103f78]"
                >
                  <PlayCircle size={20} />
                  Play This Video
                </TrackedActionLink>
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventLabel="hero_whatsapp_cta"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-primary/15 bg-white px-7 py-4 font-heading text-base font-semibold text-primary transition-colors hover:border-accent hover:text-[#1559a5] dark:text-[#93c5fd] dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  <MessageCircleMore size={20} />
                  Message Us on WhatsApp
                </TrackedWhatsAppLink>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {offerItems.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-gray-200/70 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-slate-800/80"
                  >
                    <BadgeCheck className="mb-3 h-5 w-5 text-[#1559a5] dark:text-[#93c5fd]" />
                    <p className="text-sm leading-6 text-text/80 dark:text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pt-8">
              <div className="rounded-[28px] border border-primary/10 bg-primary p-1 shadow-2xl shadow-primary/15 dark:border-white/10">
                <div className="rounded-[24px] bg-[linear-gradient(180deg,#0b1f3a,#132a49)] p-7 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/65">
                    One payment
                  </p>
                  <p className="mt-4 font-heading text-5xl font-bold leading-none sm:text-6xl">
                    {OFFER_PRICE}
                  </p>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">
                    {NORMAL_TOTAL} of work at our normal prices: the {OFFER_PRICE} Starter Website plus{' '}
                    {INCLUDED_MONTHS} months of the {MONTHLY}-a-month Local SEO Plan.
                  </p>

                  <div className="mt-7 space-y-3 rounded-2xl bg-white/8 p-5">
                    <div className="flex items-start gap-3">
                      <Star className="mt-0.5 h-5 w-5 text-[#f8d268]" />
                      <p className="text-sm text-white/90">
                        No automatic monthly charge. After {INCLUDED_MONTHS} months you choose
                        whether to continue at {MONTHLY} a month.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <ArrowRight className="mt-0.5 h-5 w-5 text-[#1559a5] dark:text-[#93c5fd]" />
                      <p className="text-sm text-white/90">
                        You own the website, the domain and the profile, whether you continue or not.
                      </p>
                    </div>
                  </div>

                  <TrackedWhatsAppLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventLabel="pricing_card_whatsapp_cta"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#11673c] px-6 py-4 font-heading text-base font-semibold text-white transition-transform hover:scale-[1.01]"
                  >
                    <MessageCircleMore size={20} />
                    Start on WhatsApp
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="watch-video" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#1559a5] dark:text-[#93c5fd]">
                Watch the explanation
              </p>
              <h2 className="font-heading text-3xl font-bold text-primary dark:text-white sm:text-4xl">
                How customers find your business online
              </h2>
              <p className="mt-4 text-base leading-7 text-text/80 dark:text-gray-300 sm:text-lg">
                This video explains what a website and a properly set-up Google Business Profile do
                for your business, and why both matter when people search.
              </p>
            </div>

            <LandingPageVideo src="/videos/customers-find-you-online-offer.mp4" />

            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-accent/20 bg-accent/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-6 text-primary dark:text-white">
                Finished watching? Message us on WhatsApp to start the{' '}
                <span className="font-bold">{OFFER_PRICE}</span> website + {INCLUDED_MONTHS} months
                of Local SEO offer.
              </p>
              <TrackedWhatsAppLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventLabel="video_section_whatsapp_cta"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#11673c] px-5 py-3 font-heading text-sm font-semibold text-white"
              >
                <MessageCircleMore size={18} />
                Message Us on WhatsApp
              </TrackedWhatsAppLink>
            </div>
          </div>
        </section>

        <section className="bg-white/70 py-12 sm:py-16 dark:bg-slate-800/40">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#1559a5] dark:text-[#93c5fd]">
                Why this works
              </p>
              <h2 className="font-heading text-3xl font-bold text-primary dark:text-white sm:text-4xl">
                Why a website and Google Business Profile matter together
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {whyItMatters.map(({ title, body, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-[24px] border border-gray-200/70 bg-background p-6 shadow-sm dark:border-white/10 dark:bg-slate-900"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-accent/10 p-3 text-[#1559a5] dark:text-[#93c5fd]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-primary dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-text/80 dark:text-gray-300">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl 2xl:max-w-[88rem] gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div className="rounded-[28px] border border-primary/10 bg-primary p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/65">
                What happens when
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl">
                Launch, then {INCLUDED_MONTHS} months of work on your profile
              </h2>
              <p className="mt-4 text-base leading-7 text-white/82">
                A profile that is set up once and left alone goes quiet. The months after launch
                are when photos, posts and review replies keep it current.
              </p>
            </div>

            <div className="rounded-[28px] border border-gray-200/70 bg-white p-8 dark:border-white/10 dark:bg-slate-800">
              <ol className="space-y-6">
                {timeline.map((step) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-[#1559a5] dark:text-[#93c5fd]" />
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-primary dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-text/80 dark:text-gray-300">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-7 rounded-2xl border border-dashed border-accent/35 bg-accent/5 p-5 text-sm leading-6 text-text/80 dark:text-gray-300">
                Already have a website? See our{' '}
                <Link href="/services/local-seo" className="font-semibold text-[#1559a5] dark:text-[#93c5fd] hover:underline">
                  Local SEO service
                </Link>{' '}
                or all{' '}
                <Link href="/pricing" className="font-semibold text-[#1559a5] dark:text-[#93c5fd] hover:underline">
                  prices
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white/70 py-12 sm:py-16 dark:bg-slate-800/40">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#1559a5] dark:text-[#93c5fd]">
                Frequently asked questions
              </p>
              <h2 className="font-heading text-3xl font-bold text-primary dark:text-white sm:text-4xl">
                Common questions before you start
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="rounded-2xl border border-gray-200/70 bg-background p-5 dark:border-white/10 dark:bg-slate-900"
                >
                  <summary className="cursor-pointer list-none pr-8 font-heading text-lg font-semibold text-primary dark:text-white">
                    {faq.q}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-text/80 dark:text-gray-300">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-4 pt-12 sm:pt-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-[linear-gradient(135deg,#0b1f3a,#18385f)] p-8 text-white shadow-2xl shadow-primary/20 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/65">
                Next step
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl">
                Message us on WhatsApp and we will take it from there.
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/80">
                <span className="font-bold text-white">{OFFER_PRICE}</span> for a business website,
                Google Business Profile setup, and {INCLUDED_MONTHS} months of Local SEO after
                launch. Tell us your business name and what you do, and we will confirm the details.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <TrackedActionLink
                  href="#watch-video"
                  eventName="PlayVideoLinkClick"
                  eventLabel="final_play_video_cta"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-heading text-base font-semibold text-primary transition-colors hover:bg-white/90"
                >
                  <PlayCircle size={20} />
                  Play This Video
                </TrackedActionLink>
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventLabel="final_whatsapp_cta"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#11673c] px-7 py-4 font-heading text-base font-semibold text-white"
                >
                  <MessageCircleMore size={20} />
                  Message Us on WhatsApp
                </TrackedWhatsAppLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
