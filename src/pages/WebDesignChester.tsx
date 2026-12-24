import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { RelatedArticles } from '../components/common/RelatedArticles';

// Prices mirror the packages on the Services page (src/pages/Services.tsx): keep them in step.
const packages = [
    {
        name: 'Starter website',
        price: 'From £399',
        includes: '5-page website, mobile-friendly, contact form, SSL and basic SEO.',
        bestFor: 'Chester businesses with no website, or one that is out of date.',
    },
    {
        name: 'Growth website',
        price: 'From £799',
        includes: 'Everything in Starter, plus an AI chatbot, a booking system, SEO setup and 3 automation workflows.',
        bestFor: 'Businesses that take bookings or get the same questions every day.',
    },
    {
        name: 'Custom build',
        price: 'From £1,500',
        includes: 'A custom website with AI chatbot, automation, ongoing support and monthly reporting. Quoted to your brief.',
        bestFor: 'Businesses that need more than a brochure site.',
    },
];

const included = [
    'Designed for phones first, then tablets and desktops',
    'Fast loading and set up so Google can read every page',
    'A clear call to action on every page, so visitors get in touch',
    'HTTPS and SSL as standard',
    'Easy for you to update yourself, or we can manage it for you',
];

const steps = [
    { title: 'Free call', desc: 'We talk through your business, what the website needs to do and who it is for.' },
    { title: 'Fixed-price quote', desc: 'You get a written quote with the price and the timeline agreed before any work starts.' },
    { title: 'Design and build', desc: 'We design the pages, write or polish the content with you, and share progress as we go.' },
    { title: 'Review and launch', desc: 'You check everything and ask for changes. We launch it and connect it to Google.' },
    { title: 'After launch', desc: 'Update it yourself, or have us look after it. SEO support is available from £149 a month.' },
];

const areas = [
    'Chester city centre', 'Hoole', 'Upton', 'Blacon', 'Saltney', 'Ellesmere Port',
    'Deeside', 'Northwich', 'Wrexham', 'Wider Cheshire',
];

const faqs = [
    {
        q: 'How much does a web designer cost in the UK?',
        a: 'It depends on the size of the site and how much is custom. A small business website can cost from a few hundred pounds, while a bespoke build with custom features can run into thousands. At Infonix, a 5-page website starts from £399, a website with an AI chatbot and booking system from £799, and custom builds from £1,500, with the price fixed in your quote before work starts.',
    },
    {
        q: 'Are you based in Chester?',
        a: 'Yes. Our office is at Regus House, Herons Way, Chester Business Park, Chester CH4 9QR. Call 01244 840089 to arrange a meeting.',
    },
    {
        q: 'Can I update the website myself?',
        a: 'Yes. We build sites that are easy for you to update, or we can manage updates for you if you would rather not.',
    },
    {
        q: 'Will my website help me get found on Google?',
        a: 'Every website includes basic SEO, so Google can read and list your pages. For ongoing local SEO, including Google Business Profile setup and location pages, our SEO service starts from £149 a month.',
    },
];

const WebDesignChester: React.FC = () => {
    useSEO({
        title: 'Web Design in Chester from £399',
        description:
            'Website design in Chester from £399: fast, mobile-friendly websites for Chester and Cheshire businesses, from a team at Chester Business Park. Free quote.',
        path: '/web-design-chester',
        keywords: [
            'web design Chester',
            'website design Chester',
            'web designers Chester',
            'web design agency Chester',
            'website designer Cheshire',
        ],
        jsonLd: [
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://infonixsolutions.co.uk/' },
                    { '@type': 'ListItem', position: 2, name: 'Web Design Chester', item: 'https://infonixsolutions.co.uk/web-design-chester' },
                ],
            },
            {
                '@context': 'https://schema.org',
                '@type': 'Service',
                name: 'Web Design in Chester',
                serviceType: 'Website design and development',
                provider: { '@id': 'https://infonixsolutions.co.uk/#organization' },
                areaServed: [
                    { '@type': 'City', name: 'Chester' },
                    { '@type': 'AdministrativeArea', name: 'Cheshire' },
                ],
                offers: {
                    '@type': 'Offer',
                    price: '399',
                    priceCurrency: 'GBP',
                    description: '5-page small business website',
                },
            },
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
        ],
    });

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="bg-primary text-surface py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="flex items-center gap-2 text-secondary font-bold tracking-widest uppercase mb-4 text-sm">
                            <MapPin className="w-4 h-4" /> Web design in Chester
                        </p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                            Websites for Chester businesses, at a fixed price
                        </h1>
                        <p className="text-base sm:text-lg text-surface/80 max-w-3xl leading-relaxed">
                            Infonix Solutions designs and builds websites for businesses in Chester and across Cheshire,
                            from our office at Chester Business Park. A 5-page website starts from £399, with the price
                            agreed before we start. We have been building websites and software since 2018.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-secondary text-background font-bold py-4 px-8 rounded-full hover:bg-white transition-colors"
                            >
                                Get a Free Quote <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="tel:+441244840089"
                                className="inline-flex items-center justify-center gap-2 border-2 border-secondary text-secondary font-bold py-4 px-8 rounded-full hover:bg-secondary hover:text-background transition-colors"
                            >
                                Call 01244 840089
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Prices */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
                        Web design prices
                    </h2>
                    <p className="text-primary/70 max-w-3xl mb-12">
                        Fixed prices, agreed in writing before work starts. No hidden costs.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {packages.map((p) => (
                            <div key={p.name} className="bg-surface rounded-2xl p-6 sm:p-8 border border-accent flex flex-col">
                                <h3 className="text-xl font-bold text-primary mb-2">{p.name}</h3>
                                <p className="text-3xl font-black text-secondary mb-4">{p.price}</p>
                                <p className="text-primary/80 leading-relaxed mb-4">{p.includes}</p>
                                <p className="text-sm text-primary/60 mt-auto">Best for: {p.bestFor}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-primary/70 mt-8">
                        See every service and package on our <Link to="/services" className="text-secondary font-semibold underline">services page</Link>.
                    </p>
                </div>
            </section>

            {/* What's included + process */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface/40">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-6">
                            What every website includes
                        </h2>
                        <ul className="space-y-4">
                            {included.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                                    <span className="text-primary/80 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-6">
                            From first call to launch
                        </h2>
                        <ol className="space-y-5">
                            {steps.map((s, i) => (
                                <li key={s.title} className="flex items-start gap-4">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-background font-bold flex items-center justify-center">
                                        {i + 1}
                                    </span>
                                    <div>
                                        <h3 className="font-bold text-primary">{s.title}</h3>
                                        <p className="text-primary/70">{s.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* Our work */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4">
                        See what we build
                    </h2>
                    <p className="text-primary/70 mb-8">
                        From on-demand delivery to family finance platforms, see the products our team has
                        engineered, including Swiftly, GiftGrow, HighStreetDeals and Autism Connect Hub.
                    </p>
                    <Link
                        to="/projects"
                        className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary font-bold py-3 px-8 rounded-full hover:bg-primary hover:text-white transition-colors"
                    >
                        View our projects <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface/40">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-8">
                        Questions about web design in Chester
                    </h2>
                    <div className="space-y-6">
                        {faqs.map((f) => (
                            <div key={f.q} className="bg-background rounded-2xl p-6 border border-accent">
                                <h3 className="text-lg font-bold text-primary mb-2">{f.q}</h3>
                                <p className="text-primary/70 leading-relaxed">{f.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Areas + contact */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-6">
                            Areas we cover around Chester
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {areas.map((a) => (
                                <span key={a} className="bg-surface border border-accent rounded-full px-4 py-2 text-sm font-medium text-primary/80">
                                    {a}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-6">
                            Visit or call us
                        </h2>
                        <address className="not-italic text-primary/80 leading-relaxed mb-4">
                            Infonix Solutions<br />
                            Regus House, Herons Way<br />
                            Chester Business Park<br />
                            Chester CH4 9QR
                        </address>
                        <a href="tel:+441244840089" className="inline-flex items-center gap-2 text-secondary font-bold">
                            <Phone className="w-5 h-5" /> 01244 840089
                        </a>
                    </div>
                </div>
            </section>

            <RelatedArticles />

            {/* CTA */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-primary text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                        Need a website for your Chester business?
                    </h2>
                    <p className="text-surface/80 mb-8">
                        Tell us what you need and we&apos;ll send a free, no-obligation quote, usually within one working day.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 bg-secondary text-background font-bold py-4 px-8 rounded-full hover:bg-white transition-colors"
                    >
                        Get Your Free Quote <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default WebDesignChester;
