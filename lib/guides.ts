import { STATIC_PRICING_FALLBACK } from '@/lib/pricing-config';
import { recommendedByChatgpt } from '@/lib/guides-ai';
import { contractorsChatgpt } from '@/lib/guides-contractors';
import { chatgptBusinessHub } from '@/lib/guides-business-hub';
import { launchOnlineStore, gbpSetup } from '@/lib/guides-growth';

/** Long-form guides at /guides/[slug]. Paragraphs and list items accept **bold** and [text](/path) links. */
export interface Guide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  published: string;
  /** Card image on the blog listing (Unsplash, free to use). */
  image: string;
  /** YYYY-MM-DD, shown in the byline when the guide was revised after publishing. */
  updated?: string;
  /** 3–5 bullet answers under the intro ("The short answer"). */
  keyTakeaways?: string[];
  intro: string[];
  sections: {
    h2: string;
    paragraphs?: string[];
    list?: string[];
    /** H3 sub-answers inside the section (rendered after the list). */
    subsections?: { h3: string; paragraphs?: string[]; list?: string[] }[];
    /** A simple comparison table; cells accept **bold** and links. */
    table?: { head: string[]; rows: string[][] };
    /** Anonymised Search Console chart ids (lib/evidence.ts). */
    evidenceIds?: string[];
    after?: string[];
  }[];
  faqs: { q: string; a: string }[];
  cta: { heading: string; text: string; href: string; label: string };
  sources: { label: string; url: string }[];
}

const gb = STATIC_PRICING_FALLBACK.GB;
const gbp = (n: number) => `£${n.toLocaleString('en-GB')}`;

const whyNotOnGoogle: Guide = {
  slug: 'why-your-website-isnt-on-google',
  title: 'Why Your Website Isn’t Showing Up on Google or ChatGPT',
  h1: 'Why your website isn’t showing up on Google or ChatGPT (and how to fix it)',
  description:
    'Missing pages in ChatGPT search? Compare one working URL with one missing URL, check access and indexing, then test the question your customers ask.',
  published: '2026-10-18',
  updated: '2026-12-21',
  image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
  keyTakeaways: [
    'If one page is missing, compare it with a page that does appear. Test both URLs while signed out.',
    'If the whole site is missing, check access rules, redirects and server responses before rewriting anything.',
    'If ChatGPT can describe the page but never suggests your business, check whether the page proves you can do the job in the location asked about.',
  ],
  intro: [
    'A missing page can mean a crawler could not reach it, a search engine chose a different URL, or the answer used another source. You can narrow this down with one missing page, one working page and the exact question that led you here.',
  ],
  sections: [
    {
      h2: 'Why is ChatGPT search missing pages from my site?',
      paragraphs: [
        'Suppose your homepage appears but your delivery page never does. Open both on a phone without signing in. Follow a link from the homepage to the delivery page. Check the response, then look for the delivery areas and order instructions in the initial HTML.',
      ],
      table: {
        head: ['What you see', 'What to inspect', 'What to do next'],
        rows: [
          ['A login screen or an error', 'Check the public address and any redirect. Look for 403, 404 or a challenge screen.', 'Fix the broken link or access rule for the public page. Keep customer and admin pages private.'],
          ['The page opens but the key text is missing from the HTML', 'Compare View Source with the visible page. Check whether a click loads the service details.', 'Include the essential information in the initial response. Keep interactive features for quoting or booking.'],
          ['Only a similar URL appears on Google', 'Use URL Inspection to compare the declared and Google-selected canonical URLs. Check noindex and internal links.', 'Correct conflicting signals if the page serves a different need. Google’s choice does not establish ChatGPT’s choice.'],
          ['The page is readable but absent from answers', 'Check OAI-SearchBot rules and server logs, then read the sources cited for your question.', 'If access works, fill a real gap such as delivery boundaries, cost exclusions or dated project evidence.'],
        ],
      },
      after: ['[Check a public page for free](/ai-visibility-check). A successful fetch only tells you what our checker received. It cannot confirm indexing or inclusion in an AI answer.'],
    },
    {
      h2: 'Google, Bing and ChatGPT each need something different',
      subsections: [
        {
          h3: 'Why you’re not on Google',
          paragraphs: [
            'Google has to know your pages exist, be able to read them, and find a page that matches the search. The usual gaps: the site was never added to Google Search Console, no sitemap was submitted, or all your services sit on one page.',
            '**Fix:** add the site to Search Console, submit the sitemap, request indexing for your main pages, and give every service its own page with your town in the title (reasons 1, 2 and 7 below).',
          ],
        },
        {
          h3: 'Why you’re not on Bing',
          paragraphs: [
            'Bing doesn’t copy Google’s index. If you never submitted your site to Bing Webmaster Tools, Bing may know little about it, and Bing feeds Microsoft Copilot and other AI search tools.',
            '**Fix:** import your site from Search Console into Bing Webmaster Tools and use IndexNow so Bing hears about new pages straight away (reason 4).',
          ],
        },
        {
          h3: 'Why your website isn’t showing up in ChatGPT',
          paragraphs: [
             'Check whether OAI-SearchBot can reach the page. A successful fetch by your browser or another tool cannot establish what OpenAI received.',
             '**Fix:** make the public text readable and check firewall logs for failed requests. If the page is accessible, follow the [business recommendation guide](/guides/how-to-get-recommended-by-chatgpt) to test relevance.',
          ],
        },
      ],
    },
    {
      h2: 'First, a two-minute test',
      list: [
         'A site: search can show a sample. Use URL Inspection in Google Search Console to check the specific page.',
        'Search for your main service and your town. Are you on the map or on page one?',
        'Ask ChatGPT for “the best [your service] in [your town]”. Are you mentioned? If not, read [how to get your business recommended by ChatGPT](/guides/how-to-get-recommended-by-chatgpt).',
         'Compare the public page with the [free AI visibility check](/ai-visibility-check).',
      ],
    },
    {
      h2: '1. Your site was never submitted to Google Search Console',
      paragraphs: [
        'Google Search Console is Google’s free dashboard for website owners. It’s where you prove you own the site, see which pages Google has indexed, see what people searched before they found you, and ask Google to look at a new page.',
        'Many websites are launched and never added to it. Google can still find a site on its own through links, but a new site with no links can wait a long time. Adding the site and requesting indexing for your main pages is the first fix.',
      ],
    },
    {
      h2: '2. No sitemap was submitted',
      paragraphs: [
        'A sitemap is a file that lists every page on your website, so search engines don’t have to guess. Google says a sitemap helps it crawl your site more efficiently, especially when the site is new or has few links pointing to it.',
        'Most website builders create one at yourdomain.com/sitemap.xml. You can submit it in Search Console, and it should only list real pages you want people to find.',
      ],
    },
    {
      h2: '3. Search engines can’t read your pages',
      paragraphs: [
        'This is the one most people never hear about. Some websites look perfect in a browser but send almost nothing to search engines, because the text only appears after JavaScript code runs. Google can usually run that code later, but it says server-side rendering is still a good idea because not all crawlers can. The crawlers behind ChatGPT, Claude and Perplexity mostly read the raw page without running it.',
        'When we first checked the MR DGN Group website, search engines received 0 readable words. After we rebuilt it with server-side rendering, they received over 400. Sites made with some AI builders had the same problem: read our guide on [Lovable, Wix and Squarespace sites that don’t show up on Google](/guides/lovable-wix-squarespace-seo). If your site has it, a [website redesign](/services/website-redesign) fixes the cause; how much that kind of work usually costs is in our guides for [Nigeria](/blog/website-cost-in-nigeria-2026) and [the UK](/guides/website-cost-uk). In Abuja or Asaba? We do [website design and SEO in Abuja and Asaba](/), with a free first visit [anywhere in Abuja](/locations/abuja).',
      ],
    },
    {
      h2: '4. Your site isn’t on Bing',
      paragraphs: [
        'Google is the biggest search engine, but it isn’t the only one that matters. Bing’s index powers Microsoft Copilot and is one of the sources AI search tools draw on. If you only submit to Google, you’re leaving out a route to AI answers.',
        'Bing Webmaster Tools is free and can import your site straight from Google Search Console. IndexNow then lets your site tell Bing about new or changed pages straight away.',
      ],
    },
    {
      h2: '5. Check your structured data if you use it',
      paragraphs: [
        'Structured data (also called schema) is a small block of code that tells search engines, in their own language, who you are: your business name, what you do, where you work, your phone number, your services and your FAQs. People never see it, but Google and AI tools use it to understand the page and trust the details.',
        'Missing schema alone does not prevent a page from appearing. Every site we build includes it, matched to your Google Business Profile.',
      ],
    },
    {
      h2: '6. A setting is hiding your site',
      paragraphs: [
        'Sometimes the fix is a single switch. Check for any of these:',
      ],
      list: [
        'A “noindex” setting on the page or the whole site. WordPress has “Discourage search engines from indexing this site”; Wix and Squarespace have similar toggles.',
        'A robots.txt file that blocks crawlers.',
        'A password or “coming soon” page left on after launch.',
         'An old address still linked from the main menu after a domain change.',
      ],
    },
    {
      h2: '7. There’s no page for what people search',
      paragraphs: [
        'Think about how you search TikTok, Instagram or YouTube for a video you saw a while back. The app pieces together what you typed and what it has, and shows its best match, because it wants you to stay. Google works the same way: it looks at what the person searched and where they are, and tries to show the page that answers it best.',
         'Give distinct services enough detail to answer real questions. Avoid copying a page for every town. See our [website design service](/services/website-design).',
      ],
    },
    {
      h2: '8. Your Google Business Profile is missing or incomplete',
      paragraphs: [
        'For local searches, the map results appear above the websites. If you serve customers in a town or city, you need a verified Google Business Profile with the right category, your services, real photos and real reviews, and the services on it should match the pages on your website. Our [local SEO service](/services/local-seo) sets this up.',
      ],
    },
    {
      h2: '9. You’re ignoring the smaller searches',
      paragraphs: [
        'Lagos, Abuja and Port Harcourt get a lot of searches, so everyone fights for them. Smaller towns get fewer searches, and that’s exactly why most businesses ignore them. But the people there are still searching. If your website is the one that answers them, you get those customers with far less competition.',
      ],
    },
    {
      h2: 'What fixing it looks like in practice',
      paragraphs: [
        'MR DGN Construction, a building materials supplier in Asaba, had a site that wasn’t readable by search engines, had no service or product pages, and wasn’t in Google Search Console. We fixed all of that, added structured data and connected it to Bing. On 28 September 2026 the owner received an enquiry from a buyer who had found the company through ChatGPT. When we asked ChatGPT where to buy cement blocks in Asaba with delivery on 6 November 2026, it listed MR DGN Construction first, and the site appeared in Google’s AI Overviews 279 times between May and October 2026 (Search Console). Our [Okpanam page](/locations/okpanam) has the details.',
        'If you’d rather hand this to someone, we’re an [SEO company in Nigeria](/locations/nigeria) that fixes all nine of these for a fixed price.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How long does it take Google to index a new website?',
      a: 'Anywhere from a few days to a few weeks. Submitting the site and its sitemap in Google Search Console and requesting indexing for the main pages usually speeds it up. Being indexed is not the same as ranking well: that takes longer.',
    },
    {
      q: 'My site is on Google, so why isn’t it in ChatGPT?',
      a: 'Google indexing is separate from ChatGPT search. Test the exact page, check access for OAI-SearchBot and compare the cited sources with your page.',
    },
    {
      q: 'Do I have to pay Google to show up?',
      a: 'No. The normal search results and the map results are free. Paid ads are a separate thing, and they stop the day you stop paying.',
    },
    {
      q: 'Does submitting my site guarantee I’ll rank?',
      a: 'No. Submitting only makes sure Google knows your pages exist. Ranking depends on how well your pages answer the search, where the person is, and how well known and reviewed your business is.',
    },
  ],
  cta: {
    heading: 'Want us to check your site?',
    text: 'Send us your website or business name. We’ll check whether Google and ChatGPT can find and read it, tell you what to fix, and quote a fixed price if you want us to do it.',
    href: '/ai-visibility-check',
    label: 'Check one public page for free',
  },
  sources: [
    { label: 'Google: Get your website on Google', url: 'https://developers.google.com/search/docs/fundamentals/get-on-google' },
    { label: 'Google: Sitemaps overview', url: 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview' },
    { label: 'Google: JavaScript SEO basics', url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' },
    { label: 'Google: Intro to structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
    { label: 'Bing: IndexNow', url: 'https://www.bing.com/indexnow' },
    { label: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
  ],
};

const builders: Guide = {
  slug: 'lovable-wix-squarespace-seo',
  title: 'Lovable, Wix and Squarespace Sites Not on Google?',
  h1: 'Lovable, Wix or Squarespace site not showing on Google?',
  description:
    'Why Lovable, Wix and Squarespace sites often don’t show up on Google or ChatGPT, what changed in 2026, how to check yours, and when you need a rebuild.',
  published: '2026-10-18',
  updated: '2026-11-16',
  keyTakeaways: [
    'When we checked seven single-page-app sites on 5 and 6 October 2026, six sent crawlers an empty page: 0 to 8 words where we counted. The one that was pre-rendered sent about 700.',
    'Lovable projects created from 13 May 2026 are server-rendered; older ones need upgrading or pre-rendering before Google and AI crawlers can read them properly.',
    'Wix and Squarespace usually render fine. Their problems are settings, hidden pages and thin structure.',
    'You can check your own site in five minutes with the steps below, or with our free AI visibility check.',
  ],
  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  intro: [
    'Website builders make it easy to get a good-looking site online in a day. Getting that site found is a different job, and each builder has its own usual problems. Lovable is the one I’ve had to fix most often.',
  ],
  sections: [
    {
      h2: 'Lovable: the rendering problem',
      paragraphs: [
        'Lovable used to build every site as a client-side React app. The page arrived almost empty, and the text only appeared after JavaScript ran in the browser. From my own work: even after submitting these sites to Google Search Console, they still had to be restructured with server-side rendering before Google and AI crawlers could properly read them.',
        'This has changed. According to Lovable’s own documentation, projects created from 13 May 2026 use server-side rendering (TanStack Start), so crawlers get the full page on the first request. Older projects get pre-rendered pages served only to verified crawlers such as Googlebot and Bingbot, and they can be upgraded to the new setup, which uses Lovable credits.',
      ],
      subsections: [
        {
          h3: 'Built before May 2026 and hosted on Lovable',
          paragraphs: [
            'Verified crawlers get a pre-rendered copy. Third-party checkers (ours included) aren’t verified, so they may show your page as empty even when Google sees it. Use the URL Inspection tool in Google Search Console to see what Google gets.',
          ],
        },
        {
          h3: 'Built before May 2026 and exported to Vercel, Netlify or elsewhere',
          paragraphs: [
            'You don’t get Lovable’s pre-rendering. Most crawlers will see an empty page until the site is upgraded or rebuilt.',
          ],
        },
        {
          h3: 'Built after May 2026',
          paragraphs: [
            'Rendering is handled, but the rest still isn’t. Lovable says it doesn’t always create a sitemap, and the starting titles and descriptions are generic.',
          ],
        },
      ],
    },
    {
      h2: 'Can you connect a Lovable site to Wix?',
      paragraphs: [
        'Yes. Lovable has an official Wix connector. It lets your Lovable app talk to Wix’s services, for example a Wix store or bookings, through a Wix API key. It doesn’t move your Lovable site onto Wix, and it doesn’t change how Google sees your pages.',
      ],
      subsections: [
        {
          h3: 'How to connect them',
          list: [
            'In Wix, open the API Keys Manager and create a key just for this, named something like “Lovable integration”. Note the Wix account ID it belongs to.',
            'In Lovable, a workspace owner or admin adds the Wix connector and enters the key and account ID.',
            'In your project chat, ask Lovable to link the project to Wix. Wix usage, quotas and billing stay with Wix.',
            'To change keys later, create a new one in Wix and update the connection; Lovable can’t create or rotate Wix keys for you.',
          ],
        },
        {
          h3: 'What it means for SEO',
          paragraphs: [
            'Google still reads the Lovable front end, not Wix. So the rendering rules above apply: a project from before May 2026, especially one hosted outside Lovable, still needs upgrading or pre-rendering before crawlers can read it.',
          ],
        },
      ],
    },
    {
      h2: 'What we found when we checked real sites',
      paragraphs: [
        'On 5 and 6 October 2026 we fetched the homepages of client and partner sites the way crawlers do, without running JavaScript, and counted what came back.',
      ],
      table: {
        head: ['How the site was built', 'Sites checked', 'What crawlers received'],
        rows: [
          ['Single-page app (React/Vite, the way Lovable used to build)', '6', 'An empty shell: 0 to 8 words where we counted, often no H1 and no links'],
          ['Single-page app, pre-rendered', '1', 'About 700 words, with structured data'],
          ['Next.js, server-rendered (this site)', '1', 'About 1,400 words on the homepage'],
          ['WordPress', '1', 'The full page'],
        ],
      },
      after: [
        'One of the empty sites was the MR DGN Group website. After we rebuilt it so the text is in the HTML, its pages became readable to Google and AI tools on the first request.',
      ],
    },
    {
      h2: 'Wix: usually a settings or content problem',
      paragraphs: [
        'Wix sends readable pages to search engines, and Wix says every page on a live site can be indexed by default. When a Wix site doesn’t show up, it’s usually one of these:',
      ],
      list: [
        'The “Let search engines index this page” toggle is off for a page, or the whole site is hidden from search.',
        'The site is still on a free yourname.wixsite.com address instead of your own domain.',
        'The site was never connected to Google Search Console.',
        'All the services are on one page, so there’s nothing specific for Google to match.',
        'Titles and descriptions were left as the template’s defaults.',
      ],
    },
    {
      h2: 'Squarespace: hidden pages and thin structure',
      paragraphs: [
        'Squarespace also sends readable pages and creates a sitemap at yourdomain.com/sitemap.xml automatically. The common problems are:',
      ],
      list: [
        'The site-wide “Block search engine crawlers” setting is on, or individual pages have “Hide page from search results” switched on.',
        'The site is still password-protected or in trial after launch.',
        'The site was never verified in Google Search Console.',
        'A one-page layout with every service on the homepage.',
        'Blank SEO titles and descriptions on most pages.',
      ],
    },
    {
      h2: 'How to check your site in five minutes',
      list: [
        'Open your site, press Ctrl+U (or Cmd+Option+U on a Mac) to view the page source, and search for your main headline. If it isn’t there, crawlers that don’t run JavaScript can’t see it either.',
        'In Google Search Console, use URL Inspection on your homepage and click “View crawled page”.',
        'Type **site:yourdomain.com** into Google to see how many of your pages are indexed.',
        'Run the [free AI visibility check](/ai-visibility-check) for a quick score.',
      ],
    },
    {
      h2: 'Fixing rendering is only the start',
      paragraphs: [
        'Once crawlers can read your site, the same rules apply as for any website: one page per service, titles that say what you do and where, answers to the questions your customers ask, structured data, a submitted sitemap, Bing as well as Google, and a matching Google Business Profile. Our guide on [why your website isn’t on Google or ChatGPT](/guides/why-your-website-isnt-on-google) goes through each one.',
      ],
    },
    {
      h2: 'Do you need a rebuild?',
      list: [
        '**Wix or Squarespace:** usually not. Fix the settings, connect Search Console, and split your services into proper pages first.',
        '**Lovable built before May 2026:** upgrade the project or rebuild it with server-side rendering. If it’s exported and hosted elsewhere, this matters even more.',
        '**Any builder, but the site has no service pages and brings no enquiries:** a [website redesign](/services/website-redesign) that keeps your existing addresses and adds redirects is often faster than patching.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is Wix bad for SEO?',
      a: 'No. Wix sends readable pages and has the settings you need. Most Wix sites that don’t rank are missing service pages, have default titles, or were never added to Google Search Console.',
    },
    {
      q: 'Can a Lovable site rank on Google in 2026?',
      a: 'Yes, if it’s rendered properly and built well. New Lovable projects are server-rendered. Older ones should be upgraded, especially if they’re hosted outside Lovable.',
    },
    {
      q: 'Can I connect Lovable to Wix?',
      a: 'Yes. Lovable’s official Wix connector links your app to Wix services such as stores or bookings using a Wix API key and account ID. Google still reads your Lovable pages, so they still need to be server-rendered or pre-rendered.',
    },
    {
      q: 'Will moving my site to a new platform lose my rankings?',
      a: 'It can, if old page addresses stop working. A careful move keeps the same addresses where possible and redirects the rest, so Google carries your rankings across.',
    },
  ],
  cta: {
    heading: 'Not sure what’s wrong with your site?',
    text: 'Send us your website. We’ll check what Google and ChatGPT can read, tell you whether it needs a fix or a rebuild, and quote a fixed price.',
    href: '/services/website-redesign',
    label: 'See our website redesign service',
  },
  sources: [
    { label: 'Lovable: Optimize your app for SEO and AI search', url: 'https://docs.lovable.dev/features/seo-aeo' },
    { label: 'Lovable: Upgrade a project to TanStack Start', url: 'https://docs.lovable.dev/features/upgrade-to-tanstack-start' },
    { label: 'Lovable: Wix integration', url: 'https://docs.lovable.dev/integrations/wix' },
    { label: 'Wix: Build with a vibe coding platform', url: 'https://dev.wix.com/docs/go-headless/self-managed-headless/get-started/build-with-a-vibe-coding-platform' },
    { label: 'Wix: Site not appearing in search engine results', url: 'https://support.wix.com/en/article/site-not-appearing-in-search-engine-results' },
    { label: 'Squarespace: Hiding your site from search results', url: 'https://support.squarespace.com/hc/en-us/articles/21829426828045-Hiding-your-site-from-search-results' },
    { label: 'Squarespace: Why doesn’t my site appear in Google search results?', url: 'https://support.squarespace.com/hc/en-us/articles/205813898-Why-doesn-t-my-site-appear-in-Google-search-results' },
    { label: 'Google: JavaScript SEO basics', url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' },
  ],
};

const ukCost: Guide = {
  slug: 'website-cost-uk',
  title: 'How Much Does a Website Cost in the UK in 2026?',
  h1: 'How much does a website cost in the UK in 2026?',
  description:
    'Typical UK website prices in 2026 for DIY builders, freelancers and agencies, the running costs after launch, and the questions to ask before you pay a quote.',
  published: '2026-10-18',
  updated: '2026-11-20',
  image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  intro: [
    'The honest answer is anything from a few pounds a month to tens of thousands. The useful answer depends on what the website has to do. Here are typical UK prices in 2026, what changes them, and how to judge a quote.',
  ],
  sections: [
    {
      h2: 'Typical UK prices in 2026',
      paragraphs: [
        'These ranges come from UK web agencies’ own 2026 pricing guides, so treat them as rough market rates rather than official figures:',
      ],
      list: [
        '**DIY website builder (Wix, Squarespace):** about £9 to £119 a month on Wix and £12 to £79 on Squarespace, before VAT, plus your own time.',
        '**Freelancer, 5-page brochure site:** about £500 to £3,000, depending on experience.',
        '**Agency, small brochure site:** about £3,000 to £12,000. London agencies are often quoted at £8,000 to £25,000.',
        '**Online shop:** about £5,000 to £20,000 or more through an agency.',
      ],
      after: [
        'One guide puts the typical spend for most UK small businesses at £3,000 to £6,000, and warns that copywriting, photography and SEO can add 30 to 50% to a quote that leaves them out.',
      ],
    },
    {
      h2: 'Running costs after launch',
      list: [
        '**Domain:** about £10 to £15 a year for a .co.uk.',
        '**Hosting:** roughly £7 to £18 a month for most small sites.',
        '**Maintenance or care plan:** from about £25 a month for basic updates and backups, and £100 to £500 a month for ongoing content and SEO work.',
      ],
      after: ['Altogether, a typical small business site costs about £500 to £2,500 a year to run. Building for a business in Nigeria instead? Prices there are very different: see [how much a website costs in Nigeria in 2026](/blog/website-cost-in-nigeria-2026).'],
    },
    {
      h2: 'What actually changes the price',
      list: [
        'How many pages, and whether each service gets its own page.',
        'Who writes the words. Good copy that answers your customers’ questions takes time.',
        'Bookings, payments, memberships or a shop.',
        'Whether SEO setup is included or sold later as an extra.',
        'How many rounds of changes you get after the first draft.',
      ],
    },
    {
      h2: 'The expensive mistake: a nice site nobody finds',
      paragraphs: [
        'Most clients ask me how the site will look and how long it will take. Those matter. But a beautiful website that doesn’t show up when your customers search is money spent for nothing. The real question is: when someone near you has the problem you solve and searches for it, will your business be the one they find?',
        'That’s why the cheapest quote can be the most expensive. Read [why websites don’t show up on Google or ChatGPT](/guides/why-your-website-isnt-on-google) before you compare prices.',
      ],
    },
    {
      h2: 'Questions to ask before you pay any quote',
      list: [
        'Will I own the website and the domain once it’s paid for?',
        'Is Google Search Console, Bing, a sitemap and structured data included?',
        'Will the pages be readable without JavaScript?',
        'Does each service get its own page?',
        'How many rounds of changes are included, and how long will it take?',
        'What will I pay each month after launch?',
        'Can I see live sites you’ve built that bring in enquiries?',
      ],
    },
    {
      h2: 'What we charge UK clients',
      paragraphs: [
        `We’re a small team based in Nigeria working remotely with UK clients, which keeps our costs lower than a UK agency’s. Our fixed prices: **Starter Website ${gbp(gb.starter.amount)}**, **Business Website ${gbp(gb.business.amount)}**, and [care plans](/services/website-maintenance) from ${gbp(gb.google_growth.amount)} a month. Every site includes the SEO setup above, not as an extra.`,
        'A Starter site usually launches in 7 to 10 business days and a Business site takes 2 to 4 weeks, once we have your content. Already have a site that isn’t bringing enquiries? A [website redesign](/services/website-redesign) can cost less than starting again. See [SEO websites for UK small businesses](/uk) for how we work with UK clients, all our [website design, SEO and ads services](/services), or the full [pricing page](/pricing).',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why do some websites cost £300 and others £10,000?',
      a: 'The cheap ones are usually a template with your logo and little else. The expensive ones include strategy, original copy, custom design and SEO, and agency overheads. Compare what’s included, not just the price.',
    },
    {
      q: 'Is a cheap website worth it?',
      a: 'Only if it still gets you found. A low price is fine if the site has a page per service, is readable by search engines and AI, and is set up in Google Search Console. If not, you’ll pay again later.',
    },
    {
      q: 'Do I have to pay monthly for a website?',
      a: 'You’ll always pay for a domain and hosting. A care plan is optional, but someone has to keep the site updated, backed up and secure.',
    },
    {
      q: 'How long does a small business website take?',
      a: 'With us, a Starter site usually launches in 7 to 10 business days and a Business site takes 2 to 4 weeks, once we have your content. Agencies with a queue or a big custom build can take months.',
    },
  ],
  cta: {
    heading: 'Get a fixed quote',
    text: 'Tell us what your business does and what you need the website to do. We’ll check your current site for free and send a fixed price in pounds.',
    href: '/uk',
    label: 'See how we work with UK businesses',
  },
  sources: [
    { label: 'Kwiboo: How much does a website cost in the UK? A 2026 breakdown', url: 'https://www.kwiboo.com/blog/How-much-does-a-website-cost-in-the-UK-A-2026-breakdown' },
    { label: 'Whito: Website design costs UK', url: 'https://whito.co.uk/research/website-design-costs-uk/' },
  ],
};

export const guides: Guide[] = [contractorsChatgpt, chatgptBusinessHub, launchOnlineStore, gbpSetup, recommendedByChatgpt, whyNotOnGoogle, builders, ukCost];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
