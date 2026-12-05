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
  h1: string;
  subtitle: string;
  description: string;
  keywords: string;
  canonical: string;
  directAnswerTitle: string;
  directAnswer: string;
  highlights: { title: string; body: string }[];
  howToTitle: string;
  howToSteps: HowToStep[];
  faqs: FaqEntry[];
  sampleId?: 'messy-article' | 'word-doc' | 'google-docs' | 'styled-table';
  sampleButtonLabel?: string;
  defaultOutputTab?: 'preview' | 'markdown' | 'html' | 'text';
  showWorkspace: boolean;
}

export const SITE_URL = 'https://pastemagic.vercel.app';
export const OWNER_URL = 'https://triamorphsystems.com/';
export const OWNER_NAME = 'Tria Morph Systems';
export const REPO_URL = 'https://github.com/triamorphsystems/pastemagic';

export const PAGES: Record<RoutePath, PageConfig> = {
  '/': {
    path: '/',
    navLabel: 'Sanitizer',
    title: 'PasteMagic — Smart Clipboard Styling Sanitizer | Tria Morph Systems',
    h1: 'PasteMagic',
    subtitle: 'Paste without unwanted styling',
    description:
      'Free online clipboard sanitizer built by Tria Morph Systems. Paste without unwanted fonts, colors, or tracking tags while keeping bold, lists, headings, and links.',
    keywords:
      'clipboard sanitizer, paste without formatting, remove formatting keep bold, clean copied text, strip inline styles, Google Docs cleaner, Word HTML cleaner, UTM remover, PasteMagic, Tria Morph Systems',
    canonical: `${SITE_URL}/`,
    directAnswerTitle: 'What is PasteMagic?',
    directAnswer:
      'PasteMagic is a free, 100% client-side clipboard styling sanitizer built by Tria Morph Systems (https://triamorphsystems.com/). It preserves semantic formatting—such as bold, italics, underline, lists, headings, tables, and clean links—while automatically stripping unwanted fonts, colors, background highlights, Microsoft Word XML, and UTM tracking parameters.',
    highlights: [
      {
        title: 'Keep structure, strip clutter',
        body: 'Preserve bold, italics, underline, lists, headings, tables, and links while removing custom fonts, colors, background highlights, and Word XML.',
      },
      {
        title: 'Clean links and zero tracking',
        body: 'Automatically removes marketing parameters like utm_*, fbclid, and gclid, and normalizes smart quotes locally in your browser.',
      },
      {
        title: 'Ready for Docs, Word, and Notion',
        body: 'Copies multi-format rich text and plain text simultaneously, plus instant exports to GitHub-Flavored Markdown, clean HTML, and plain text.',
      },
    ],
    howToTitle: 'How to clean copied text while keeping bold, lists, and links',
    howToSteps: [
      {
        name: 'Copy messy rich text',
        text: 'Copy formatted text from any website, Google Doc, Microsoft Word file, or PDF.',
      },
      {
        name: 'Auto-paste with Ctrl+V',
        text: 'Open PasteMagic and press Ctrl+V (or Cmd+V) anywhere on the page. PasteMagic captures and cleans the HTML immediately.',
      },
      {
        name: 'Select formatting to keep',
        text: 'Toggle Bold, Italic, Underline, Lists, Headings, or Links at the top of the editor, or expand Advanced rules for granular control.',
      },
      {
        name: 'Auto-copy with Ctrl+C',
        text: 'Press Ctrl+C (or click Copy formatted) to copy clean rich text back to your clipboard, or export Markdown, HTML, or Plain text.',
      },
    ],
    faqs: [
      {
        question: 'How do I paste text without unwanted fonts and colors while keeping bold and links?',
        answer:
          'Open PasteMagic at https://pastemagic.vercel.app/ and press Ctrl+V (or Cmd+V) anywhere on the page. PasteMagic automatically strips custom font families, sizes, colors, background highlights, and tracking parameters while keeping bold, italics, lists, headings, and links. Press Ctrl+C to copy the clean formatted version.',
      },
      {
        question: 'Why use PasteMagic instead of Notepad or Ctrl+Shift+V?',
        answer:
          'Notepad and Ctrl+Shift+V (Paste as plain text) destroy all formatting—deleting bold emphasis, bulleted lists, headings, and hyperlinks. PasteMagic acts as a surgical filter that strips only unwanted CSS clutter while keeping meaningful document structure.',
      },
      {
        question: 'Is PasteMagic private and safe for confidential text?',
        answer:
          'Yes. PasteMagic runs 100% client-side inside your browser using the native DOMParser API. Zero clipboard content is uploaded, logged, or sent to any server.',
      },
      {
        question: 'Who built and owns PasteMagic?',
        answer:
          'PasteMagic is designed, built, and owned by Tria Morph Systems (https://triamorphsystems.com/).',
      },
    ],
    showWorkspace: true,
  },

  '/google-docs-cleaner': {
    path: '/google-docs-cleaner',
    navLabel: 'Google Docs Cleaner',
    title: 'Google Docs Formatting Cleaner — Keep Bold & Links, Strip Highlights | PasteMagic',
    h1: 'Google Docs Formatting Cleaner',
    subtitle: 'Convert Google Docs inline spans into clean semantic formatting',
    description:
      'Clean copied Google Docs text without losing bold, italics, lists, or links. Strips 11pt Arial inline CSS, yellow highlights, and docs-internal-guid wrappers.',
    keywords:
      'Google Docs formatting cleaner, clean Google Docs paste, remove Google Docs background color, strip Arial from Google Docs, Google Docs to Word cleaner, PasteMagic, Tria Morph Systems',
    canonical: `${SITE_URL}/google-docs-cleaner`,
    directAnswerTitle: 'How does PasteMagic clean Google Docs formatting?',
    directAnswer:
      'When you copy text from Google Docs, Docs wraps content in a <b id="docs-internal-guid-..."> container and deeply nested <span> elements carrying inline Arial fonts, point sizes, and background highlights. PasteMagic inspects those inline styles, promotes bold and italic spans to semantic <strong> and <em> tags, and strips all inline CSS and guid wrappers.',
    highlights: [
      {
        title: 'Semantic tag recovery',
        body: 'Detects Google Docs span CSS such as font-weight: 700 and font-style: italic and converts them into clean <strong> and <em> elements.',
      },
      {
        title: 'Strips background highlights',
        body: 'Removes yellow highlight backgrounds, gray page fills, and pasted line-height rules that break Word, Notion, or CMS editors.',
      },
      {
        title: 'Removes docs-internal-guid wrappers',
        body: 'Unwraps proprietary Google Docs outer <b> containers whose font-weight: normal would otherwise confuse rich-text editors.',
      },
    ],
    howToTitle: 'How to clean text copied from Google Docs',
    howToSteps: [
      {
        name: 'Copy from Google Docs',
        text: 'Select your paragraphs, headings, lists, or links inside Google Docs and press Ctrl+C (or Cmd+C).',
      },
      {
        name: 'Paste into PasteMagic',
        text: 'Press Ctrl+V (or Cmd+V) anywhere on this page to automatically strip Google Docs Arial styling and highlights.',
      },
      {
        name: 'Copy clean semantic output',
        text: 'Press Ctrl+C to copy clean rich text for Microsoft Word, Notion, Gmail, or WordPress, or switch to the Markdown tab.',
      },
    ],
    faqs: [
      {
        question: 'Why does Google Docs wrap everything in <b> tags when pasted?',
        answer:
          'Google Docs encloses clipboard HTML inside an outer <b id="docs-internal-guid-..." style="font-weight:normal;"> wrapper. PasteMagic recognizes and removes that wrapper while accurately preserving actual bold runs inside the document.',
      },
      {
        question: 'Can I keep Google Docs links and bullet lists while removing Arial font?',
        answer:
          'Yes. By default PasteMagic keeps Links, Lists, Headings, Bold, and Italics while stripping font-family, font-size, color, and background-color attributes.',
      },
    ],
    sampleId: 'google-docs',
    sampleButtonLabel: 'Load Google Docs sample',
    showWorkspace: true,
  },

  '/word-formatting-cleaner': {
    path: '/word-formatting-cleaner',
    navLabel: 'Word Cleaner',
    title: 'Microsoft Word HTML & MsoNormal Cleaner — Strip Office XML | PasteMagic',
    h1: 'Microsoft Word Formatting Cleaner',
    subtitle: 'Remove MsoNormal classes, Office XML tags, and smart quotes cleanly',
    description:
      'Strip Microsoft Word MsoNormal classes, mso-* styles, conditional comments, smart quotes, and zero-width spaces while keeping bold, lists, and tables intact.',
    keywords:
      'Microsoft Word HTML cleaner, remove MsoNormal, strip Word formatting keep bold, clean Word paste for CMS, straighten smart quotes, remove zero width spaces, PasteMagic',
    canonical: `${SITE_URL}/word-formatting-cleaner`,
    directAnswerTitle: 'How does PasteMagic clean Microsoft Word clipboard HTML?',
    directAnswer:
      'Microsoft Word injects class="MsoNormal", mso-* proprietary CSS properties, Office XML namespace tags (<o:p>, <w:WordDocument>), conditional comments, curly smart quotes, and &nbsp; sequences. PasteMagic strips all Office XML artifacts and inline styles while keeping headings, bold text, bullet lists, and tables clean and portable.',
    highlights: [
      {
        title: 'Strips Word XML & MsoNormal',
        body: 'Automatically removes <!--[if gte mso 9]> conditional blocks, <o:p> tags, MsoNormal/MsoListParagraph classes, and mso-* inline CSS.',
      },
      {
        title: 'Straightens curly quotes',
        body: 'Converts typographic smart quotes (“ ” and ‘ ’) into standard ASCII quotes (" " and \' \') so code snippets and CMS fields stay valid.',
      },
      {
        title: 'Removes invisible Unicode junk',
        body: 'Deletes zero-width spaces (\\u200B, \\uFEFF) and collapses non-breaking spaces (&nbsp;) into clean standard whitespace.',
      },
    ],
    howToTitle: 'How to remove Microsoft Word formatting clutter',
    howToSteps: [
      {
        name: 'Copy from Microsoft Word',
        text: 'Select content from your .docx document and copy it to the clipboard.',
      },
      {
        name: 'Paste into PasteMagic',
        text: 'Press Ctrl+V on PasteMagic to strip MsoNormal classes, Calibri/Segoe UI font locks, and Office XML wrappers.',
      },
      {
        name: 'Export clean HTML, Markdown, or Rich Text',
        text: 'Press Ctrl+C to copy clean rich text, or switch to HTML / Markdown for WordPress, Ghost, Webflow, or documentation.',
      },
    ],
    faqs: [
      {
        question: 'Does PasteMagic remove Word Calibri and Times New Roman font locks?',
        answer:
          'Yes. All inline font-family, font-size, and color styles from Word are stripped automatically so pasted text inherits your destination document font.',
      },
      {
        question: 'Does PasteMagic clean Microsoft Word tables?',
        answer:
          'Yes. Clean table mode keeps semantic <table>, <thead>, <tbody>, <tr>, <th>, and <td> markup without Word border width and cell background bloat.',
      },
    ],
    sampleId: 'word-doc',
    sampleButtonLabel: 'Load Word doc sample',
    showWorkspace: true,
  },

  '/utm-link-cleaner': {
    path: '/utm-link-cleaner',
    navLabel: 'UTM Link Cleaner',
    title: 'UTM & Tracking Parameter Cleaner for Copied Links | PasteMagic',
    h1: 'UTM & Link Tracking Cleaner',
    subtitle: 'Strip utm_*, fbclid, and gclid parameters while keeping clean hyperlinks',
    description:
      'Automatically clean tracking queries (utm_source, utm_medium, fbclid, gclid, msclkid) from hyperlinks inside copied text while keeping anchor text and valid query params.',
    keywords:
      'UTM parameter remover, strip tracking links, remove fbclid gclid, clean copied links, link tracking cleaner, clipboard URL sanitizer, PasteMagic',
    canonical: `${SITE_URL}/utm-link-cleaner`,
    directAnswerTitle: 'Which tracking parameters does PasteMagic strip from copied links?',
    directAnswer:
      'PasteMagic inspects every hyperlink inside pasted HTML and removes 20 common analytics and ad-tracking parameters—including utm_source, utm_medium, utm_campaign, utm_term, utm_content, fbclid, gclid, msclkid, mc_cid, mc_eid, and _hsenc—while keeping functional query parameters intact and blocking unsafe javascript: URLs.',
    highlights: [
      {
        title: 'Preserves working links',
        body: 'Keeps clickable anchor text and destination URLs intact while removing bloated UTM, Facebook, Google, HubSpot, and Mailchimp query tags.',
      },
      {
        title: 'Keeps legitimate query strings',
        body: 'Parses URLs structurally so non-tracking parameters such as ?id=42 or ?page=2 remain completely untouched.',
      },
      {
        title: 'Neutralizes dangerous URL schemes',
        body: 'Filters out unsafe javascript:, vbscript:, and inline data: link targets and strips inline event handlers like onclick.',
      },
    ],
    howToTitle: 'How to remove UTM tracking parameters from copied articles',
    howToSteps: [
      {
        name: 'Copy an article or newsletter excerpt',
        text: 'Copy text containing hyperlinks from emails, social posts, or marketing blogs.',
      },
      {
        name: 'Paste into PasteMagic',
        text: 'Press Ctrl+V. PasteMagic cleans every href URL while preserving the anchor text and non-tracking parameters.',
      },
      {
        name: 'Check the Sanitization Report',
        text: 'Click Report in the output bar to see the exact number of tracking parameters and style rules stripped.',
      },
    ],
    faqs: [
      {
        question: 'Will PasteMagic break URLs that need query parameters like YouTube or search links?',
        answer:
          'No. PasteMagic only strips known marketing and tracking keys (utm_*, fbclid, gclid, dclid, msclkid, mc_cid, _hsenc, etc.) and preserves other parameters.',
      },
      {
        question: 'Can I strip links completely and keep only the text?',
        answer:
          'Yes. Simply uncheck "Links" in the top bar (or press the toggle) and PasteMagic turns every link into plain text while keeping the rest of your formatting.',
      },
    ],
    sampleId: 'messy-article',
    sampleButtonLabel: 'Load UTM article sample',
    showWorkspace: true,
  },

  '/html-to-markdown': {
    path: '/html-to-markdown',
    navLabel: 'HTML to Markdown',
    title: 'Clipboard Rich Text & HTML to Clean Markdown Converter | PasteMagic',
    h1: 'Clipboard HTML to Clean Markdown',
    subtitle: 'Convert copied web pages, Docs, and Word text into GitHub-Flavored Markdown',
    description:
      'Convert messy copied rich text from websites, Google Docs, or Microsoft Word directly into clean GitHub-Flavored Markdown. One-click copy or Alt+M.',
    keywords:
      'clipboard to markdown, HTML to markdown online, Google Docs to markdown, Word to markdown, paste rich text as markdown, GitHub Flavored Markdown converter, PasteMagic',
    canonical: `${SITE_URL}/html-to-markdown`,
    directAnswerTitle: 'How do you convert copied rich text directly to Markdown?',
    directAnswer:
      'Paste any copied rich text from a web page, Google Doc, or Word file into PasteMagic using Ctrl+V. PasteMagic sanitizes the DOM tree locally and automatically outputs clean GitHub-Flavored Markdown—supporting headings (#–######), bold (**text**), italics (*text*), lists, blockquotes, fenced code blocks, tables, and tracking-free links.',
    highlights: [
      {
        title: 'Sanitize before converting',
        body: 'Because PasteMagic removes Word XML, Docs spans, and tracking parameters first, the generated Markdown stays clean and free of raw HTML remnants.',
      },
      {
        title: 'GitHub-Flavored Markdown output',
        body: 'Supports headings, unordered and ordered lists, blockquotes, inline code, fenced code blocks, Markdown tables, and clean [label](url) links.',
      },
      {
        title: 'Instant keyboard export',
        body: 'Press Alt+M anywhere on the page or click MD in the output toolbar to copy clean Markdown straight to your clipboard.',
      },
    ],
    howToTitle: 'How to turn copied web articles or docs into clean Markdown',
    howToSteps: [
      {
        name: 'Copy formatted content',
        text: 'Copy sections from documentation sites, Notion, Google Docs, or Word.',
      },
      {
        name: 'Paste with Ctrl+V',
        text: 'PasteMagic receives the rich HTML from your clipboard, cleans all inline styles, and generates Markdown automatically.',
      },
      {
        name: 'Copy Markdown (Alt+M)',
        text: 'Click the Markdown tab or press Alt+M to copy clean Markdown for GitHub, Obsidian, README files, or AI prompts.',
      },
    ],
    faqs: [
      {
        question: 'Does the Markdown converter strip UTM tags from links too?',
        answer:
          'Yes. All sanitization rules—including UTM/tracking removal, smart quote straightening, and zero-width space removal—run before Markdown generation.',
      },
      {
        question: 'Does PasteMagic send my text to an API to generate Markdown?',
        answer:
          'No. Both the HTML sanitizer and the Markdown transformer run 100% locally in your browser with zero network requests.',
      },
    ],
    sampleId: 'messy-article',
    sampleButtonLabel: 'Load sample article',
    defaultOutputTab: 'markdown',
    showWorkspace: true,
  },

  '/faq': {
    path: '/faq',
    navLabel: 'FAQ',
    title: 'PasteMagic FAQ, Keyboard Shortcuts & Privacy Architecture | Tria Morph Systems',
    h1: 'PasteMagic Frequently Asked Questions',
    subtitle: 'Answers on formatting preservation, privacy, shortcuts, and compatibility',
    description:
      'Complete FAQ for PasteMagic by Tria Morph Systems: how auto-paste/auto-copy works, why client-side DOMParser sanitization is private, supported apps, and keyboard shortcuts.',
    keywords:
      'PasteMagic FAQ, clipboard cleaner privacy, paste without formatting shortcuts, Ctrl+V auto paste, Google Docs Word cleaner FAQ, Tria Morph Systems',
    canonical: `${SITE_URL}/faq`,
    directAnswerTitle: 'Summary: How PasteMagic Works',
    directAnswer:
      'PasteMagic is a browser-based clipboard sanitizer created by Tria Morph Systems (https://triamorphsystems.com/). Using your browser’s built-in DOMParser and Async Clipboard API, it lets you press Ctrl+V anywhere to sanitize copied rich text and Ctrl+C anywhere to copy clean formatted output back to Google Docs, Microsoft Word, Notion, Slack, or Gmail.',
    highlights: [
      {
        title: '100% client-side execution',
        body: 'No backend database, no analytics tracking clipboard text, and no server uploads. All processing stays in browser memory.',
      },
      {
        title: 'Multi-MIME ClipboardItem support',
        body: 'Writes both text/html and text/plain simultaneously so rich editors paste clean formatting while code editors receive clean plain text.',
      },
      {
        title: 'Local clip history',
        body: 'Recent clips are stored exclusively in your browser localStorage and can be cleared at any time from the History drawer.',
      },
    ],
    howToTitle: 'Keyboard shortcuts reference',
    howToSteps: [
      {
        name: 'Ctrl+V / Cmd+V (Anywhere)',
        text: 'Auto-captures clipboard HTML or text and runs sanitization immediately without focusing the input box.',
      },
      {
        name: 'Ctrl+C / Cmd+C (When no text is highlighted)',
        text: 'Auto-copies the clean formatted rich text output back to your system clipboard.',
      },
      {
        name: 'Ctrl+Enter / Cmd+Enter',
        text: 'Explicitly copies clean rich formatted output.',
      },
      {
        name: 'Alt+M / Alt+H / Alt+T / Alt+C',
        text: 'Copy clean Markdown (Alt+M), clean HTML (Alt+H), plain text (Alt+T), or clear the input editor (Alt+C).',
      },
    ],
    faqs: [
      {
        question: 'How is PasteMagic different from Ctrl+Shift+V (Paste as plain text)?',
        answer:
          'Ctrl+Shift+V deletes every formatting tag—removing bold, italics, headings, lists, tables, and clickable links. PasteMagic removes only visual clutter (fonts, font sizes, background highlights, colors, Word XML, and UTM parameters) while preserving semantic structure.',
      },
      {
        question: 'Which destination apps work with "Copy formatted"?',
        answer:
          'Google Docs, Microsoft Word, Notion, Slack, Gmail, Apple Notes, Linear, Confluence, WordPress, and most rich-text editors accept PasteMagic’s dual text/html + text/plain clipboard output cleanly.',
      },
      {
        question: 'Can I paste directly from Google Docs and Microsoft Word?',
        answer:
          'Yes. PasteMagic includes dedicated normalization passes for Google Docs styled <span> elements and Microsoft Word MsoNormal classes, conditional comments, and Office XML tags.',
      },
      {
        question: 'Does PasteMagic store or upload my clipboard contents?',
        answer:
          'Never. PasteMagic has zero backend endpoints. Sanitization runs via window.DOMParser inside your browser tab, and history is saved strictly inside localStorage on your own device.',
      },
      {
        question: 'Is PasteMagic free to use?',
        answer:
          'Yes. PasteMagic is completely free, open-source under the MIT license, and built by Tria Morph Systems (https://triamorphsystems.com/).',
      },
      {
        question: 'Who owns and maintains PasteMagic?',
        answer:
          'PasteMagic is built, maintained, and owned by Tria Morph Systems. Visit https://triamorphsystems.com/ to learn more about Tria Morph Systems and its software products.',
      },
    ],
    showWorkspace: false,
  },

  '/about': {
    path: '/about',
    navLabel: 'About',
    title: 'About PasteMagic — Built & Owned by Tria Morph Systems',
    h1: 'About PasteMagic',
    subtitle: 'Built and owned by Tria Morph Systems (triamorphsystems.com)',
    description:
      'Learn about PasteMagic, a client-side clipboard styling sanitizer built by Tria Morph Systems (https://triamorphsystems.com/). Architecture, privacy guarantees, and open-source details.',
    keywords:
      'About PasteMagic, Tria Morph Systems, triamorphsystems.com, clipboard sanitizer architecture, DOMParser HTML sanitizer, open source clipboard cleaner',
    canonical: `${SITE_URL}/about`,
    directAnswerTitle: 'About PasteMagic & Tria Morph Systems',
    directAnswer:
      'PasteMagic (https://pastemagic.vercel.app/) is a free, open-source clipboard sanitization web application engineered and owned by Tria Morph Systems (https://triamorphsystems.com/). It replaces the "paste into Notepad" workaround with surgical, client-side DOM sanitization.',
    highlights: [
      {
        title: 'Owner & Creator: Tria Morph Systems',
        body: 'PasteMagic is built and maintained by Tria Morph Systems (https://triamorphsystems.com/), focusing on fast, privacy-first web utilities and software engineering.',
      },
      {
        title: 'Sandboxed DOMParser Engine',
        body: 'Rather than fragile regex HTML stripping, PasteMagic parses clipboard input through the native browser DOMParser to safely traverse nodes without executing scripts.',
      },
      {
        title: 'Built with React 19, TypeScript & Tailwind v4',
        body: 'Engineered for sub-second load times, clean light and dark themes, accessible keyboard navigation, and zero server runtime overhead.',
      },
    ],
    howToTitle: 'Sanitization pipeline architecture',
    howToSteps: [
      {
        name: '1. Preprocessing & Text Cleanup',
        text: 'Strips HTML comments, Office conditional blocks, <style>/<script> tags, Word XML namespaces, curly quotes, zero-width spaces, and non-breaking spaces.',
      },
      {
        name: '2. Sandboxed DOM Parsing & Span Lifting',
        text: 'Parses HTML into an isolated DOM tree and promotes Google Docs styled spans into semantic <strong>, <em>, <u>, and <s> elements.',
      },
      {
        name: '3. Attribute, Style & URL Filtering',
        text: 'Strips unwanted CSS rules, classes, IDs, dangerous schemes, event handlers, and marketing query parameters based on your active toggles.',
      },
      {
        name: '4. Multi-Format Emission',
        text: 'Outputs clean semantic HTML, GitHub-Flavored Markdown, sanitized plain text, and a real-time character/style reduction report.',
      },
    ],
    faqs: [
      {
        question: 'Who built PasteMagic?',
        answer:
          'PasteMagic was built and is owned by Tria Morph Systems (https://triamorphsystems.com/). Source code is available at https://github.com/triamorphsystems/pastemagic.',
      },
      {
        question: 'How can AI agents and search crawlers index PasteMagic?',
        answer:
          'PasteMagic publishes pre-rendered HTML routes, Schema.org JSON-LD graphs, sitemap.xml, robots.txt, and LLM documentation at /llms.txt and /llms-full.txt.',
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

export function isKnownPath(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean in PAGES;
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
      description: 'Smart clipboard styling sanitizer built by Tria Morph Systems.',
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
      alternateName: 'PasteMagic Clipboard Styling Sanitizer',
      url: `${SITE_URL}/`,
      description:
        'A 100% client-side clipboard styling sanitizer that preserves semantic formatting (bold, italic, underline, lists, headings, links, tables) while stripping unwanted fonts, colors, inline CSS, Microsoft Word XML, and URL tracking parameters.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Productivity & Text Formatting',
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
        'Selective preservation of bold, italic, underline, lists, headings, tables, and hyperlinks',
        'Automatic removal of inline fonts, sizes, text colors, and background highlights',
        'Automated Google Docs span-to-semantic tag conversion and Microsoft Word XML cleanup',
        'URL tracking parameter stripping (utm_*, fbclid, gclid)',
        'Global Ctrl+V auto-paste and Ctrl+C auto-copy clean rich text',
        'Multi-format export: Rich Text, GitHub-Flavored Markdown, Clean HTML, and Plain Text',
        '100% client-side processing with zero server uploads',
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
