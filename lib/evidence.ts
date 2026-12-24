/**
 * Real Search Console numbers from owned/client sites (no query lists).
 * Source files: MrDGN-Group repo, seo/data/gsc-2026-11-04/ (exported 4 November 2026, web search, last 12 months).
 * Mansa Luxe April and November 2026 were read from Search Console on 24 December 2026.
 * Only complete months are shown. Update this file from a new export; never edit the numbers by hand.
 */

export interface EvidenceMonth {
  month: string; // YYYY-MM
  impressions: number;
  clicks: number;
  /** Impression-weighted average position for the month. */
  position: number;
  /** Times the site appeared in Google's AI Overviews that month; left out when that month was not exported. */
  aiOverview?: number;
}

export interface EvidenceSet {
  id: string;
  /** Anonymised description, shown instead of the domain. */
  label: string;
  /** What changed and when, in plain words. */
  workNote: string;
  source: string;
  months: EvidenceMonth[];
  /** First month after the work started (YYYY-MM). Earlier months are drawn as the "before" period. */
  workStarted?: string;
}

export const evidence: Record<string, EvidenceSet> = {
  'real-estate-abuja-asaba': {
    id: 'real-estate-abuja-asaba',
    label: 'Mansa Luxe Realty: homes in Abuja and land in Asaba',
    workNote:
      'Search work started in July 2026: 30 buyer articles on 3 July, then a page for each area and listing, and fewer, stronger guides from September.',
    source: 'Mansa Luxe Realty, our sister company. Google Search Console, web search, complete months April–November 2026. An impression is one appearance in Google’s search results. AI Overview figures cover May–October.',
    workStarted: '2026-07',
    months: [
      { month: '2026-04', impressions: 53, clicks: 1, position: 5.1 },
      { month: '2026-05', impressions: 46, clicks: 0, position: 9.9, aiOverview: 3 },
      { month: '2026-06', impressions: 74, clicks: 0, position: 14.6, aiOverview: 7 },
      { month: '2026-07', impressions: 455, clicks: 12, position: 18.1, aiOverview: 55 },
      { month: '2026-08', impressions: 603, clicks: 8, position: 15.5, aiOverview: 114 },
      { month: '2026-09', impressions: 726, clicks: 7, position: 13.9, aiOverview: 97 },
      { month: '2026-10', impressions: 843, clicks: 13, position: 10.8, aiOverview: 87 },
      { month: '2026-11', impressions: 974, clicks: 13, position: 11.7 },
    ],
  },
  'building-materials-asaba': {
    id: 'building-materials-asaba',
    label: 'A building materials supplier in Asaba',
    workNote:
      'Product pages for cement, blocks and sand in Asaba, a Google Business Profile that matches the site, and a site AI tools can read.',
    source: 'Google Search Console export, 4 November 2026. Web search only. Domain hidden.',
    months: [
      { month: '2026-05', impressions: 532, clicks: 17, position: 6.2, aiOverview: 18 },
      { month: '2026-06', impressions: 640, clicks: 11, position: 6.4, aiOverview: 46 },
      { month: '2026-07', impressions: 499, clicks: 9, position: 6.5, aiOverview: 68 },
      { month: '2026-08', impressions: 629, clicks: 13, position: 6.5, aiOverview: 75 },
      { month: '2026-09', impressions: 419, clicks: 9, position: 6.0, aiOverview: 46 },
      { month: '2026-10', impressions: 288, clicks: 6, position: 6.9, aiOverview: 26 },
    ],
  },
};
