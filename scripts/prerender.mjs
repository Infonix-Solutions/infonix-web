// Postbuild prerender: generate a static HTML file per route with the page's
// real content inside #root, plus a unique <title>, description, canonical and
// social tags, so search engines see the finished page before JavaScript runs.
//
// Runs after `vite build` (the browser bundle, in dist/) and
// `vite build --ssr src/entry-server.tsx` (the renderer, in dist-server/).
// Uses dist/index.html as the template and writes dist/index.html (home),
// dist/<route>/index.html for every other route and dist/404.html.
//
// Also writes dist/sitemap.xml from the same route list, so every page that
// gets prerendered is automatically listed in the sitemap.
//
// When you add a page: add its <Route> in src/App.tsx AND an entry in `routes`
// below, or it will be served as a 404.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SERVER_DIST = join(ROOT, 'dist-server');
const SITE = 'https://infonixsolutions.co.uk';
const SUFFIX = ' | Infonix Solutions';
const DEFAULT_IMAGE = `${SITE}/sketch-hero.png`;
const BUILD_DATE = new Date().toISOString().slice(0, 10);

// Single source of truth for per-route static meta (mirrors each page's useSEO).
// Blog posts carry `article` (published date + headline/description used in
// the BlogPosting structured data — keep in sync with blogPostingJsonLd calls).
const routes = {
    'web-design-chester': {
        title: 'Web Design in Chester from £399',
        description:
            'Website design in Chester from £399: fast, mobile-friendly websites for Chester and Cheshire businesses, from a team at Chester Business Park. Free quote.',
        priority: 0.9,
    },
    services: {
        title: 'Software, Web & Automation Services',
        description:
            'Software development, web design, AI chatbots and business automation for UK businesses. Fixed prices and a UK-based team since 2018. Free quote.',
        priority: 0.9,
    },
    'uk-software-development-company': {
        title: 'UK Software Development Company',
        description:
            'UK software development company building custom software, web apps, AI and automation. UK-based team, fixed pricing, since 2018. Get a free quote.',
        priority: 0.9,
    },
    'software-solutions-liverpool': {
        title: 'Software Solutions Liverpool',
        description:
            'Software, web and business solutions in Liverpool: custom software, websites, AI chatbots and automation for Merseyside businesses. Free quote.',
        priority: 0.9,
    },
    projects: {
        title: 'Software & Web Projects Portfolio',
        description:
            'Software and web projects by Infonix Solutions, including Swiftly, GiftGrow, HighStreetDeals and Autism Connect Hub. Custom builds for UK businesses.',
        priority: 0.9,
    },
    about: {
        title: 'About Us — UK Software Agency, Chester',
        description:
            'UK software agency founded in Chester in 2018, serving Liverpool and the North West. A team of 20 building software, websites and automation.',
        priority: 0.8,
    },
    industries: {
        title: 'Industries We Serve — Software & Web',
        description:
            'Websites, AI chatbots and automation for trades, hospitality, health, retail and events businesses across Liverpool, the North West and the UK.',
        priority: 0.8,
    },
    contact: {
        title: 'Contact Us — Free Software Quote',
        description:
            'Get a free quote for software, web or automation work. Call 01244 840089 or email hello@infonixsolutions.co.uk. Serving Liverpool and the UK.',
        priority: 0.7,
    },
    blog: {
        title: 'Blog — Software & Digital Growth Tips',
        description:
            'Practical advice for UK businesses on software, websites, AI chatbots, local SEO and digital growth from the Infonix Solutions team.',
        priority: 0.7,
        changefreq: 'weekly',
    },
    'blog/uk-software-companies-guide': {
        title: 'UK Software Companies: 2026 Guide',
        description:
            'How to choose a UK software company: what to look for, typical costs, questions to ask and red flags to avoid. A practical guide for business owners.',
        priority: 0.7,
        article: {
            published: '2026-06-23',
            headline: 'The Complete Guide to UK Software Companies in 2026',
            description:
                'Discover how to choose the right UK software company for your business. Compare options, understand costs, and see why local development teams deliver better results.',
        },
    },
    'blog/failing-business-solutions': {
        title: 'Failing Business Solutions That Work',
        description:
            'Is your business struggling? See how custom software, automation and a better website help failing businesses cut costs and win customers again.',
        priority: 0.7,
        article: {
            published: '2026-06-23',
            headline: 'Failing Business Solutions: How Software & Automation Can Save Your Company',
            description:
                'Is your business struggling? Discover how custom software, automation, and digital tools help failing businesses turn things around.',
        },
    },
    'blog/infonix-solutions-uk': {
        title: 'Infonix Solutions UK: Software & Web',
        description:
            'Infonix Solutions is a UK software company in Chester building custom software, websites, AI chatbots and automation for businesses since 2018.',
        priority: 0.7,
        article: {
            published: '2026-06-23',
            headline: 'Infonix Solutions UK — Software, Web & Business Solutions',
            description:
                'Infonix Solutions is a UK software company based in Chester delivering custom software, websites, AI and automation.',
        },
    },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const replaceTag = (html, regex, replacement, label, route) => {
    if (!regex.test(html)) {
        console.warn(`  ⚠ ${route}: could not find ${label} to replace`);
        return html;
    }
    return html.replace(regex, replacement);
};

// Mirrors blogPostingJsonLd() in src/hooks/useSEO.ts. The script id matches the
// one useSEO uses, so the client replaces it instead of duplicating it.
const articleJsonLd = (path, meta) => {
    const url = `${SITE}/${path}`;
    const data = [
        {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            headline: meta.article.headline,
            description: meta.article.description,
            image: DEFAULT_IMAGE,
            url,
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            datePublished: meta.article.published,
            dateModified: meta.article.modified ?? meta.article.published,
            inLanguage: 'en-GB',
            author: { '@type': 'Organization', name: 'Infonix Solutions', url: SITE },
            publisher: { '@id': `${SITE}/#organization` },
            isPartOf: { '@id': `${SITE}/#website` },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
                { '@type': 'ListItem', position: 3, name: meta.article.headline, item: url },
            ],
        },
    ];
    // Escape "<" so the JSON can never close the <script> element early.
    return `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
};

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const ROOT_DIV = '<div id="root"></div>';
if (!template.includes(ROOT_DIV)) {
    throw new Error(`dist/index.html has no empty ${ROOT_DIV} to fill`);
}

const { render } = await import(pathToFileURL(join(SERVER_DIST, 'entry-server.js')).href);

// Render one URL of the app and put the HTML inside #root. A function replacer
// keeps any "$" in the page text from being read as a replacement pattern.
const withBody = async (html, url, route) => {
    const body = await render(url);
    if (!body.includes('<main')) {
        throw new Error(`${route}: rendered HTML has no <main> element`);
    }
    return html.replace(ROOT_DIV, () => `<div id="root">${body}</div>`);
};

// Home: the template already carries the homepage meta.
writeFileSync(join(DIST, 'index.html'), await withBody(template, '/', '/'));
console.log('  ✓ /');

// 404 page: served by .htaccess (ErrorDocument) for any unknown address.
// The URL matches no route, so the app renders its NotFound page.
{
    let html = template;
    const t = esc(`Page Not Found${SUFFIX}`);
    html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`, 'title', '404');
    html = replaceTag(html, /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>\s*/, '', 'canonical', '404');
    html = replaceTag(html, /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/, '<meta name="robots" content="noindex, follow" />', 'robots', '404');
    writeFileSync(join(DIST, '404.html'), await withBody(html, '/__not-found__', '404'));
    console.log('  ✓ 404.html');
}

let count = 0;
for (const [path, meta] of Object.entries(routes)) {
    const fullTitle = esc(`${meta.title}${SUFFIX}`);
    const desc = esc(meta.description);
    const url = `${SITE}/${path}`;

    let html = await withBody(template, `/${path}`, path);
    html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${fullTitle}</title>`, 'title', path);
    html = replaceTag(html, /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/, `<meta name="description" content="${desc}" />`, 'description', path);
    html = replaceTag(html, /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical', path);
    html = replaceTag(html, /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/, `<meta property="og:title" content="${fullTitle}" />`, 'og:title', path);
    html = replaceTag(html, /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/, `<meta property="og:description" content="${desc}" />`, 'og:description', path);
    html = replaceTag(html, /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/, `<meta property="og:url" content="${url}" />`, 'og:url', path);
    html = replaceTag(html, /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:title" content="${fullTitle}" />`, 'twitter:title', path);
    html = replaceTag(html, /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:description" content="${desc}" />`, 'twitter:description', path);

    if (meta.article) {
        const modified = meta.article.modified ?? meta.article.published;
        html = replaceTag(html, /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/?>/, `<meta property="og:type" content="article" />`, 'og:type', path);
        html = html.replace(
            '</head>',
            `    <meta property="article:published_time" content="${meta.article.published}" />\n` +
                `    <meta property="article:modified_time" content="${modified}" />\n` +
                `    <meta property="article:author" content="Infonix Solutions" />\n` +
                `    ${articleJsonLd(path, meta)}\n` +
                `  </head>`,
        );
    }

    const outDir = join(DIST, path);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html);
    count++;
    console.log(`  ✓ /${path}`);
}

console.log(`Prerendered home, 404 and ${count} route(s) with page content and unique static meta.`);

// The renderer is only needed at build time; keep it out of the deploy.
rmSync(SERVER_DIST, { recursive: true, force: true });

// sitemap.xml — home + every prerendered route.
const urlEntry = (loc, lastmod, changefreq, priority) =>
    `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`;

const entries = [
    urlEntry(`${SITE}/`, BUILD_DATE, 'monthly', 1.0),
    ...Object.entries(routes).map(([path, meta]) =>
        urlEntry(
            `${SITE}/${path}`,
            meta.article ? (meta.article.modified ?? meta.article.published) : BUILD_DATE,
            meta.changefreq ?? 'monthly',
            meta.priority ?? 0.5,
        ),
    ),
];

writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
);
console.log(`Wrote sitemap.xml with ${entries.length} URL(s).`);
