'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Button from '@/components/ui/Button';
import { openCalendly } from '@/lib/calendly';
import { useLocationPricing } from '@/hooks/useLocationPricing';
import {
  formatPrice,
  INCLUDED_PLAN_KEY,
  INCLUDED_PLAN_NAME,
  type PackageKey,
  type PricingPackage,
} from '@/lib/pricing-config';

type PackageMeta = {
  key: PackageKey | 'custom';
  name: string;
  description: string;
  features: string[];
  highlighted: boolean;
  category: 'build' | 'retainer';
  /** One-off setup fee shown before the monthly price ("₦70,000 setup + ₦30,000/mo"). */
  setupKey?: PackageKey;
  /** Small line under the price, e.g. ad spend. */
  priceNote?: string;
  /** Service page for "Learn more". */
  href?: string;
  /** Spans the full retainer row. */
  wide?: boolean;
};

const PACKAGE_META: PackageMeta[] = [
  {
    key: 'starter',
    name: 'Starter Website',
    description:
      'For small businesses that need a clean, credible website with the essentials handled properly from day one.',
    features: [
      '4 conversion-focused pages',
      'Mobile-first design with contact form, click-to-call, and WhatsApp CTA',
      'Search-engine-optimized page structure and core on-page SEO setup',
      'Google Business Profile setup or cleanup',
      '1 year of domain registration included',
      'Indexation setup and mobile performance optimization',
      'One revision round before launch',
      'Typical delivery: 7 to 10 business days',
    ],
    highlighted: false,
    category: 'build',
  },
  {
    key: 'business',
    name: 'Business Website',
    description:
      'Our most popular package for service businesses that want a stronger online presence, faster trust, and a direct path to leads.',
    features: [
      'Up to 6 core website pages plus one dedicated lead-generation landing page',
      'Custom design matched to your brand and offer',
      '1 year of domain registration included',
      'Google Business Profile registration and setup',
      'A direct-response sales funnel built around your service offer',
      'Google Business Profile services matched one-to-one with your service pages',
      'GA4 setup, lead form tracking, testimonials, FAQ, and clear call-to-action sections',
      'Two revision rounds before launch',
      'Typical delivery: 2 to 4 weeks',
    ],
    highlighted: true,
    category: 'build',
  },
  {
    key: 'ecommerce',
    name: 'E-commerce Website',
    description:
      'For product-based businesses that need a polished storefront, better checkout flow, and a setup ready to support growth.',
    features: [
      'Custom storefront with product catalog, categories, and product pages',
      'Cart, checkout, payment gateway, and order notification setup',
      'Product-focused SEO foundations and mobile optimization',
      'Trust-building sections, upsell opportunities, and clear sales CTAs',
      'Basic analytics, lead capture, and store launch support',
      'Two revision rounds before launch',
      'Typical delivery: 3 to 5 weeks',
    ],
    highlighted: false,
    category: 'build',
  },
  {
    key: 'growth_suite',
    name: 'E-commerce Growth Suite',
    description:
      'A full launch package for ambitious businesses that want the store, the funnel, and the tracking done properly from day one.',
    features: [
      'Everything in the E-commerce Website package',
      'GA4 setup with ecommerce and lead event tracking',
      'Google Tag Manager and Search Console setup',
      'Funnel page alignment, reporting dashboard, and optimization recommendations',
      'Priority launch support',
    ],
    highlighted: false,
    category: 'build',
  },
  {
    key: 'google_growth',
    name: 'Website Care Plan',
    description: 'Monthly upkeep so your website stays online, secure and accurate after launch.',
    priceNote: 'First month included with every website we build.',
    features: [
      'Hosting, domain renewal reminders and uptime monitoring',
      'Updates, security fixes and backups',
      'Small text, price and photo changes on WhatsApp',
      'Monthly form, WhatsApp button and tracking checks',
    ],
    highlighted: false,
    category: 'retainer',
  },
  {
    key: 'meta_growth',
    setupKey: 'local_seo_setup',
    name: 'Local SEO Plan',
    description:
      'Your Google, Bing, Apple and Facebook profiles set up to match your website, then kept active and in step every month, so you look like the local authority everywhere people check.',
    features: [
      'Setup: Google Business Profile, Bing Places, Apple Business Connect and Facebook page optimised with the same name, services and details',
      'Setup: website pages checked and aligned with your profiles',
      'Setup: how to ask for honest reviews and how to answer them, good or bad',
      'Monthly: profile posts and photos, review reply help, listings kept in step',
      'Monthly report: map positions, calls, direction requests and website clicks',
    ],
    highlighted: false,
    category: 'retainer',
    href: '/services/local-seo',
  },
  {
    key: 'google_ads',
    name: 'Google Ads Management',
    priceNote: 'Per month. Your ad budget is paid to Google directly.',
    description: 'Search and Maps ads that show up when people are ready to call, tracked to real enquiries.',
    features: [
      'Account, campaign and conversion tracking setup',
      'Keyword research, ad copy and negative keywords',
      'Landing page check before we spend your money',
      'Weekly checks, monthly changes and a plain-language report',
    ],
    highlighted: false,
    category: 'retainer',
    href: '/services/google-ads',
  },
  {
    key: 'meta_ads',
    name: 'Facebook & Instagram Ads Management',
    priceNote: 'Per month. Your ad budget is paid to Meta directly.',
    description: 'Ads in the feeds and stories of people in your area, built to bring WhatsApp messages, calls and form enquiries.',
    features: [
      'Meta Business Suite, Pixel and Conversions API setup',
      'Audience targeting by area, interests and past visitors',
      'Ad copy and image or short-video ads',
      'Weekly checks, monthly changes and a plain-language report',
    ],
    highlighted: false,
    category: 'retainer',
    href: '/services/facebook-instagram-ads',
  },
  {
    key: 'custom',
    name: 'Full Digital Marketing Suite',
    priceNote: 'Quoted after a call, based on your goals and ad budget.',
    description:
      'We run all of it for you: the website, every profile, Google and Facebook ads with the creative, and the monthly work that keeps it bringing in enquiries.',
    features: [
      'An SEO-ready website, built or rebuilt',
      'Google, Bing, Apple and Facebook profiles created and aligned',
      'Google Ads and Facebook & Instagram ads, with the copy, images and videos made for you',
      'Ads maintained and updated so they keep working',
      'Website kept updated, with Search Console checks that your pages rank and get clicks',
      'One monthly report and one point of contact',
    ],
    highlighted: true,
    category: 'retainer',
    href: '/services/digital-marketing',
    wide: true,
  },
  {
    key: 'custom',
    name: 'Software & Web Apps',
    description:
      'For software and web applications: internal tools, booking systems, directories, portals and projects with complex integrations.',
    features: [
      'Discovery and scope workshop',
      'Custom workflows and integrations',
      'Advanced performance and SEO planning',
      'Staging and structured rollout support',
    ],
    highlighted: false,
    category: 'build',
  },
];

const WEBSITE_TYPE_GROUPS: Array<{
  name: string;
  examples: string;
  packageKey: PackageKey;
  bestFor: string;
}> = [
  {
    name: 'Lead-Gen Starter Sites',
    examples: 'Solo businesses, consultants, trades, and local services launching fast',
    packageKey: 'starter',
    bestFor: 'Starter Website',
  },
  {
    name: 'Service Business Websites',
    examples: 'Roofers, real estate teams, agencies, clinics, coaches, and local brands',
    packageKey: 'business',
    bestFor: 'Business Website',
  },
  {
    name: 'Stores & Catalog Sites',
    examples: 'Product brands, online shops, and businesses selling direct online',
    packageKey: 'ecommerce',
    bestFor: 'E-commerce Website',
  },
  {
    name: 'Launch + Visibility',
    examples: 'Businesses that need a new website plus early tracking and local growth support',
    packageKey: 'growth_suite',
    bestFor: 'Growth Suite',
  },
];

interface PricingProps {
  isStandalone?: boolean;
}

function PriceSkeleton() {
  return (
    <span className="inline-block h-6 w-24 rounded bg-gray-200 dark:bg-slate-700 animate-pulse" />
  );
}

export default function Pricing({ isStandalone = false }: PricingProps) {
  const { packages, isLoading, locationCode, countryName } = useLocationPricing();
  // The standalone /pricing page needs this as its one H1.
  const Heading = isStandalone ? 'h1' : 'h2';
  const SubHeading = isStandalone ? 'h2' : 'h3';
  const MinorHeading = isStandalone ? 'h3' : 'h4';
  const currencyName =
    { NG: 'Nigerian naira', GB: 'British pounds', CA: 'Canadian dollars', AU: 'Australian dollars' }[
      locationCode as 'NG' | 'GB' | 'CA' | 'AU'
    ] ?? 'US dollars';

  const wrapperClass = isStandalone
    ? 'py-16 lg:py-20 bg-background dark:bg-slate-900'
    : 'py-16 lg:py-20 bg-white dark:bg-slate-900';
  const Wrapper = isStandalone ? 'div' : SectionWrapper;
  const wrapperProps = isStandalone
    ? { className: wrapperClass }
    : { id: 'pricing', className: wrapperClass };

  const priceMap = new Map<PackageKey, PricingPackage>(
    packages.map((pkg) => [pkg.packageKey, pkg])
  );

  function renderPrice(key: PackageKey | 'custom', setupKey?: PackageKey): React.ReactNode {
    if (key === 'custom') return 'Custom';
    if (setupKey) {
      if (isLoading) return <PriceSkeleton />;
      const setup = priceMap.get(setupKey);
      const monthly = priceMap.get(key);
      if (setup && monthly) return `${formatPrice(setup)} setup + ${formatPrice(monthly)}`;
    }
    if (isLoading) return <PriceSkeleton />;
    const pkg = priceMap.get(key);
    return pkg ? formatPrice(pkg) : 'Custom';
  }

  /** "First month of the Website Care Plan included, then ₦30,000/mo" on every build card. */
  function renderIncludedPlan(): React.ReactNode {
    const plan = priceMap.get(INCLUDED_PLAN_KEY);
    const then = isLoading ? <PriceSkeleton /> : plan ? formatPrice(plan) : null;
    return (
      <>
        First month of the {INCLUDED_PLAN_NAME} included
        {then && <>, then {then} if you opt in</>}
      </>
    );
  }

  function renderFromPrice(key: PackageKey): React.ReactNode {
    if (isLoading) return <PriceSkeleton />;
    const pkg = priceMap.get(key);
    return pkg ? `From ${formatPrice(pkg)}` : 'Custom';
  }

  const buildPackages = PACKAGE_META.filter((pkg) => pkg.category === 'build' && pkg.key !== 'custom');
  const customBuild = PACKAGE_META.find((pkg) => pkg.category === 'build' && pkg.key === 'custom');
  const retainers = PACKAGE_META.filter((pkg) => pkg.category === 'retainer');

  return (
    <Wrapper {...wrapperProps}>
      <div className="max-w-7xl 2xl:max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
        >
          <div className="text-center sm:text-left">
            <Heading className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-primary dark:text-white mb-4">
              {isStandalone ? 'Website design and SEO prices' : 'Pricing'}
            </Heading>
            <p className="text-text/80 dark:text-gray-300 text-lg max-w-2xl mx-auto sm:mx-0">
              Clear public pricing for{' '}
              <Link href="/services/website-design" className="text-accent hover:underline">SEO-ready websites</Link>,{' '}
              <Link href="/services/website-redesign" className="text-accent hover:underline">website redesigns</Link>,{' '}
              <Link href="/services/landing-pages" className="text-accent hover:underline">landing pages</Link>,{' '}
              <Link href="/services/local-seo" className="text-accent hover:underline">local SEO</Link>,{' '}
              <Link href="/services/google-ads" className="text-accent hover:underline">Google Ads</Link>,{' '}
              <Link href="/services/facebook-instagram-ads" className="text-accent hover:underline">Facebook &amp; Instagram ads</Link> and{' '}
              <Link href="/services/website-maintenance" className="text-accent hover:underline">care plans</Link>.
              Final quotes only change when scope, content, or integrations change. Comparing quotes? See what
              websites typically cost in{' '}
              <Link href="/blog/website-cost-in-nigeria-2026" className="text-accent hover:underline">Nigeria</Link> and{' '}
              <Link href="/guides/website-cost-uk" className="text-accent hover:underline">the UK</Link>.
            </p>
            <p className="text-sm text-text/60 dark:text-gray-400 mt-3">
              Prices shown in {currencyName}
              {locationCode === 'US' ? ' for clients outside Nigeria, the UK, Canada and Australia' : ` for clients in ${countryName}`}.
            </p>
          </div>
          {!isStandalone && (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-accent font-heading font-semibold hover:underline justify-center sm:justify-end"
            >
              View full pricing
              <ArrowRight size={20} />
            </Link>
          )}
        </motion.div>

        <div className="overflow-visible">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {buildPackages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-card-lg p-8 border ${
                  pkg.highlighted
                    ? 'bg-primary text-white border-primary shadow-soft-xl xl:scale-105 z-10'
                    : 'bg-background dark:bg-slate-800 border-gray-200 dark:border-white/10 shadow-soft'
                }`}
              >
                {pkg.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <SubHeading
                  className={`font-heading font-bold text-2xl mb-2 ${
                    pkg.highlighted ? 'text-white' : 'text-primary dark:text-white'
                  }`}
                >
                  {pkg.name}
                </SubHeading>
                <div className="mb-4">
                  <p
                    className={`text-2xl font-bold ${
                      pkg.highlighted ? 'text-accent' : 'text-primary dark:text-white'
                    }`}
                  >
                    {renderPrice(pkg.key)}
                  </p>
                  <p
                    className={`text-sm font-medium mt-1 ${
                      pkg.highlighted ? 'text-white/90' : 'text-primary/80 dark:text-gray-200'
                    }`}
                  >
                    {renderIncludedPlan()}
                  </p>
                </div>
                <p
                  className={`text-sm mb-6 ${
                    pkg.highlighted ? 'text-white/80' : 'text-text/80 dark:text-gray-300'
                  }`}
                >
                  {pkg.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2 text-sm ${
                        pkg.highlighted ? 'text-white/90' : 'text-text dark:text-gray-200'
                      }`}
                    >
                      <Check className="flex-shrink-0 text-accent mt-0.5" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.highlighted ? 'primary' : 'outline'}
                  size="md"
                  onClick={openCalendly}
                  className="w-full min-h-[44px]"
                >
                  Book a Call
                </Button>
              </motion.div>
            ))}
          </div>
          {locationCode === 'NG' && (
            <div className="mt-8 rounded-card-lg border border-accent/30 bg-accent/5 p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <SubHeading className="font-heading font-bold text-xl text-primary dark:text-white mb-1">
                  Website + 2 months of Local SEO for ₦250,000
                </SubHeading>
                <p className="text-sm text-text/80 dark:text-gray-300 max-w-3xl">
                  The Starter Website at its normal price, plus the first 2 months of the Local SEO Plan after launch:
                  profile posts and photos, help answering reviews and a monthly report. Website Care is included for the first month. Neither plan renews automatically.
                </p>
              </div>
              <Link
                href="/google-business-profile-website-offer"
                className="inline-flex items-center gap-2 text-[#1559a5] dark:text-[#93c5fd] font-heading font-semibold underline whitespace-nowrap"
              >
                See the offer
                <ArrowRight size={20} />
              </Link>
            </div>
          )}
          {customBuild && (
            <div className="mt-8 rounded-card-lg border border-gray-200 dark:border-white/10 bg-background dark:bg-slate-800 p-6 lg:p-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] gap-6 lg:gap-10 items-center">
              <div>
                <SubHeading className="font-heading font-bold text-2xl text-primary dark:text-white mb-1">{customBuild.name}</SubHeading>
                <p className="text-xl font-bold text-primary dark:text-white mb-2">Custom quote</p>
                <p className="text-sm text-text/80 dark:text-gray-300">{customBuild.description}</p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {customBuild.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-text dark:text-gray-200">
                    <Check className="flex-shrink-0 text-accent mt-0.5" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="md" onClick={openCalendly} className="w-full lg:w-auto min-h-[44px] whitespace-nowrap">
                Book a call for a quote
              </Button>
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <SubHeading className="font-heading font-semibold text-2xl text-primary dark:text-white mb-2">
                Monthly Services
              </SubHeading>
              <p className="text-text/70 dark:text-gray-400 text-sm max-w-2xl">
                Every website we build comes with its first month of the Website Care Plan, so
                hosting, updates and small changes are covered from launch day. After that you
                choose whether to keep it, month to month. Local SEO and ads management are
                add-ons. Ads fees are for our work only: you pay your ad budget to Google or Meta
                directly, so you always see what was spent.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {retainers.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`rounded-card-lg border p-6 shadow-soft ${pkg.wide ? 'md:col-span-2' : ''} ${
                  pkg.highlighted
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 dark:border-white/10 bg-background dark:bg-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <MinorHeading className={`font-heading font-semibold text-xl ${pkg.highlighted ? 'text-white' : 'text-primary dark:text-white'}`}>
                      {pkg.name}
                    </MinorHeading>
                    <p className={`text-sm mt-1 ${pkg.highlighted ? 'text-white/80' : 'text-text/80 dark:text-gray-300'}`}>
                      {pkg.description}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className={`font-heading font-bold text-xl sm:whitespace-nowrap ${pkg.highlighted ? 'text-accent' : 'text-primary dark:text-white'}`}>
                      {pkg.key === 'custom' ? 'Custom quote' : renderPrice(pkg.key, pkg.setupKey)}
                    </p>
                    {pkg.priceNote && (
                      <p className={`text-xs mt-1 sm:max-w-[14rem] sm:ml-auto ${pkg.highlighted ? 'text-white/70' : 'text-text/60 dark:text-gray-400'}`}>
                        {pkg.priceNote}
                      </p>
                    )}
                  </div>
                </div>
                <ul className={`space-y-3 mb-6 ${pkg.wide ? 'md:grid md:grid-cols-2 md:gap-x-8 md:space-y-0 md:gap-y-3' : ''}`}>
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2 text-sm ${pkg.highlighted ? 'text-white/90' : 'text-text dark:text-gray-200'}`}
                    >
                      <Check className="flex-shrink-0 text-accent mt-0.5" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant={pkg.highlighted ? 'primary' : 'outline'} size="md" onClick={openCalendly} className="w-full min-h-[44px]">
                    {pkg.key === 'custom' ? 'Book a call for a quote' : 'Book a Call'}
                  </Button>
                  {pkg.href && (
                    <Link
                      href={pkg.href}
                      className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-4 text-sm font-semibold whitespace-nowrap hover:underline ${pkg.highlighted ? 'text-white' : 'text-accent'}`}
                    >
                      Learn more <ArrowRight size={16} aria-hidden />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <SubHeading className="font-heading font-semibold text-2xl text-primary dark:text-white mb-4 text-center">
            Website Types & Starting Prices
          </SubHeading>
          <p className="text-text/70 dark:text-gray-400 text-sm max-w-2xl mx-auto text-center mb-8">
            Every project is different, but these starting points reflect the kinds of
            websites we build most often for service businesses, local brands, and growing
            companies across Nigeria.
          </p>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {WEBSITE_TYPE_GROUPS.map((group) => (
              <div
                key={group.name}
                className="rounded-card-lg border border-gray-200 dark:border-white/10 bg-background dark:bg-slate-800 p-5 shadow-soft text-left"
              >
                <p className="text-xs font-semibold tracking-wide uppercase text-accent mb-1">
                  {renderFromPrice(group.packageKey)}
                </p>
                <MinorHeading className="font-heading font-semibold text-primary dark:text-white mb-1">
                  {group.name}
                </MinorHeading>
                <p className="text-text/80 dark:text-gray-300 text-sm mb-3">{group.examples}</p>
                <p className="text-text/60 dark:text-gray-400 text-xs">
                  Best fit:{' '}
                  <span className="font-medium text-primary dark:text-accent">{group.bestFor}</span>
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Wrapper>
  );
}
