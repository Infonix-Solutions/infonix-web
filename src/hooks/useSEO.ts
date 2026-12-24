import { useEffect } from 'react';

export const SITE_NAME = 'Infonix Solutions';
export const SITE_URL = 'https://infonixsolutions.co.uk';
const DEFAULT_IMAGE = `${SITE_URL}/sketch-hero.png`;
const JSONLD_ID = 'page-jsonld';
const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1';
const ROBOTS_NOINDEX = 'noindex, follow';

interface SEOOptions {
    title: string;
    description: string;
    path?: string;
    image?: string;
    keywords?: string[];
    /** Page-specific JSON-LD structured data (Service, FAQPage, BreadcrumbList, etc.). */
    jsonLd?: Record<string, unknown> | Record<string, unknown>[];
    /** Publication date (ISO) — marks the page as an article. */
    articleDate?: string;
    /** Last-modified date (ISO) for articles; defaults to articleDate. */
    articleModified?: string;
    /** Article author */
    articleAuthor?: string;
    /** Keep the page out of search results (e.g. 404 page). */
    noindex?: boolean;
}

const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
    let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
    if (!el) {
        if (selector.startsWith('link')) {
            el = document.createElement('link');
            const relMatch = selector.match(/rel="([^"]+)"/);
            if (relMatch) (el as HTMLLinkElement).rel = relMatch[1];
        } else {
            el = document.createElement('meta');
            const nameMatch = selector.match(/name="([^"]+)"/);
            const propMatch = selector.match(/property="([^"]+)"/);
            if (nameMatch) (el as HTMLMetaElement).name = nameMatch[1];
            if (propMatch) (el as HTMLMetaElement).setAttribute('property', propMatch[1]);
        }
        document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
};

const removeMeta = (selector: string) => document.head.querySelector(selector)?.remove();

interface BlogPostingOptions {
    headline: string;
    description: string;
    path: string;
    datePublished: string;
    dateModified?: string;
    image?: string;
}

/** BlogPosting + BreadcrumbList structured data for a blog article. */
export const blogPostingJsonLd = ({ headline, description, path, datePublished, dateModified, image = DEFAULT_IMAGE }: BlogPostingOptions) => {
    const url = `${SITE_URL}${path}`;
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            headline,
            description,
            image,
            url,
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            datePublished,
            dateModified: dateModified ?? datePublished,
            inLanguage: 'en-GB',
            author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
            publisher: { '@id': `${SITE_URL}/#organization` },
            isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
                { '@type': 'ListItem', position: 3, name: headline, item: url },
            ],
        },
    ];
};

export const useSEO = ({
    title,
    description,
    path = '/',
    image = DEFAULT_IMAGE,
    keywords,
    jsonLd,
    articleDate,
    articleModified,
    articleAuthor,
    noindex = false,
}: SEOOptions) => {
    useEffect(() => {
        const fullTitle = `${title} | ${SITE_NAME}`;
        const url = `${SITE_URL}${path}`;
        const isArticle = Boolean(articleDate);

        document.title = fullTitle;

        setMeta('meta[name="description"]', 'content', description);
        if (keywords?.length) {
            setMeta('meta[name="keywords"]', 'content', keywords.join(', '));
        }

        const robots = noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX;
        setMeta('meta[name="robots"]', 'content', robots);
        setMeta('meta[name="googlebot"]', 'content', robots);

        // Article metadata — removed on non-article pages so it doesn't leak across SPA navigations.
        if (isArticle) {
            setMeta('meta[property="article:published_time"]', 'content', articleDate!);
            setMeta('meta[property="article:modified_time"]', 'content', articleModified ?? articleDate!);
            setMeta('meta[property="article:author"]', 'content', articleAuthor ?? SITE_NAME);
        } else {
            removeMeta('meta[property="article:published_time"]');
            removeMeta('meta[property="article:modified_time"]');
            removeMeta('meta[property="article:author"]');
        }

        if (noindex) {
            removeMeta('link[rel="canonical"]');
        } else {
            setMeta('link[rel="canonical"]', 'href', url);
        }

        setMeta('meta[property="og:title"]', 'content', fullTitle);
        setMeta('meta[property="og:description"]', 'content', description);
        setMeta('meta[property="og:url"]', 'content', url);
        setMeta('meta[property="og:image"]', 'content', image);
        setMeta('meta[property="og:type"]', 'content', isArticle ? 'article' : 'website');
        setMeta('meta[property="og:site_name"]', 'content', SITE_NAME);
        setMeta('meta[property="og:locale"]', 'content', 'en_GB');

        setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
        setMeta('meta[name="twitter:title"]', 'content', fullTitle);
        setMeta('meta[name="twitter:description"]', 'content', description);
        setMeta('meta[name="twitter:image"]', 'content', image);

        // Page-specific JSON-LD structured data (replaces any prerendered copy on each navigation).
        document.getElementById(JSONLD_ID)?.remove();
        if (jsonLd) {
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.id = JSONLD_ID;
            script.textContent = JSON.stringify(jsonLd);
            document.head.appendChild(script);
        }

        return () => {
            document.getElementById(JSONLD_ID)?.remove();
        };
    }, [title, description, path, image, keywords, jsonLd, articleDate, articleModified, articleAuthor, noindex]);
};
