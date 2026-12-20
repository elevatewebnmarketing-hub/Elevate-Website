import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PricingSection from '@/components/sections/Pricing';
import PricingJsonLd from '@/components/seo/PricingJsonLd';
import TikTokViewContent from '@/components/analytics/TikTokViewContent';

export default function PricingPage() {
  return (
    <>
      <TikTokViewContent contentName="Pricing" />
      <a href="#main-content" className="skip-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="pt-24 pb-16 min-h-screen bg-background dark:bg-slate-900">
        <PricingJsonLd />
        <div className="max-w-7xl 2xl:max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-8">
          <PricingSection isStandalone />
        </div>
      </main>
      <Footer />
    </>
  );
}
