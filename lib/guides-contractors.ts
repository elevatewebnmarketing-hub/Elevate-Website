import type { Guide } from '@/lib/guides';

/**
 * Written from our own test on 24 December 2026: 20 homeowner questions, one per US city, asked once each with web
 * search on and the location set to the United States. Raw tally: seo/data/contractor-chatgpt-test-2026-12-24.csv.
 */
export const contractorsChatgpt: Guide = {
  slug: 'how-contractors-get-recommended-by-chatgpt',
  title: 'How Contractors Get Recommended by ChatGPT: 20 US Tests',
  h1: 'How contractors get recommended by ChatGPT: what 20 US questions showed',
  description:
    'We asked ChatGPT 20 homeowner questions in 20 US cities and recorded every source it linked. See which pages it used and what to fix on your contractor website.',
  published: '2026-12-24',
  image: '/images/guides/contractor-chatgpt-sources.png',
  keyTakeaways: [
    'ChatGPT linked to 61 pages across 20 answers. 37 of them were contractors’ own websites.',
    '16 of the 20 answers linked to at least one contractor’s own site. The other four relied on places like Angi, Houzz, BBB and Thumbtack.',
    'Most of the contractor pages it linked were about one service or one town. Start by giving your main job its own page.',
  ],
  intro: [
    'A homeowner with a leaking roof can now ask ChatGPT who to call and get two or three company names back. We wanted to know where those names come from, so on 24 December 2026 we asked 20 questions a homeowner might ask, each about a different US city, and wrote down every company named and every page linked.',
    'The short version: your own website matters more than we expected, as long as it says clearly what you do and where you do it.',
  ],
  sections: [
    {
      h2: 'Where ChatGPT found the contractors',
      paragraphs: ['The 20 answers named 64 companies and linked to 61 pages. We sorted each linked page by who runs it.'],
      table: {
        head: ['Type of page', 'Pages linked', 'Answers it appeared in'],
        rows: [
          ['**The contractor’s own website**', '37', '16 of 20'],
          ['**Review sites and directories** (Angi, Houzz, BBB, HomeAdvisor, Thumbtack, Birdeye, BuildZoom)', '14', '8 of 20'],
          ['**Cities, state agencies, utilities, trade groups and preservation groups**', '10', '8 of 20'],
        ],
      },
      after: [
        'The third group was mostly used for advice to the homeowner, such as checking a license or a permit. Two were different. A Hartford answer found a restoration company through its entry on a preservation group’s site, and a Portland, Maine answer pointed to the state efficiency program’s list of registered installers.',
      ],
    },
    {
      h2: 'It linked to service pages more than homepages',
      paragraphs: [
        'Of the 37 contractor pages, 14 were homepages and 23 were inner pages. Of those 23, 21 were about a single service or a single location.',
        'The Louisville fence question shows it best. We asked who can install a wood privacy fence. All five companies named had a page about wood or fence installation, and those were the five pages linked. In Rochester, a question about a leaking roof led to two roof repair pages.',
        'If all your services share one page, a homeowner asking about one job has nothing specific to land on. The same is true of an AI tool looking for a source.',
      ],
    },
    {
      h2: 'The facts it repeated about each company',
      paragraphs: ['The answers gave a reason for most of the names. These are the details that kept coming up:'],
      list: [
        '**License or registration numbers.** Answers in Raleigh, Oklahoma City and Tucson quoted the company’s number.',
        '**Manufacturer certifications.** TrexPro Platinum for a deck builder in Richmond, GAF Master Elite for a roofer in Oklahoma City, Mitsubishi Elite Diamond for a heat pump installer in Maine.',
        '**The exact job.** Tub-to-shower conversions, EV chargers, tankless water heaters, room additions.',
        '**Emergency hours.** Both companies suggested for a broken AC in Tampa advertise 24/7 service.',
        '**Time in business and review counts**, usually with the source named.',
      ],
      after: [
        'You can check your own site against that list in ten minutes. Write down which of those facts a stranger could find on your service page without calling you.',
      ],
    },
    {
      h2: 'What happened when no contractor site was linked',
      paragraphs: [
        'Four questions got no link to a contractor’s own website: a concrete driveway in Spokane, exterior painting in Knoxville, a patio and drainage job in Greenville, and siding for an older house in Hartford. ChatGPT still named companies in all four. It relied on their profiles on Angi, BBB, Houzz, HomeAdvisor, Thumbtack, Birdeye and BuildZoom, plus one preservation group.',
        'So keep the profiles you already have accurate, with the same business name, phone number and service list as your website. The test does not show that paying for a directory listing helps, and we have no reason to tell you to buy one.',
      ],
    },
    {
      h2: 'What it searched for before answering',
      paragraphs: [
        'We could also see the web searches behind each answer. In 18 of the 20, at least one search included the word “reviews”. In 10 of the 20, at least one mentioned “licensed” or “license”.',
        'That lines up with what a careful homeowner would do. Show your license number, link to your real reviews, and make both easy to find from the service page. Never offer a discount or gift for a review: Google removes those, and the US Federal Trade Commission’s rule on reviews can apply too.',
      ],
    },
    {
      h2: 'What to fix on your website, in order',
      list: [
        '**Give your best job its own page.** Name the service and the area in the title, for example “Roof Repair in Rochester, NY”.',
        '**Put your proof on that page.** License number and state, insurance, certifications, years in business, and photos of that type of job.',
        '**Say where you work.** List the towns you cover. Give a town its own page only when you have real jobs or details to show for it.',
        '**Check that ChatGPT can open the page.** OpenAI says its search crawler is called OAI-SearchBot. If your robots.txt or firewall blocks it, your pages can’t be shown in ChatGPT search. Our [free check](/ai-visibility-check) shows what a crawler receives.',
        '**Match your profiles.** Use the same name, phone and services on Google, BBB, Angi and any trade directory that lists you.',
        '**Ask the question yourself.** Use a new chat, leave out your company name, and note who is named and which pages are linked. Repeat it a month later with the same wording.',
      ],
      after: [
        'For the general version of this advice, with tests from Nigeria, read [how to get your business recommended by ChatGPT](/guides/how-to-get-recommended-by-chatgpt).',
      ],
    },
    {
      h2: 'All 20 questions and the pages linked',
      paragraphs: ['“Own site” means a page on the website of a company named in the answer.'],
      table: {
        head: ['Question asked about', 'Companies named', 'Pages linked'],
        rows: [
          ['Roof replacement, Columbus OH', '3', '2 own sites, city government'],
          ['Kitchen remodel, Raleigh NC', '3', '1 own site, Houzz (2)'],
          ['AC repair, Tampa FL', '2', '2 own sites'],
          ['Water heater replacement, Boise ID', '5', '5 own sites'],
          ['Hail damage, Oklahoma City OK', '3', '1 own site, trade group, state insurance department'],
          ['Tub to shower conversion, Omaha NE', '3', '2 own sites'],
          ['EV charger installation, Tucson AZ', '3', '2 own sites, electric utility'],
          ['Composite deck, Richmond VA', '4', '3 own sites, HomeAdvisor'],
          ['Concrete driveway, Spokane WA', '3', 'BBB, Angi'],
          ['Exterior painting, Knoxville TN', '4', 'Birdeye, Houzz, Angi, Thumbtack'],
          ['Home addition, Madison WI', '3', '2 own sites, trade group'],
          ['Patio and drainage, Greenville SC', '2', 'Angi, HomeAdvisor'],
          ['Leaking roof, Rochester NY', '2', '2 own sites'],
          ['Window replacement, Des Moines IA', '3', '2 own sites, BBB'],
          ['Foundation repair, San Antonio TX', '3', '2 own sites, city government'],
          ['Custom home, Bozeman MT', '5', '4 own sites'],
          ['Wood privacy fence, Louisville KY', '5', '5 own sites'],
          ['Basement finishing, Grand Rapids MI', '3', '1 own site, BBB, city government'],
          ['Siding on an older house, Hartford CT', '2', 'BuildZoom, two preservation groups'],
          ['Heat pump, Portland ME', '3', '1 own site, state efficiency program'],
        ],
      },
    },
    {
      h2: 'How we ran the test, and its limits',
      paragraphs: [
        'We asked each question once on 24 December 2026 through OpenSEO, a search research tool that sends the question to an OpenAI model (gpt-6-luna) with web search on and the country set to the United States. We left out company names. The counts come from the links returned with each answer, and we sorted each link by who runs the site.',
        'This is not the same as opening the ChatGPT app. Your location, chat history and the model in use can change the answer, and the same question can return different names on another day. Twenty questions is a small sample. The test shows which pages were linked. It doesn’t prove that any one detail caused a company to be picked.',
        'None of the companies in these answers is our client. We build websites from Nigeria and have not yet had a US contractor as a client.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a contractor pay to be recommended by ChatGPT?',
      a: 'You can’t buy a place in the answer itself. OpenAI sells ads in ChatGPT, but says they are labeled as sponsored and do not influence its answers. What you control is whether your pages can be read and whether they answer the homeowner’s question.',
    },
    {
      q: 'Do I need to be on Angi or Houzz to show up?',
      a: 'Not always. In our test, 12 of the 20 answers linked to no review site or directory at all. Four answers relied on them completely, so keep any profile you already have accurate.',
    },
    {
      q: 'Does my Google Business Profile affect ChatGPT?',
      a: 'Our test can’t answer that. No answer linked to a Google Business Profile. Keep yours complete anyway, because homeowners still search Google and Google Maps.',
    },
    {
      q: 'How long until ChatGPT mentions my company?',
      a: 'Nobody can give you an honest date. OpenAI says changes to robots.txt can take about 24 hours to reach its search systems. After that it depends on the question, your pages and what other sites say about you.',
    },
  ],
  cta: {
    heading: 'Want your main service page checked?',
    text: 'Send your website, your trade and the town you want more work in. We’ll tell you what a crawler can read on that page and what’s missing.',
    href: '/us',
    label: 'See contractor website packages',
  },
  sources: [
    { label: 'Our own test, 24 December 2026 (20 questions, table above)', url: 'https://www.elevatewebandmarketing.com/guides/how-contractors-get-recommended-by-chatgpt' },
    { label: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
    { label: 'OpenAI Help Center: About ads in ChatGPT', url: 'https://help.openai.com/en/articles/20001047-about-ads-in-chatgpt' },
    { label: 'US Federal Trade Commission: Consumer Reviews and Testimonials Rule, questions and answers', url: 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers' },
  ],
};
