import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BEATS } from '../constants';
import { usePlayer } from '../contexts/PlayerContext';
import { EnhancedHero } from '../components/EnhancedHero';
import { BentoGrid } from '../components/BentoGrid';
import { LogoCloud } from '../components/LogoCloud';
import { PricingSection } from '../components/PricingSection';

const HomePage: React.FC = () => {
    const { setPlaylist } = usePlayer();

    useEffect(() => {
        setPlaylist(BEATS);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div>
            {/* Enhanced Hero with Animations */}
            <EnhancedHero />

            {/* Bento Grid */}
            <BentoGrid />

            {/* Pricing Section */}
            <PricingSection />

            {/* Logo Cloud */}
            <LogoCloud />

            {/* Simple CTA */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                    Start Creating Today
                </h2>
                <p className="text-zinc-500 text-sm mb-6 max-w-2xl mx-auto">
                    Browse our complete catalog and find your perfect sound.
                </p>
                <Link
                    to="/beats"
                    className="inline-block bg-white text-black font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors"
                >
                    Explore All Beats
                </Link>
            </section>
        </div>
    );
};

export default HomePage;