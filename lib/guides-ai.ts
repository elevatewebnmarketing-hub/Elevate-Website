import type { Guide } from '@/lib/guides';

/**
 * Guides added 9 November 2026. Written from Elevate's own client data and tests (information nobody else has),
 * checked against Google's and OpenAI's documentation. Sources are listed on each guide.
 */

export const recommendedByChatgpt: Guide = {
  slug: 'how-to-get-recommended-by-chatgpt',
  title: 'How to Get Your Business Recommended by ChatGPT',
  h1: 'How to get your business recommended by ChatGPT',
  description:
    'Test a real customer question, check which sources ChatGPT uses and improve the page a buyer needs. Includes two Nigerian examples and a free page check.',
  published: '2026-11-09',
  updated: '2026-12-24',
  image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  keyTakeaways: [
    'Start with one buying question that leaves out your business name. Write down the suppliers named and open the sources.',
    'Check whether your service page answers the same question with a location, terms, evidence and a way to enquire.',
    'Track mentions, links, recommendations and real enquiries separately. No one can guarantee a place in an answer.',
  ],
  intro: [
    'To get your business considered by ChatGPT, make it easy to verify that you can do the specific job a customer needs. A supplier in Asaba can start by showing which blocks it sells, where it delivers and how a builder can confirm the delivered price.',
  ],
  sections: [
    {
      h2: 'What happened when we asked ChatGPT as a Nigerian buyer?',
      paragraphs: [
        'On 21 December 2026 we tried two questions in separate signed-out chats. We left out Elevate’s name. The first answer pointed to official guides. The second named agencies, including one whose cited homepage showed a domain auction when we checked. Elevate did not appear in either answer.',
      ],
      table: {
        head: ['What we asked about', 'What the answer used', 'What you can check'],
        rows: [
          ['How a Nigerian small business can get recommended', 'OpenAI crawler guidance and Google documentation', 'Does your guide show the reader how to test one decision and link to the original instructions?'],
          ['Who could fix a missing site for an Abuja business', 'Three agency websites', 'Does the service page show the work, evidence from a real project and how to request a quote? Does each link still work?'],
        ],
      },
      after: [
        'Two answers are a snapshot. They cannot tell us how often a company appears or why a source was selected. Repeat your own questions in new chats and check the dates on any evidence you find.',
      ],
    },
    {
      h2: 'How do I get my business recommended by ChatGPT for a specific job?',
      paragraphs: [
        'Try “Who delivers cement blocks to my building site in Asaba?” Then change one detail. Ask “Which supplier can quote for 500 six-inch blocks delivered to Okpanam?” A general company profile may answer the first question. The second needs a product size, delivery area and a way to confirm transport costs.',
        'For our sister company MR DGN Construction, ChatGPT named the company first in one Asaba blocks test on 6 November 2026. We did not isolate a cause. The 500-block example is a test question, not a stock or delivery promise.',
      ],
    },
    {
      h2: 'What Google needs and what ChatGPT needs',
      table: {
        head: ['Question', 'Google Search', 'ChatGPT search'],
        rows: [
          ['How can I help discovery?', 'Link to the page and include its canonical URL in the sitemap.', 'Allow OAI-SearchBot to reach the public page.'],
          ['What should I inspect?', 'Inspect the URL and rendered content in Search Console.', 'Check page text, crawler permissions and server responses.'],
          ['What outcome matters?', 'A relevant query brings a visitor to the right page.', 'An answer accurately describes the service and links to working evidence.'],
          ['How do I measure it?', 'Filter by page and read the Queries tab.', 'Save the prompt, date, answer and cited URLs. Check referrals separately.'],
        ],
      },
    },
    {
      h2: '1. Check where you stand',
      list: [
        'Ask ChatGPT the question your customer would ask: “Who is the best [your service] in [your area]?” Try a few versions and write down who it names.',
        'Search Google for **site:yourdomain.com** to see a sample of your indexed pages. The full picture is in Google Search Console’s Pages report.',
         'Run our [free AI visibility check](/ai-visibility-check) on the service page. It tests one public URL. It cannot reproduce a ChatGPT answer.',
      ],
    },
    {
      h2: '2. Make your website readable without JavaScript',
      paragraphs: [
        'This is the most common problem I find. Many sites built with AI website builders and some page builders send an almost empty page to anything that doesn’t run JavaScript. When we audited our own client sites in October 2026, most of the ones built that way were close to invisible to AI crawlers. The MR DGN Group site sent crawlers **0 readable words** before we rebuilt it.',
        'The fix is a server-rendered site, where the text is already in the HTML. Our [guide to Lovable, Wix and Squarespace SEO](/guides/lovable-wix-squarespace-seo) explains how to check yours.',
      ],
    },
    {
      h2: '3. Let the crawlers in and submit your site',
      list: [
         'Review robots.txt and firewall rules for OAI-SearchBot. GPTBot is a separate control for potential model training. Keep private pages protected.',
        'Submit your sitemap to [Google Search Console](https://search.google.com/search-console/about) and to Bing Webmaster Tools. Bing’s free AI Performance report shows when your pages are cited in Copilot answers.',
        'If a page is missing, [compare it with one that works](/guides/why-your-website-isnt-on-google) before changing your whole site.',
      ],
    },
    {
      h2: '4. Say plainly what you do, where, and for whom',
      paragraphs: [
        'ChatGPT repeats facts it can find. Give each service its own page, name the area in the heading where it’s true, and answer the first question in the first two lines: what you sell, where you deliver or work, and how to reach you. A short summary at the top helps people and AI tools alike.',
        'For MR DGN Construction we separated cement, blocks, pavers and delivery information. For your own delivery page, state the minimum order if there is one, what changes the delivery fee and what the customer should send to get a quote.',
      ],
    },
    {
      h2: '5. Keep your facts the same everywhere',
      paragraphs: [
        'Your business name, address, phone number, opening hours and services should match on your website, your Google Business Profile, Bing Places, Apple Business, Facebook and directories such as VConnect and Finelib. When they disagree, both Google and AI tools are less sure which version is true.',
        'Check the link before you sign in. In a separate test of “how to get my business recommended by chatgpt”, the answer labelled a team subscription page as Business Hub. The [business listing page](https://chatgpt.com/business-hub/) is different. Claiming a profile does not guarantee placement.',
        'If you have access to Business Hub, I’ve also written up [how I claimed and verified Elevate in ChatGPT Business Hub](/guides/chatgpt-business-hub-setup), including the ID, business document and website checks I went through in Nigeria.',
      ],
    },
    {
      h2: '6. Get mentioned on other sites, honestly',
      paragraphs: [
         'Check relevant directories for a working link and accurate services. For example, open your existing Apple Maps listing on a phone and try the website and call buttons. Correct old contact details before creating another listing. A listing alone cannot guarantee a recommendation.',
         'Avoid paid ranking links, fake reviews and automated submissions to unrelated directories.',
      ],
    },
    {
      h2: '7. Watch it for a month, then improve what is close',
      paragraphs: [
        'Our sister company Mansa Luxe Realty went from 53 Google impressions in April 2026, before our search work began, to 974 in November. Its pages appeared in Google’s AI Overviews 363 times from May to October. In our own tests in November 2026, ChatGPT named Mansa Luxe first or second when asked about property in Katampe Extension.',
      ],
      evidenceIds: ['real-estate-abuja-asaba'],
      after: [
         'Repeat the questions after 28 and 56 days. Keep the wording and location fixed. For a larger example, see [the sources ChatGPT used in 20 US contractor questions](/guides/how-contractors-get-recommended-by-chatgpt). Count answers that cite your URL separately from those that suggest hiring you. Check which pages led to contact and confirm project fit before counting qualified enquiries.',
      ],
    },
    {
      h2: 'What you don’t need',
      list: [
        'Special schema markup for AI. Google says its AI features need no special markup; schema still helps normal rich results.',
        'An llms.txt file. Google says it doesn’t use one for its AI features. It does no harm, but it won’t fix an unreadable site.',
        'Pages written in tiny “chunks” for AI. Write for people; Google says the same fundamentals apply.',
        'Anyone who promises to get you into ChatGPT by a date. Nobody controls its answers.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I pay to be recommended by ChatGPT?',
      a: 'No. Its answers are built from what it finds on the web. You can make your site readable and get mentioned on other sites, but you can’t buy a place in the answer.',
    },
    {
      q: 'How long does it take for ChatGPT to start recommending my business?',
      a: 'There is no fixed time. OpenAI says robots.txt changes can take about 24 hours to reach its search systems, but being recommended depends on what other sites say about you, which builds up over weeks and months.',
    },
    {
      q: 'Does ChatGPT use Google or Bing?',
      a: 'ChatGPT search uses its own crawler, OAI-SearchBot, alongside search partners. Submitting your site to both Google Search Console and Bing Webmaster Tools covers the main routes.',
    },
    {
      q: 'Why does ChatGPT recommend my competitor and not me?',
      a: 'Compare the linked sources with the job in the question. Look for a missing service, location, price condition or project example. Check several fresh answers before deciding which gap matters.',
    },
    {
      q: 'Do I need to block GPTBot?',
      a: 'Only if you don’t want your content used to train OpenAI’s models. Blocking GPTBot doesn’t remove you from ChatGPT search; blocking OAI-SearchBot does.',
    },
    {
      q: 'Will this also help me on Google?',
      a: 'Useful content and accessible pages can help discovery in both systems. A Google impression does not show that ChatGPT recommended you.',
    },
  ],
  cta: {
    heading: 'Can a crawler read your service page?',
    text: 'Check one public URL for free. If you want help, send the page, your town and the question customers ask. We can review the gap and quote for any work before you decide.',
    href: '/ai-visibility-check',
    label: 'Run the free AI visibility check',
  },
  sources: [
    { label: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
    { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google: Tips to improve your local ranking', url: 'https://support.google.com/business/answer/7091' },
    { label: 'Google Search Central: Spam policies (link spam)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
  ],
};
