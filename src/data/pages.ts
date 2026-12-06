export type RoutePath =
  | '/'
  | '/google-docs-cleaner'
  | '/word-formatting-cleaner'
  | '/utm-link-cleaner'
  | '/html-to-markdown'
  | '/faq'
  | '/about';

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export interface PageConfig {
  path: RoutePath;
  navLabel: string;
  title: string;
  headline: string;
  subtitle: string;
  description: string;
  keywords: string;
  canonical: string;
  directAnswerTitle: string;
  directAnswer: string;
  howToTitle: string;
  howToSteps: HowToStep[];
  faqs: FaqEntry[];
  preloadedSampleId?: 'messy-article' | 'word-doc' | 'google-docs' | 'styled-table';
  defaultOutputTab?: 'preview' | 'markdown' | 'html' | 'text';
  showWorkspace: boolean;
  showComparisonTable?: boolean;
}

export const SITE_URL = 'https://pastemagic.vercel.app';
export const OWNER_URL = 'https://triamorphsystems.com/';
export const OWNER_NAME = 'Tria Morph Systems';
export const REPO_URL = 'https://github.com/triamorphsystems/pastemagic';

export const PAGES: Record<RoutePath, PageConfig> = {
  '/': {
    path: '/',
    navLabel: 'Cleaner',
    title: 'PasteMagic — Paste Copied Text Without Messy Formatting | Tria Morph Systems',
    headline: 'Paste clean text, not the mess behind it',
    subtitle:
      'Keep bold, lists, headings, and links when copying from Google Docs, Word, or any webpage—without stray fonts or highlights.',
    description:
      'Clean copied text before you paste it into Word, Google Docs, or email. Keep bold, lists, headings, and links while removing unwanted fonts and highlights. Built by Tria Morph Systems.',
    keywords:
      'paste without formatting keep bold, clean copied text, clipboard cleaner, remove background color from copied text, Google Docs cleaner, Word cleaner, PasteMagic, Tria Morph Systems',
    canonical: `${SITE_URL}/`,
    directAnswerTitle: 'Why use PasteMagic instead of Notepad?',
    directAnswer:
      'When you copy text from a website, Google Doc, or Word file, your clipboard pulls in mismatched fonts, bright highlight boxes, and hidden link trackers. Pasting into Notepad erases everything—including your bold text, bullet points, and links. PasteMagic keeps the helpful structure and removes only the visual clutter, right inside your browser.',
    howToTitle: 'How to clean copied text in seconds',
    howToSteps: [
      {
        name: 'Copy text from anywhere',
        text: 'Highlight any article, document, or email and copy it as usual.',
      },
      {
        name: 'Press Ctrl+V on this page',
        text: 'You do not even need to click inside the box—pasting anywhere on the page drops your text in and cleans it right away.',
      },
      {
        name: 'Pick what to keep',
        text: 'Use the checkboxes above the editor to turn bold, italics, underline, lists, headings, or links on or off.',
      },
      {
        name: 'Press Ctrl+C to copy it back',
        text: 'Click Copy clean text (or press Ctrl+C) and paste neatly into Word, Google Docs, Notion, or your inbox.',
      },
    ],
    faqs: [
      {
        question: 'How is this different from Paste as Plain Text (Ctrl+Shift+V)?',
        answer:
          'Plain-text paste wipes out every bit of formatting—turning headings, bullet lists, bold emphasis, and clickable links into plain words. PasteMagic removes messy fonts, colors, and highlights while keeping the parts you want.',
      },
      {
        question: 'Is my pasted text private?',
        answer:
          'Yes. Everything happens directly in your browser. Nothing you paste is sent to or stored on any server.',
      },
      {
        question: 'Who created PasteMagic?',
        answer:
          'PasteMagic is built and maintained by Tria Morph Systems (https://triamorphsystems.com/).',
      },
    ],
    showWorkspace: true,
    showComparisonTable: true,
  },

  '/google-docs-cleaner': {
    path: '/google-docs-cleaner',
    navLabel: 'Google Docs',
    title: 'Google Docs Formatting Cleaner — Keep Bold & Links, Strip Highlights | PasteMagic',
    headline: 'Clean copied Google Docs text',
    subtitle:
      'Loaded with a Google Docs example so you can see how yellow highlights and font styles are removed while bold and links stay intact.',
    description:
      'Clean formatting copied from Google Docs without losing bold text, headings, lists, or links. Removes yellow highlight backgrounds and Arial font overrides automatically.',
    keywords:
      'Google Docs formatting cleaner, remove yellow highlight from copied text, paste from Google Docs without font, clean Google Docs paste, PasteMagic',
    canonical: `${SITE_URL}/google-docs-cleaner`,
    directAnswerTitle: 'Why Google Docs text pastes strangely into other apps',
    directAnswer:
      'Google Docs attaches fixed font names, text sizes, gray or yellow background fills, and hidden wrapper tags to every copied paragraph. PasteMagic turns Google Docs bold and italic styling back into clean standard formatting and removes every background color and font override.',
    howToTitle: 'Cleaning text from Google Docs',
    howToSteps: [
      {
        name: 'Copy from Google Docs',
        text: 'Select your paragraphs, headings, or links inside Google Docs and copy them.',
      },
      {
        name: 'Press Ctrl+V here',
        text: 'PasteMagic clears the preloaded example and cleans your Google Docs text immediately—no font locks or yellow highlights left behind.',
      },
      {
        name: 'Paste into Word, Notion, or email',
        text: 'Click Copy clean text and paste into your destination document so it matches your page style naturally.',
      },
    ],
    faqs: [
      {
        question: 'Will my bold words and clickable links stay intact?',
        answer:
          'Yes. Bold, italics, headings, lists, and clickable links remain cleanly formatted whenever their checkboxes are turned on.',
      },
      {
        question: 'Does it remove the faint white or yellow background behind copied Docs text?',
        answer:
          'Yes. Background colors and highlight fills are stripped automatically so pasted text blends cleanly onto light or dark pages.',
      },
    ],
    preloadedSampleId: 'google-docs',
    showWorkspace: true,
  },

  '/word-formatting-cleaner': {
    path: '/word-formatting-cleaner',
    navLabel: 'Microsoft Word',
    title: 'Microsoft Word Formatting Cleaner — Fix Messy Word Pastes | PasteMagic',
    headline: 'Clean copied Microsoft Word text',
    subtitle:
      'Loaded with a Word document example showing how hidden Office tags, odd spacing, and curly quotes are cleaned up automatically.',
    description:
      'Strip messy Microsoft Word styles, hidden Office tags, extra spacing, and curly quotation marks while keeping bold text, lists, and tables.',
    keywords:
      'Microsoft Word formatting cleaner, clean Word paste, remove Word hidden formatting, fix curly quotes from Word, PasteMagic',
    canonical: `${SITE_URL}/word-formatting-cleaner`,
    directAnswerTitle: 'Fixing Microsoft Word formatting before pasting online',
    directAnswer:
      'Copying from Microsoft Word brings hidden Office tags, Calibri or Times New Roman locks, uneven spacing, invisible space characters, and curly smart quotes. PasteMagic clears the hidden clutter, turns curly quotes into standard quotes, and leaves clean text, headings, lists, and tables.',
    howToTitle: 'How to clean Microsoft Word formatting',
    howToSteps: [
      {
        name: 'Copy from Word',
        text: 'Select text or tables inside Microsoft Word and press Ctrl+C.',
      },
      {
        name: 'Paste anywhere on this page',
        text: 'Press Ctrl+V to replace the sample above and strip Word formatting while preserving structure.',
      },
      {
        name: 'Copy the clean version',
        text: 'Click Copy clean text, or switch the output tab to Plain text or Markdown if you need plain writing.',
      },
    ],
    faqs: [
      {
        question: 'Does this keep Word tables clean?',
        answer:
          'Yes. Tables stay structured as clean rows and columns without carrying Word border thickness or background fills.',
      },
      {
        question: 'Why do quotes change from curly to straight?',
        answer:
          'Curly smart quotes from Word often break web forms, search bars, and code blocks. PasteMagic straightens them automatically (and you can turn that off under More options).',
      },
    ],
    preloadedSampleId: 'word-doc',
    showWorkspace: true,
  },

  '/utm-link-cleaner': {
    path: '/utm-link-cleaner',
    navLabel: 'Link Cleaner',
    title: 'Clean Tracking Tags From Copied Links — Keep Clean URLs | PasteMagic',
    headline: 'Clean tracking codes from copied links',
    subtitle:
      'Loaded with a web article example showing how marketing tags like utm_source and fbclid are stripped while keeping links clickable.',
    description:
      'Remove utm_source, fbclid, gclid, and ad-tracking codes from links inside copied articles while preserving clean clickable links and text formatting.',
    keywords:
      'clean tracking links, remove utm from copied text, strip fbclid gclid, clean web links when copying, PasteMagic',
    canonical: `${SITE_URL}/utm-link-cleaner`,
    directAnswerTitle: 'How link cleaning works inside copied articles',
    directAnswer:
      'Web articles and newsletters often attach long tracking codes like ?utm_source=... or ?fbclid=... to every link. PasteMagic checks each hyperlink inside the text you paste, strips known tracking codes, and keeps the clean link and anchor text.',
    howToTitle: 'Cleaning links in copied text',
    howToSteps: [
      {
        name: 'Copy any article or newsletter section',
        text: 'Highlight paragraphs containing links and copy them normally.',
      },
      {
        name: 'Paste with Ctrl+V',
        text: 'PasteMagic cleans the links and removes custom page fonts and highlights at the same time.',
      },
      {
        name: 'Copy or turn links off completely',
        text: 'Uncheck Links at the top if you want to keep only the words and remove every hyperlink.',
      },
    ],
    faqs: [
      {
        question: 'Will it break normal links like YouTube videos or search results?',
        answer:
          'No. Essential address details stay untouched—only known marketing and ad-tracking codes are removed.',
      },
      {
        question: 'Can I remove all links and keep just the text?',
        answer:
          'Yes. Uncheck Links in the top bar and every link turns back into plain readable words.',
      },
    ],
    preloadedSampleId: 'messy-article',
    showWorkspace: true,
  },

  '/html-to-markdown': {
    path: '/html-to-markdown',
    navLabel: 'Markdown',
    title: 'Turn Copied Rich Text Into Clean Markdown | PasteMagic',
    headline: 'Turn copied text into clean Markdown',
    subtitle:
      'Loaded in Markdown view—paste any formatted page or document and copy clean Markdown right away.',
    description:
      'Paste formatted text from web pages, Google Docs, or Word and convert it directly into clean Markdown headings, bold text, lists, and links.',
    keywords:
      'paste as markdown, convert copied text to markdown, Google Docs to markdown, Word to markdown, PasteMagic',
    canonical: `${SITE_URL}/html-to-markdown`,
    directAnswerTitle: 'Turning copied documents into clean Markdown',
    directAnswer:
      'Instead of rewriting headings, bullets, and links by hand, paste any copied article or document into PasteMagic. It removes messy website styles first and gives you clean Markdown ready for notes, READMEs, or writing apps.',
    howToTitle: 'Converting copied text to Markdown',
    howToSteps: [
      {
        name: 'Copy formatted text',
        text: 'Copy from any web page, Google Doc, Word document, or email.',
      },
      {
        name: 'Paste anywhere here',
        text: 'Press Ctrl+V to clean the text and switch straight into Markdown output.',
      },
      {
        name: 'Copy Markdown',
        text: 'Click Copy Markdown (or press Alt+M) to put the clean Markdown onto your clipboard.',
      },
    ],
    faqs: [
      {
        question: 'Does Markdown output also clean tracking links?',
        answer:
          'Yes. Tracking codes are cleaned from links before Markdown is generated.',
      },
      {
        question: 'Does my text get uploaded anywhere to convert?',
        answer:
          'No. Everything converts locally inside your browser.',
      },
    ],
    preloadedSampleId: 'messy-article',
    defaultOutputTab: 'markdown',
    showWorkspace: true,
  },

  '/faq': {
    path: '/faq',
    navLabel: 'Help & FAQ',
    title: 'PasteMagic Help, Shortcuts & Common Questions | Tria Morph Systems',
    headline: 'Help & common questions',
    subtitle: 'Everything to know about PasteMagic, keyboard shortcuts, and privacy.',
    description:
      'Answers to common questions about PasteMagic by Tria Morph Systems: keeping bold and links when pasting, keyboard shortcuts, supported apps, and browser privacy.',
    keywords:
      'PasteMagic help, PasteMagic FAQ, paste without formatting shortcuts, clipboard privacy, Tria Morph Systems',
    canonical: `${SITE_URL}/faq`,
    directAnswerTitle: 'How PasteMagic works at a glance',
    directAnswer:
      'PasteMagic cleans copied text directly inside your browser. Press Ctrl+V anywhere on the main page to paste and clean, use the simple checkboxes to pick what formatting stays, and press Ctrl+C to copy the clean result back to Word, Google Docs, Notion, or email.',
    howToTitle: 'Helpful keyboard shortcuts',
    howToSteps: [
      {
        name: 'Ctrl+V (or Cmd+V on Mac)',
        text: 'Automatically pastes from your clipboard and cleans the text, even if you did not click inside the box.',
      },
      {
        name: 'Ctrl+C (or Cmd+C on Mac)',
        text: 'Copies your clean formatted text back to the clipboard when no words are highlighted.',
      },
      {
        name: 'Alt+M / Alt+T / Alt+C',
        text: 'Quickly copy Markdown (Alt+M), copy plain text (Alt+T), or clear the workspace (Alt+C).',
      },
    ],
    faqs: [
      {
        question: 'Which apps can I paste the cleaned text into?',
        answer:
          'PasteMagic works smoothly with Google Docs, Microsoft Word, Gmail, Outlook, Notion, Slack, Apple Notes, WordPress, and most modern editors.',
      },
      {
        question: 'Why use PasteMagic instead of pasting into Notepad?',
        answer:
          'Notepad removes everything—your bold text, italics, headings, lists, and clickable links are all lost. PasteMagic removes only messy fonts, colors, highlights, and hidden clutter while keeping the formatting you actually care about.',
      },
      {
        question: 'Can PasteMagic read my clipboard in the background?',
        answer:
          'No. PasteMagic only reads clipboard text when you actively press Ctrl+V or click the Paste button while on the site.',
      },
      {
        question: 'Does PasteMagic save or upload what I paste?',
        answer:
          'Never. All cleaning runs 100% locally inside your browser tab. Optional recent clips are saved strictly on your own device and can be cleared anytime.',
      },
      {
        question: 'Who built and owns PasteMagic?',
        answer:
          'PasteMagic is built, maintained, and owned by Tria Morph Systems (https://triamorphsystems.com/).',
      },
    ],
    showWorkspace: false,
  },

  '/about': {
    path: '/about',
    navLabel: 'About',
    title: 'About PasteMagic — Built & Owned by Tria Morph Systems',
    headline: 'About PasteMagic',
    subtitle: 'A quiet, privacy-first tool built by Tria Morph Systems.',
    description:
      'PasteMagic is a free, privacy-first clipboard cleaner built and owned by Tria Morph Systems (https://triamorphsystems.com/). Learn why we built it and how it works.',
    keywords:
      'About PasteMagic, Tria Morph Systems, triamorphsystems.com, clipboard cleaner, privacy-first web utility',
    canonical: `${SITE_URL}/about`,
    directAnswerTitle: 'Why we built PasteMagic',
    directAnswer:
      'Everyone runs into the same everyday annoyance: you copy a helpful paragraph from a website or Google Doc, paste it into an email or Word file, and suddenly your page has mismatched fonts, bright yellow highlights, and giant headings. Built by Tria Morph Systems (https://triamorphsystems.com/), PasteMagic solves that in two keystrokes without destroying bold text, lists, or links.',
    howToTitle: 'What PasteMagic cleans automatically',
    howToSteps: [
      {
        name: 'Fonts, sizes, and background highlights',
        text: 'Removes forced fonts like Arial or Times New Roman, odd text sizes, and bright highlight boxes.',
      },
      {
        name: 'Hidden document clutter',
        text: 'Strips messy wrapper tags left behind by Microsoft Word, Google Docs, and web CMS pages.',
      },
      {
        name: 'Messy quotes, extra spacing, and link trackers',
        text: 'Fixes curly quotation marks, deletes invisible spaces, collapses blank lines, and strips tracking tags from web links.',
      },
      {
        name: 'Runs privately on your device',
        text: 'Works instantly in your browser with zero account sign-ups, ads, or server uploads.',
      },
    ],
    faqs: [
      {
        question: 'Who owns PasteMagic?',
        answer:
          'PasteMagic is built and owned by Tria Morph Systems (https://triamorphsystems.com/). The source code is open on GitHub at https://github.com/triamorphsystems/pastemagic.',
      },
      {
        question: 'Is PasteMagic free to use?',
        answer:
          'Yes, PasteMagic is completely free to use for personal, academic, and work documents.',
      },
    ],
    showWorkspace: false,
  },
};

export const PAGE_LIST: PageConfig[] = Object.values(PAGES);

export function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean in PAGES) {
    return clean as RoutePath;
  }
  return '/';
}

export function buildStructuredData(page: PageConfig): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${OWNER_URL}#organization`,
      name: OWNER_NAME,
      url: OWNER_URL,
      email: 'triamorphsystem@gmail.com',
      sameAs: [OWNER_URL, 'https://github.com/triamorphsystems', REPO_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'PasteMagic',
      description: 'Paste copied text without unwanted fonts, colors, or highlights.',
      inLanguage: 'en-US',
      publisher: { '@id': `${OWNER_URL}#organization` },
      creator: { '@id': `${OWNER_URL}#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${page.canonical}#webpage`,
      url: page.canonical,
      name: page.title,
      description: page.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#webapp` },
      author: { '@id': `${OWNER_URL}#organization` },
      publisher: { '@id': `${OWNER_URL}#organization` },
      breadcrumb: { '@id': `${page.canonical}#breadcrumb` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'PasteMagic',
      alternateName: 'PasteMagic Clipboard Cleaner',
      url: `${SITE_URL}/`,
      description:
        'A free, client-side clipboard cleaner that keeps bold, italics, underline, lists, headings, and links while stripping unwanted fonts, colors, highlights, Word clutter, and tracking links.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Productivity & Writing Tools',
      operatingSystem: 'Web Browser, Windows, macOS, Linux, ChromeOS',
      browserRequirements: 'Requires JavaScript and a modern web browser',
      isAccessibleForFree: true,
      softwareVersion: '1.0.0',
      license: 'https://opensource.org/licenses/MIT',
      codeRepository: REPO_URL,
      image: `${SITE_URL}/og-image.png`,
      screenshot: `${SITE_URL}/og-image.png`,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      author: { '@id': `${OWNER_URL}#organization` },
      creator: { '@id': `${OWNER_URL}#organization` },
      publisher: { '@id': `${OWNER_URL}#organization` },
      maintainer: { '@id': `${OWNER_URL}#organization` },
      copyrightHolder: { '@id': `${OWNER_URL}#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Keep bold, italic, underline, lists, headings, tables, and clickable links',
        'Remove custom fonts, sizes, text colors, and highlight backgrounds',
        'Clean Google Docs highlights and Microsoft Word hidden formatting automatically',
        'Remove tracking tags from copied web links',
        'Global Ctrl+V auto-paste and Ctrl+C auto-copy workflow',
        '100% browser-based privacy with zero server uploads',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${page.canonical}#breadcrumb`,
      itemListElement:
        page.path === '/'
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: OWNER_NAME,
                item: OWNER_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'PasteMagic',
                item: `${SITE_URL}/`,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 1,
                name: OWNER_NAME,
                item: OWNER_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'PasteMagic',
                item: `${SITE_URL}/`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: page.navLabel,
                item: page.canonical,
              },
            ],
    },
  ];

  if (page.howToSteps.length > 0) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${page.canonical}#howto`,
      name: page.howToTitle,
      description: page.directAnswer,
      step: page.howToSteps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (page.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${page.canonical}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
