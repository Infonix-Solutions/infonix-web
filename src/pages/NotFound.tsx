import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const NotFound: React.FC = () => {
    const { pathname } = useLocation();

    useSEO({
        title: 'Page Not Found',
        description: 'The page you are looking for could not be found. Explore our software, web and business solutions or get in touch with Infonix Solutions.',
        path: pathname,
        noindex: true,
    });

    return (
        <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-2xl mx-auto text-center">
                <p className="text-secondary font-semibold mb-3">404</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                    Sorry, we couldn't find that page
                </h1>
                <p className="text-primary/70 mb-10">
                    The link may be out of date or the page may have moved. These pages might help:
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link to="/" className="px-6 py-3 bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-lg transition-colors">
                        Home
                    </Link>
                    <Link to="/services" className="px-6 py-3 border border-primary/20 hover:border-primary/40 text-primary font-semibold rounded-lg transition-colors">
                        Services
                    </Link>
                    <Link to="/blog" className="px-6 py-3 border border-primary/20 hover:border-primary/40 text-primary font-semibold rounded-lg transition-colors">
                        Blog
                    </Link>
                    <Link to="/contact" className="px-6 py-3 border border-primary/20 hover:border-primary/40 text-primary font-semibold rounded-lg transition-colors">
                        Contact
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NotFound;
