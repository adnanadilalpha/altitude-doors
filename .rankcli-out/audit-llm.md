# RankCLI audit of https://www.altitudedoors.com
Score 86/100 across 10 pages. 1 errors, 15 warnings, 41 notices. Framework: Next.js. CLI 0.0.60.

## Errors (1)
- PAGE_RESOURCES_EXCESSIVE: Excessive number of page resources [5 pages: /products, /about, /slabs +2]
  Fix: Combine CSS/JS files, use image sprites or inline small images, lazy-load non-critical resources, remove unused dependencies.

## Warnings (15)
- TITLE_TOO_LONG: Title tag too long [/]
  Fix: Shorten the title to under 60 characters.
- RENDER_BLOCKING_RESOURCES: Render-blocking resources detected [10 pages: /, /products, /about +7]
  Fix: Inline critical CSS, defer non-critical JS, or use async/defer attributes.
- NO_ENTITY_SCHEMA: Missing entity schema (Organization/Person/Product) [10 pages: /, /products, /about +7]
  Fix: Add Organization, Person, or Product schema with complete properties.
- PAGE_RESOURCES_HIGH: High number of page resources [4 pages: /, /entry-doors, /frame-system +1]
  Fix: Bundle CSS/JS files, lazy-load images below the fold, consider critical CSS inlining.
- OG_IMAGE_MISSING: Missing Open Graph image [9 pages: /products, /about, /contact +6]
  Fix: Add <meta property="og:image" content="https://yoursite.com/image.jpg">
- NO_KEYWORDS_IN_TITLE: Top keywords not in title [3 pages: /about, /contact, /slabs]
  Fix: Include your primary keyword in the title tag.
- FIRST_PARA_NO_KEYWORD: Primary keyword not in first paragraph [3 pages: /about, /contact, /entry-doors]
  Fix: Add the primary keyword naturally within the first 100 words of your content.
- AI_UNCITED_STATISTICS: Statistics without source citations [/about]
  Fix: Link each statistic to its source and name it in the sentence ("according to Ahrefs, 2026"), or drop the number.
- SLOW_TTFB: Slow Time to First Byte (TTFB) [4 pages: /about, /entry-doors, /finishes +1]
  Fix: Optimize server configuration, use caching, consider CDN.
- TITLE_TOO_SHORT: Title tag too short [/contact]
  Fix: Expand the title to 50-60 characters with relevant keywords.
- TITLE_H1_KEYWORD_MISMATCH: Title and H1 target different keywords [2 pages: /contact, /finishes]
  Fix: Align title and H1 to target the same primary keyword or topic.
- H1_MULTIPLE: Multiple H1 headings [/slabs]
  Fix: Use only one H1 per page. Use H2-H6 for subheadings.
- KEYWORD_STUFFING: Potential keyword stuffing detected [2 pages: /slabs, /glass]
  Fix: Write naturally and use keyword variations instead of repetition.
- INTERNAL_CANNIBALIZATION_SIGNAL: Duplicate H1 tags on page [/slabs]
  Fix: Use a single, unique H1 that clearly defines the page topic.
- SLOW_PAGE: Slow page load time [2 pages: /finishes, /hardware]
  Fix: Optimize images, enable caching, minimize CSS/JS.

## Notices (41)
- SITEMAP_LASTMOD_MISSING: Sitemap missing lastmod dates [/sitemap.xml]
- OG_TYPE_MISSING: Missing Open Graph type [10 pages: /, /products, /about +7]
- META_DESC_TRUNCATED_SERP: Meta description will be truncated in SERP [6 pages: /, /products, /about +3]
- SOCIAL_PROFILES_NOT_LINKED: No social profile links found [10 pages: /, /products, /about +7]
- HERO_IMAGE_NOT_PRELOADED: Hero image not preloaded [10 pages: /, /products, /about +7]
- NO_ORGANIZATION_SCHEMA: Missing Organization schema [10 pages: /, /products, /about +7]
- COMMERCIAL_NO_TRUST_BADGES: Commercial content without trust signals [9 pages: /, /products, /about +6]
- NO_MODERN_IMAGE_FORMATS: Not using modern image formats (WebP/AVIF) [10 pages: /, /products, /about +7]
- HERO_IMAGE_LAZY: Above-fold images have lazy loading [10 pages: /, /products, /about +7]
- NO_SOCIAL_PROOF: No testimonials or reviews found [10 pages: /, /products, /about +7]
- AI_NO_REPUTABLE_CITATIONS: No reputable sources cited [10 pages: /, /products, /about +7]
- AI_INDIRECT_ANSWERS: Questions lack direct, quotable answers [8 pages: /, /products, /entry-doors +5]
- AI_NO_AUTHOR_EXPERTISE: No author expertise signals [7 pages: /, /products, /about +4]
- IMAGES_NO_ASPECT_RATIO: Consider using CSS aspect-ratio for images [10 pages: /, /products, /about +7]
- IMG_NO_DIMENSIONS: Image missing dimensions [10 pages: /, /products, /about +7]
- OG_IMAGE_TOO_SMALL: Open Graph image too small [3 pages: /, /about, /slabs]
- OG_IMAGE_WRONG_DIMENSIONS: Open Graph image wrong aspect ratio [3 pages: /, /about, /slabs]
- CSP_MISSING: Missing Content-Security-Policy header [10 pages: /, /products, /about +7]
- X_FRAME_OPTIONS_MISSING: Missing X-Frame-Options header [10 pages: /, /products, /about +7]
- X_CONTENT_TYPE_OPTIONS_MISSING: Missing X-Content-Type-Options header [10 pages: /, /products, /about +7]
- REFERRER_POLICY_MISSING: Missing Referrer-Policy header [10 pages: /, /products, /about +7]
- PERMISSIONS_POLICY_MISSING: Missing Permissions-Policy header [10 pages: /, /products, /about +7]
- LLMS_TXT_MISSING: No llms.txt [/llms.txt]
- NO_LAST_MODIFIED: No Last-Modified header [10 pages: /, /products, /about +7]
- DMARC_MISSING: Missing DMARC record [10 pages: /, /products, /about +7]
- PLAINTEXT_EMAIL: Email addresses in plain text [10 pages: /, /products, /about +7]
- INDEXNOW_NOT_IMPLEMENTED: IndexNow not implemented [10 pages: /, /products, /about +7]
- TWITTER_IMAGE_MISSING: Missing Twitter Card image [7 pages: /products, /contact, /entry-doors +4]
- COMMERCIAL_NO_FORM: Commercial page without lead capture form [/products]
- NO_BREADCRUMBS: No breadcrumb navigation detected [9 pages: /products, /about, /contact +6]
- NO_INTERACTIVE_TOOLS: Service page lacks interactive tools [/products]
- AI_NO_NUMBERED_STEPS: Procedural content without numbered steps [7 pages: /products, /entry-doors, /frame-system +4]
- META_DESC_TOO_LONG: Meta description too long [/about]
- NO_KEYWORDS_IN_H1: Top keywords not in H1 [5 pages: /about, /contact, /frame-system +2]
- TOFU_AI_OVERVIEW_RISK: Content at risk of AI overview displacement [/about]
- LOW_ENTITY_CONSISTENCY: Entity name not consistently used [/about]
- AI_NO_COMPARISON_TABLE: Comparison content without a table [/about]
- META_DESC_TOO_SHORT: Meta description too short [3 pages: /contact, /frame-system, /slabs]
- OG_URL_MISSING: Missing Open Graph URL [/slabs]
- LONG_CONTENT_NO_TOC: Long content lacks table of contents [/slabs]
- CACHING_NO_VALIDATORS: Missing cache validators (ETag/Last-Modified) [/slabs]

## Category scores
crawlability 90, indexability 100, onPage 78, content 91, links 100, performance 60, security 65, aiReadiness 96, social 96, localSeo 100, accessibility 100

Note: AI Readiness measures hygiene on the levers the citation evidence supports: crawler access by bot class, indexability, freshness and answer-first structure. It does not predict citations; no published study shows that any score does.

Full detail for any finding: rankcli audit --url https://www.altitudedoors.com -o json (the issues array carries description, impact, howToFix and details per code).

