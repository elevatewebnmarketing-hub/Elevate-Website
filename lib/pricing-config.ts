export type LocationCode = 'NG' | 'GB' | 'US' | 'CA' | 'AU';

export type PackageKey =
  | 'starter'
  | 'business'
  | 'ecommerce'
  | 'growth_suite'
  // Old ads-plan keys reused for care plans so stored prices keep working:
  // google_growth = Website Care Plan; meta_growth = Local SEO monthly retainer (was the SEO Care Plan).
  | 'google_growth'
  | 'meta_growth'
  // Added 2026-11-16: local SEO setup fee and ads management (fee only; ad spend is paid to Google/Meta).
  | 'local_seo_setup'
  | 'google_ads'
  | 'meta_ads';

export const ALL_PACKAGE_KEYS: PackageKey[] = [
  'starter',
  'business',
  'ecommerce',
  'growth_suite',
  'google_growth',
  'meta_growth',
  'local_seo_setup',
  'google_ads',
  'meta_ads',
];

export const ALL_LOCATION_CODES: LocationCode[] = ['NG', 'GB', 'US', 'CA', 'AU'];

export interface PricingPackage {
  id: string;
  packageKey: PackageKey;
  locationCode: LocationCode;
  amount: number;
  currencyCode: string;
  currencySymbol: string;
  isMonthly: boolean;
  isCustom: boolean;
  updatedAt: string;
}

export const LOCATION_CURRENCY_MAP: Record<
  LocationCode,
  { code: string; symbol: string; country: string }
> = {
  NG: { code: 'NGN', symbol: '₦', country: 'Nigeria' },
  GB: { code: 'GBP', symbol: 'GBP ', country: 'United Kingdom' },
  US: { code: 'USD', symbol: '$', country: 'United States' },
  CA: { code: 'CAD', symbol: 'CAD ', country: 'Canada' },
  AU: { code: 'AUD', symbol: 'AUD ', country: 'Australia' },
};

export const COUNTRY_TO_LOCATION: Record<string, LocationCode> = {
  NG: 'NG',
  GB: 'GB',
  UK: 'GB',
  US: 'US',
  CA: 'CA',
  AU: 'AU',
};

export const DEFAULT_LOCATION: LocationCode = 'NG';

export const STATIC_PRICING_FALLBACK: Record<
  LocationCode,
  Record<PackageKey, { amount: number; isMonthly: boolean }>
> = {
  NG: {
    starter: { amount: 250000, isMonthly: false },
    business: { amount: 450000, isMonthly: false },
    ecommerce: { amount: 600000, isMonthly: false },
    growth_suite: { amount: 1000000, isMonthly: false },
    google_growth: { amount: 30000, isMonthly: true },
    meta_growth: { amount: 30000, isMonthly: true },
    local_seo_setup: { amount: 70000, isMonthly: false },
    google_ads: { amount: 100000, isMonthly: true },
    meta_ads: { amount: 100000, isMonthly: true },
  },
  GB: {
    starter: { amount: 600, isMonthly: false },
    business: { amount: 1100, isMonthly: false },
    ecommerce: { amount: 2995, isMonthly: false },
    growth_suite: { amount: 3995, isMonthly: false },
    google_growth: { amount: 49, isMonthly: true },
    meta_growth: { amount: 79, isMonthly: true },
    local_seo_setup: { amount: 199, isMonthly: false },
    google_ads: { amount: 299, isMonthly: true },
    meta_ads: { amount: 299, isMonthly: true },
  },
  US: {
    starter: { amount: 750, isMonthly: false },
    business: { amount: 1400, isMonthly: false },
    ecommerce: { amount: 3900, isMonthly: false },
    growth_suite: { amount: 5200, isMonthly: false },
    google_growth: { amount: 59, isMonthly: true },
    meta_growth: { amount: 99, isMonthly: true },
    local_seo_setup: { amount: 249, isMonthly: false },
    google_ads: { amount: 349, isMonthly: true },
    meta_ads: { amount: 349, isMonthly: true },
  },
  CA: {
    starter: { amount: 1695, isMonthly: false },
    business: { amount: 3295, isMonthly: false },
    ecommerce: { amount: 5295, isMonthly: false },
    growth_suite: { amount: 6995, isMonthly: false },
    google_growth: { amount: 349, isMonthly: true },
    meta_growth: { amount: 135, isMonthly: true },
    local_seo_setup: { amount: 339, isMonthly: false },
    google_ads: { amount: 479, isMonthly: true },
    meta_ads: { amount: 479, isMonthly: true },
  },
  AU: {
    starter: { amount: 1895, isMonthly: false },
    business: { amount: 3595, isMonthly: false },
    ecommerce: { amount: 5795, isMonthly: false },
    growth_suite: { amount: 7595, isMonthly: false },
    google_growth: { amount: 399, isMonthly: true },
    meta_growth: { amount: 149, isMonthly: true },
    local_seo_setup: { amount: 379, isMonthly: false },
    google_ads: { amount: 529, isMonthly: true },
    meta_ads: { amount: 529, isMonthly: true },
  },
};

export function buildFallbackPackages(locationCode: LocationCode): PricingPackage[] {
  const { code: currencyCode, symbol: currencySymbol } = LOCATION_CURRENCY_MAP[locationCode];
  return ALL_PACKAGE_KEYS.map((packageKey) => {
    const { amount, isMonthly } = STATIC_PRICING_FALLBACK[locationCode][packageKey];
    return {
      id: `${locationCode.toLowerCase()}_${packageKey}`,
      packageKey,
      locationCode,
      amount,
      currencyCode,
      currencySymbol,
      isMonthly,
      isCustom: false,
      updatedAt: '',
    };
  });
}

export function formatPrice(pkg: PricingPackage): string {
  if (pkg.isCustom) return 'Custom';
  const locale = pkg.locationCode === 'NG' ? 'en-NG' : 'en-US';
  const n = pkg.amount.toLocaleString(locale);
  return `${pkg.currencySymbol}${n}${pkg.isMonthly ? '/mo' : ''}`;
}

/**
 * Every website build comes with its first month of the Website Care Plan (packageKey google_growth).
 * Decided 2026-12-05 (draft): the monthly plan is part of every quote by default, not an optional extra.
 * After the first month it keeps running month to month at the care plan price unless the client says stop.
 */
export const BUILD_PACKAGE_KEYS: PackageKey[] = ['starter', 'business', 'ecommerce', 'growth_suite'];
export const INCLUDED_PLAN_KEY: PackageKey = 'google_growth';
export const INCLUDED_PLAN_NAME = 'Website Care Plan';
export const INCLUDED_PLAN_MONTHS = 1;
