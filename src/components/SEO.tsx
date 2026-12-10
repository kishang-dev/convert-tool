import Head from 'next/head';
import { MASTER_SEO_DATA } from '@/data/seoKeywordsData';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  keywords?: string | string[];
  structuredData?: object | object[];
  faqItems?: FAQItem[];
  breadcrumbs?: BreadcrumbItem[];
  softwareCategory?: string;
  ratingValue?: string;
  ratingCount?: string;
  isHomePage?: boolean;
  toolId?: string;
}

const SITE_NAME = 'ToolBasketAI';
const BASE_URL = 'https://toolbasketai.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image/index.png`;
const DEFAULT_DESCRIPTION =
  'ToolBasketAI is your all-in-one free online toolkit. Convert PDFs, merge & compress PDF without quality loss, resize & crop images, format JSON/XML/SQL client-side, generate secure hashes, build AI resumes, extract OCR text, and 150+ free tools — 100% private, fast & secure.';
const DEFAULT_KEYWORDS = [
  'free online tools', '150+ free web tools', 'ToolBasketAI', 'no watermark free tools', 'no signup online tools',
  'free PDF converter online', 'merge PDF free no watermark', 'split PDF online', 'compress PDF without quality loss',
  'compress PDF under 100KB', 'PDF to Word converter', 'Word to PDF free', 'PDF to Excel converter', 'Excel to PDF online',
  'PowerPoint to PDF', 'PDF to PPTX', 'HTML to PDF', 'PDF to HTML', 'PDF to JPG', 'PDF to PNG', 'rotate PDF pages',
  'unlock PDF online', 'protect PDF with password', 'add watermark to PDF', 'PDF page numberer', 'extract PDF pages',
  'delete PDF pages', 'PDF to grayscale', 'PDF metadata editor', 'reorder PDF pages', 'edit PDF online free',
  'image resizer online by pixel', 'image cropper online', 'compress JPG PNG WebP', 'image converter online',
  'PNG to WebP', 'JPG to WebP', 'convert to JPG', 'convert to PNG', 'SVG to PNG', 'SVG optimizer online',
  'image color palette extractor', 'add watermark to image', 'text to image generator', 'QR code generator free',
  'custom QR code maker', 'HEX to RGB converter', 'RGB to HSL color picker', 'aspect ratio calculator',
  'online OCR text extractor', 'image to text OCR', 'handwriting OCR online', 'receipt OCR scanner',
  'PDF text OCR', 'multilingual OCR 100 languages', 'AI resume builder 240+ templates', 'free ATS resume maker',
  'AI flowchart diagram maker', 'JSON formatter and minifier client side', 'JSON validator online', 'JSON diff checker',
  'YAML to JSON converter', 'CSV to JSON converter', 'JSON to TypeScript interface', 'JSON to CSV converter',
  'JSON string escaper', 'SQL formatter online', 'visual SQL query builder', 'XML formatter and validator',
  'JSON to XML converter', 'HTML formatter', 'CSS formatter', 'JS TS formatter', 'code minifier online',
  'Markdown editor online', 'Markdown table generator', 'Regex tester online', 'Base64 encoder decoder',
  'JWT decoder online', 'JWT structure builder', 'UUID and hash generator', 'MD5 SHA256 generator',
  'HMAC SHA256 generator', 'URL encoder decoder', 'HTML entity encoder', 'Unicode escape converter',
  'strong password generator', 'random password maker', 'DNS lookup tool', 'MX TXT NS record checker',
  'HTTP header checker', 'what is my IP address', 'User-Agent parser', 'Linux chmod calculator',
  'cron expression generator', 'Unix timestamp converter', 'CSS gradient generator', 'CSS box shadow generator',
  'CSS border radius generator', 'CSS flexbox generator', 'CSS grid generator', 'SEO meta tag generator',
  'Open Graph tag generator', 'robots.txt generator', 'XML sitemap generator', 'JSON-LD schema markup generator',
  'Google SERP snippet preview', 'SEO URL slug generator', 'keyword density checker', 'readability checker',
  'robots meta tag generator', 'UTM link builder', 'WhatsApp link generator', 'mailto link generator',
  'word counter online', 'character counter', 'line counter', 'remove duplicate lines', 'sort lines alphabetically',
  'find and replace text', 'reverse text generator', 'lorem ipsum generator', 'ASCII banner generator',
  'binary to text converter', 'morse code translator', 'roman numeral converter', 'number base converter',
  'universal unit converter', 'temperature converter', 'speed converter', 'area converter', 'time zone converter',
  'age calculator', 'BMI calculator', 'loan EMI calculator', 'compound interest calculator', 'percentage calculator',
  'discount calculator', 'tip calculator', 'GPA calculator', 'electricity cost calculator', 'fuel cost calculator',
  'pomodoro focus timer', 'online countdown timer', 'online stopwatch', 'random number generator', 'coin flipper'
].join(', ');

const ROUTE_OG_MAP: Record<string, string> = {
  '/': '/og-image/index.png',
  '/about': '/og-image/about.png',
  '/contact': '/og-image/contact.png',
  '/blog': '/og-image/blog.png',
  '/privacy': '/og-image/privacy.png',
  '/terms': '/og-image/terms.png',
  '/tools': '/og-image/tools.png',
  '/merge-pdf': '/og-image/merge-pdf.png',
  '/split-pdf': '/og-image/split-pdf.png',
  '/compress-pdf': '/og-image/compress-pdf.png',
  '/editor': '/og-image/pdf-editor.png',
  '/protect-pdf': '/og-image/protect-pdf.png',
  '/pdf-unlock': '/og-image/unlock-pdf.png',
  '/rotate-pdf': '/og-image/rotate-pdf.png',
  '/pdf-to-image': '/og-image/pdf-to-image.png',
  '/pdf-watermark': '/og-image/pdf-watermark.png',
  '/pdf-number': '/og-image/pdf-page-numberer.png',
  '/pdf-extract-pages': '/og-image/pdf-page-extractor.png',
  '/pdf-delete-pages': '/og-image/pdf-page-delete.png',
  '/pdf-grayscale': '/og-image/pdf-grayscale.png',
  '/pdf-metadata': '/og-image/pdf-metadata-editor.png',
  '/pdf-reorder': '/og-image/pdf-page-reorder.png',
  '/pdf-to-word': '/og-image/pdf-to-word.png',
  '/word-to-pdf': '/og-image/word-to-pdf.png',
  '/pdf-to-excel': '/og-image/pdf-to-excel.png',
  '/ppt-to-pdf': '/og-image/ppt-to-pdf.png',
  '/html-to-pdf': '/og-image/html-to-pdf.png',
  '/pdf-to-html': '/og-image/pdf-to-html.png',
  '/pdf-to-text': '/og-image/pdf-to-text.png',
  '/text-to-pdf': '/og-image/text-to-pdf.png',
  '/csv-to-pdf': '/og-image/csv-to-pdf.png',
  '/pdf-to-csv': '/og-image/pdf-to-csv.png',
  '/pdf-to-speech': '/og-image/pdf-to-speech.png',
  '/speech-to-pdf': '/og-image/speech-to-pdf.png',
  '/video-to-pdf': '/og-image/video-to-pdf-notes.png',
  '/audio-to-transcript': '/og-image/audio-to-transcript.png',
  '/word-to-text': '/og-image/word-to-text.png',
  '/excel-to-csv': '/og-image/excel-to-csv.png',
  '/csv-to-excel': '/og-image/csv-to-excel.png',
  '/text-to-word': '/og-image/text-to-word.png',
  '/html-to-word': '/og-image/html-to-word.png',
  '/image-resizer': '/og-image/image-resizer.png',
  '/image-cropper': '/og-image/image-cropper.png',
  '/image-converter': '/og-image/image-converter.png',
  '/convert-to-jpg': '/og-image/convert-to-jpg.png',
  '/convert-to-png': '/og-image/convert-to-png.png',
  '/svg-to-image': '/og-image/svg-to-image.png',
  '/image-watermark': '/og-image/image-watermark.png',
  '/image-compressor': '/og-image/image-compressor.png',
  '/png-to-webp': '/og-image/png-to-webp.png',
  '/jpg-to-webp': '/og-image/jpg-to-webp.png',
  '/image-palette': '/og-image/image-color-palette.png',
  '/svg-optimizer': '/og-image/svg-optimizer.png',
  '/text-to-image': '/og-image/text-to-image.png',
  '/resume-builder': '/og-image/resume-builder.png',
  '/drowChart': '/og-image/drowChart.png',
  '/base64': '/og-image/base64-encoder-decoder.png',
  '/jwt': '/og-image/jwt-decoder.png',
  '/json-formatter': '/og-image/json-formatter.png',
  '/json-validator': '/og-image/json-validator.png',
  '/json-diff': '/og-image/json-diff-checker.png',
  '/yaml-json': '/og-image/yaml-json-converter.png',
  '/csv-json': '/og-image/csv-json-converter.png',
  '/regex-tester': '/og-image/regex-tester.png',
  '/xml-tool': '/og-image/xml-formatter.png',
  '/sql-formatter': '/og-image/sql-formatter.png',
  '/sql-query-builder': '/og-image/sql-query-builder.png',
  '/markdown-editor': '/og-image/markdown-editor.png',
  '/code-minifier': '/og-image/code-minifier.png',
  '/hash-generator': '/og-image/uuid-hash-generator.png',
  '/url-encoder': '/og-image/url-encoder-parser.png',
  '/json-to-xml': '/og-image/json-to-xml.png',
  '/html-formatter': '/og-image/html-formatter.png',
  '/css-formatter': '/og-image/css-formatter.png',
  '/js-formatter': '/og-image/js-ts-formatter.png',
  '/case-converter': '/og-image/string-case-converter.png',
  '/text-diff': '/og-image/text-diff-checker.png',
  '/ocr': '/og-image/ocr.png',
  '/image-to-text': '/og-image/image-to-text-ocr.png',
  '/handwriting-ocr': '/og-image/handwriting-ocr.png',
  '/receipt-ocr': '/og-image/receipt-invoice-ocr.png',
  '/pdf-ocr-text': '/og-image/pdf-text-ocr.png',
  '/multilingual-ocr': '/og-image/multi-language-ocr.png',
  '/password-generator': '/og-image/password-generator.png',
  '/qr-code-generator': '/og-image/qr-code-generator.png',
  '/color-converter': '/og-image/color-converter.png',
  '/word-counter': '/og-image/word-counter.png',
  '/lorem-ipsum': '/og-image/lorem-ipsum.png',
  '/slug-generator': '/og-image/slug-generator.png',
  '/meta-tag-generator': '/og-image/meta-tag-generator.png',
  '/robots-txt-generator': '/og-image/robots-txt-generator.png',
  '/sitemap-generator': '/og-image/sitemap-generator.png',
  '/schema-markup-generator': '/og-image/schema-markup-generator.png',
  '/chmod-calculator': '/og-image/chmod-calculator.png',
  '/cron-generator': '/og-image/cron-generator.png',
  '/timestamp-converter': '/og-image/timestamp-converter.png',
  '/unit-converter': '/og-image/unit-converter.png',
  '/aspect-ratio-calculator': '/og-image/aspect-ratio-calculator.png',
  '/css-gradient-generator': '/og-image/css-gradient-generator.png',
  '/css-box-shadow': '/og-image/css-box-shadow.png',
  '/markdown-table-generator': '/og-image/markdown-table-generator.png',
  '/json-to-typescript': '/og-image/json-to-typescript.png',
  '/json-to-csv': '/og-image/json-to-csv.png',
  '/binary-text-converter': '/og-image/binary-text-converter.png',
  '/morse-code-translator': '/og-image/morse-code-translator.png',
  '/pomodoro-timer': '/og-image/pomodoro-timer.png',
  '/loan-emi-calculator': '/og-image/loan-emi-calculator.png',
  '/percentage-calculator': '/og-image/percentage-calculator.png',
  '/dns-lookup': '/og-image/dns-lookup.png',
  '/http-header-checker': '/og-image/http-header-checker.png',
  '/hmac-generator': '/og-image/hmac-generator.png',
  '/my-ip-address': '/og-image/my-ip-address.png',
  '/user-agent-parser': '/og-image/user-agent-parser.png',
  '/age-calculator': '/og-image/age-calculator.png',
  '/bmi-calculator': '/og-image/bmi-calculator.png',
  '/compound-interest-calculator': '/og-image/compound-interest-calculator.png',
  '/tip-calculator': '/og-image/tip-calculator.png',
  '/discount-calculator': '/og-image/discount-calculator.png',
  '/gpa-calculator': '/og-image/gpa-calculator.png',
  '/electricity-cost-calculator': '/og-image/electricity-cost-calculator.png',
  '/fuel-cost-calculator': '/og-image/fuel-cost-calculator.png',
  '/roman-numeral-converter': '/og-image/roman-numeral-converter.png',
  '/number-base-converter': '/og-image/number-base-converter.png',
  '/temperature-converter': '/og-image/temperature-converter.png',
  '/speed-converter': '/og-image/speed-converter.png',
  '/area-converter': '/og-image/area-converter.png',
  '/time-zone-converter': '/og-image/time-zone-converter.png',
  '/countdown-timer': '/og-image/countdown-timer.png',
  '/stopwatch': '/og-image/stopwatch.png',
  '/random-number-generator': '/og-image/random-number-generator.png',
  '/coin-flip': '/og-image/coin-flip.png',
  '/wheel-spinner': '/og-image/wheel-spinner.png',
  '/utm-builder': '/og-image/utm-builder.png',
  '/whatsapp-link-generator': '/og-image/whatsapp-link-generator.png',
  '/mailto-link-generator': '/og-image/mailto-link-generator.png',
  '/html-entity-encoder': '/og-image/html-entity-encoder.png',
  '/unicode-converter': '/og-image/unicode-converter.png',
  '/ascii-art-banner': '/og-image/ascii-art-banner.png',
  '/reverse-text': '/og-image/reverse-text.png',
  '/remove-duplicate-lines': '/og-image/remove-duplicate-lines.png',
  '/sort-lines': '/og-image/sort-lines.png',
  '/find-and-replace': '/og-image/find-and-replace.png',
  '/line-counter': '/og-image/line-counter.png',
  '/json-escape': '/og-image/json-escape.png',
  '/jwt-generator': '/og-image/jwt-generator.png',
  '/css-border-radius': '/og-image/css-border-radius.png',
  '/css-flexbox-playground': '/og-image/css-flexbox-playground.png',
  '/css-grid-generator': '/og-image/css-grid-generator.png',
  '/favicon-preview': '/og-image/favicon-preview.png',
  '/serp-preview': '/og-image/serp-preview.png',
  '/keyword-density-checker': '/og-image/keyword-density-checker.png',
  '/readability-checker': '/og-image/readability-checker.png',
  '/robots-meta-generator': '/og-image/robots-meta-generator.png',
};

export default function SEO({
  title: passedTitle,
  description: passedDescription,
  canonical,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  noIndex = false,
  keywords: passedKeywords,
  structuredData,
  faqItems: passedFaqItems,
  breadcrumbs,
  softwareCategory = 'BrowserApplication',
  ratingValue = '4.9',
  ratingCount = '1250',
  isHomePage = false,
  toolId,
}: SEOProps) {
  const activeCanonical = canonicalUrl || canonical;
  let routeKey = toolId || '';

  if (!routeKey && activeCanonical) {
    const cleanPath = activeCanonical.startsWith('http')
      ? new URL(activeCanonical).pathname
      : activeCanonical;
    routeKey = cleanPath.replace(/^\//, '');
  }

  const registeredMeta = routeKey ? MASTER_SEO_DATA[routeKey] : null;

  const title = passedTitle || registeredMeta?.title;
  const description = passedDescription || registeredMeta?.description || DEFAULT_DESCRIPTION;
  const keywords = passedKeywords || registeredMeta?.keywords || DEFAULT_KEYWORDS;
  const faqItems = passedFaqItems || registeredMeta?.faqs;

  const keywordString = Array.isArray(keywords) ? keywords.join(', ') : (keywords || DEFAULT_KEYWORDS);

  // Format Title: Avoid repeating site name if already present in custom title
  const fullTitle = title
    ? title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`
    : `${SITE_NAME} — Free Online PDF, Image, Developer & AI Tools`;

  // Format Canonical URL (strip trailing slash except for root)
  const rawCanonical = activeCanonical
    ? activeCanonical.startsWith('http')
      ? activeCanonical
      : `${BASE_URL}${activeCanonical.startsWith('/') ? '' : '/'}${activeCanonical}`
    : BASE_URL;
  const cleanCanonical = rawCanonical.length > BASE_URL.length && rawCanonical.endsWith('/')
    ? rawCanonical.slice(0, -1)
    : rawCanonical;

  // Resolve OG Image URL
  let rawOgImage = ogImage;
  if (!ogImage || ogImage === DEFAULT_OG_IMAGE) {
    let routePath = '';
    if (activeCanonical) {
      try {
        routePath = activeCanonical.startsWith('http')
          ? new URL(activeCanonical).pathname
          : activeCanonical;
      } catch (e) {
        routePath = activeCanonical;
      }
    }
    if (routePath && ROUTE_OG_MAP[routePath]) {
      rawOgImage = ROUTE_OG_MAP[routePath];
    } else {
      rawOgImage = '/og-image/index.png';
    }
  }

  const finalOgImage = rawOgImage!.startsWith('http')
    ? rawOgImage!
    : `${BASE_URL}${rawOgImage!.startsWith('/') ? '' : '/'}${rawOgImage!}`;

  // Organization Schema for Homepage
  const organizationSchema = isHomePage
    ? {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': SITE_NAME,
        'url': BASE_URL,
        'logo': `${BASE_URL}/og-image/index.png`,
        'description': DEFAULT_DESCRIPTION,
        'sameAs': ['https://twitter.com/toolbasketai'],
      }
    : null;

  // WebSite Schema for Homepage with SearchAction
  const websiteSchema = isHomePage
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': SITE_NAME,
        'url': BASE_URL,
        'description': DEFAULT_DESCRIPTION,
        'potentialAction': {
          '@type': 'SearchAction',
          'target': `${BASE_URL}/?search={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      }
    : null;

  // SoftwareApplication / WebApplication Schema
  const applicationSchema =
    title && !isHomePage
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          'name': title,
          'description': description,
          'applicationCategory': softwareCategory,
          'operatingSystem': 'All (Windows, Mac, Linux, iOS, Android)',
          'url': cleanCanonical,
          'image': finalOgImage,
          'offers': {
            '@type': 'Offer',
            'price': '0.00',
            'priceCurrency': 'USD',
          },
          'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': ratingValue,
            'ratingCount': ratingCount,
            'bestRating': '5',
            'worstRating': '1',
          },
          'author': {
            '@type': 'Organization',
            'name': SITE_NAME,
            'url': BASE_URL,
          },
        }
      : null;

  // FAQ Schema
  const faqSchema =
    faqItems && faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': faqItems.map((item) => ({
            '@type': 'Question',
            'name': item.question,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': item.answer,
            },
          })),
        }
      : null;

  // Breadcrumb Schema
  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': BASE_URL,
            },
            ...breadcrumbs.map((b, idx) => ({
              '@type': 'ListItem',
              'position': idx + 2,
              'name': b.name,
              'item': b.item.startsWith('http') ? b.item : `${BASE_URL}${b.item.startsWith('/') ? '' : '/'}${b.item}`,
            })),
          ],
        }
      : null;

  // Collect all structured data schemas into an array
  const allSchemas: object[] = [];
  if (organizationSchema) allSchemas.push(organizationSchema);
  if (websiteSchema) allSchemas.push(websiteSchema);
  if (applicationSchema) allSchemas.push(applicationSchema);
  if (faqSchema) allSchemas.push(faqSchema);
  if (breadcrumbSchema) allSchemas.push(breadcrumbSchema);

  if (structuredData) {
    const customList = Array.isArray(structuredData) ? structuredData : [structuredData];
    for (const item of customList) {
      if (item && typeof item === 'object') {
        const itemType = (item as any)['@type'];
        // If an application schema is already generated by SEO component, skip duplicate SoftwareApplication/WebApplication
        if ((itemType === 'WebApplication' || itemType === 'SoftwareApplication') && applicationSchema) {
          continue;
        }
        // If standalone SoftwareApplication or WebApplication is passed, guarantee aggregateRating exists
        if (itemType === 'WebApplication' || itemType === 'SoftwareApplication') {
          if (!(item as any).aggregateRating && !(item as any).review) {
            (item as any).aggregateRating = {
              '@type': 'AggregateRating',
              'ratingValue': ratingValue,
              'ratingCount': ratingCount,
              'bestRating': '5',
              'worstRating': '1',
            };
          }
        }
        allSchemas.push(item);
      }
    }
  }

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordString} />
      <meta name="author" content="ToolBasketAI" />
      <link rel="canonical" href={cleanCanonical} />
      <link rel="alternate" hrefLang="en" href={cleanCanonical} />
      <link rel="alternate" hrefLang="x-default" href={cleanCanonical} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={cleanCanonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={cleanCanonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={finalOgImage} />
      <meta name="twitter:image:alt" content={fullTitle} />
      <meta name="twitter:site" content="@toolbasketai" />
      <meta name="twitter:creator" content="@toolbasketai" />

      {/* Structured Data (JSON-LD) */}
      {allSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}
