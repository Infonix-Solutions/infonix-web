import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const BLOG_ARTICLES = [
    {
        path: '/blog/uk-software-companies-guide',
        title: 'The Complete Guide to UK Software Companies in 2026',
        summary: 'What to look for, typical costs, questions to ask and red flags to avoid when hiring a UK software company.',
    },
    {
        path: '/blog/failing-business-solutions',
        title: 'Failing Business Solutions: How Software & Automation Can Save Your Company',
        summary: 'How custom software, automation and a better website help struggling businesses cut costs and win customers.',
    },
    {
        path: '/blog/infonix-solutions-uk',
        title: 'Infonix Solutions UK — Software, Web & Business Solutions',
        summary: 'Who we are, how we work and the software, websites and automation we build for UK businesses.',
    },
] as const;

interface RelatedArticlesProps {
    /** Path of the current page, left out of the list. */
    exclude?: string;
    heading?: string;
}

/** Internal links from service pages and articles to the blog, so search engines and readers find the articles. */
export const RelatedArticles: React.FC<RelatedArticlesProps> = ({ exclude, heading = 'Further reading' }) => {
    const articles = BLOG_ARTICLES.filter((a) => a.path !== exclude);

    return (
        <section className="bg-background py-12 sm:py-16 px-4 sm:px-6 lg:px-8" aria-labelledby="related-articles-heading">
            <div className="max-w-6xl mx-auto">
                <h2 id="related-articles-heading" className="text-2xl sm:text-3xl font-serif font-bold text-primary mb-8">
                    {heading}
                </h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {articles.map((a) => (
                        <Link
                            key={a.path}
                            to={a.path}
                            className="group block rounded-2xl border border-primary/10 bg-white p-6 hover:border-secondary/40 transition-colors"
                        >
                            <h3 className="text-lg font-semibold text-primary mb-3 group-hover:text-secondary transition-colors">{a.title}</h3>
                            <p className="text-primary/70 text-sm mb-4">{a.summary}</p>
                            <span className="inline-flex items-center gap-2 text-secondary font-semibold text-sm">
                                Read the article <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};
