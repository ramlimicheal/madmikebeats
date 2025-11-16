import React, { useState } from 'react';
import { LICENSES } from '../constants';

export const PricingSection: React.FC = () => {
    const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

    const toggleFlip = (title: string) => {
        setFlippedCards(prev => {
            const newSet = new Set(prev);
            if (newSet.has(title)) {
                newSet.delete(title);
            } else {
                newSet.add(title);
            }
            return newSet;
        });
    };

    return (
        <section className="bg-zinc-950 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-3 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                        Choose Your License
                    </h2>
                    <p className="text-zinc-500 text-sm max-w-2xl mx-auto">
                        Simple, transparent pricing. Choose the license that fits your needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {LICENSES.map((license) => {
                        const isFlipped = flippedCards.has(license.title);

                        return (
                            <div
                                key={license.title}
                                className="relative h-[550px]"
                                style={{ perspective: '1000px' }}
                            >
                                <div
                                    className={`relative w-full h-full transition-transform duration-700 ${
                                        isFlipped ? '[transform:rotateY(180deg)]' : ''
                                    }`}
                                    style={{
                                        transformStyle: 'preserve-3d'
                                    }}
                                >
                                    {/* Front of card */}
                                    <div
                                        className={`absolute w-full h-full rounded-lg p-6 flex flex-col ${
                                            license.isDark
                                                ? 'bg-black text-white'
                                                : 'bg-zinc-100 text-black'
                                        }`}
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            WebkitBackfaceVisibility: 'hidden'
                                        }}
                                    >
                                        {/* Popular Badge */}
                                        {license.isPopular && (
                                            <div className="absolute top-3 right-3">
                                                <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded">
                                                    POPULAR
                                                </span>
                                            </div>
                                        )}

                                        {/* Title */}
                                        <h3 className={`text-lg font-semibold mb-6 ${license.isDark ? 'text-white' : 'text-black'}`}>
                                            {license.title}
                                        </h3>

                                        {/* Price */}
                                        <div className="mb-1">
                                            <span className={`text-4xl font-bold ${license.isDark ? 'text-white' : 'text-black'}`}>
                                                {license.price}
                                            </span>
                                        </div>
                                        <p className={`text-xs mb-6 ${license.isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                            {license.priceSubtitle}
                                        </p>

                                        {/* Features List */}
                                        <ul className="space-y-2 mb-6 flex-grow">
                                            {license.features.map((feature, index) => (
                                                <li key={index} className="flex items-start gap-2 text-xs">
                                                    <span className={`mt-0.5 flex-shrink-0 text-[10px] ${
                                                        license.isDark ? 'text-white' : 'text-black'
                                                    }`}>
                                                        {feature.included ? '+' : '−'}
                                                    </span>
                                                    <span className={`${
                                                        feature.included
                                                            ? license.isDark ? 'text-white' : 'text-black'
                                                            : license.isDark ? 'text-gray-600 line-through' : 'text-gray-400 line-through'
                                                    }`}>
                                                        {feature.text}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Why Pick Button */}
                                        <button
                                            onClick={() => toggleFlip(license.title)}
                                            className={`w-full py-2 rounded-full border mb-3 flex items-center justify-center gap-1.5 transition-all ${
                                                license.isDark
                                                    ? 'border-white/20 text-white hover:bg-white/10'
                                                    : 'border-black/20 text-black hover:bg-black/5'
                                            }`}
                                        >
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 16v-4m0-4h.01"/>
                                            </svg>
                                            <span className="text-xs font-medium">Why pick this license?</span>
                                        </button>

                                        {/* License Agreement Button */}
                                        <button
                                            className={`w-full py-3 rounded-lg text-sm font-semibold transition-all ${
                                                license.isDark
                                                    ? 'bg-white text-black hover:bg-gray-200'
                                                    : 'bg-black text-white hover:bg-gray-800'
                                            }`}
                                        >
                                            License Agreement
                                        </button>
                                    </div>

                                    {/* Back of card */}
                                    {license.detailedInfo && (
                                        <div
                                            className={`absolute w-full h-full rounded-lg p-6 flex flex-col ${
                                                license.isDark
                                                    ? 'bg-black text-white'
                                                    : 'bg-zinc-100 text-black'
                                            }`}
                                            style={{
                                                backfaceVisibility: 'hidden',
                                                WebkitBackfaceVisibility: 'hidden',
                                                transform: 'rotateY(180deg)'
                                            }}
                                        >
                                            {/* Title */}
                                            <h3 className={`text-lg font-semibold mb-4 ${license.isDark ? 'text-white' : 'text-black'}`}>
                                                {license.title}
                                            </h3>

                                            {/* Who this is for */}
                                            <h4 className={`text-sm font-semibold mb-2 ${license.isDark ? 'text-white' : 'text-black'}`}>
                                                Who this is for
                                            </h4>
                                            <p className={`text-xs mb-4 ${license.isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                                {license.detailedInfo.whoThisIsFor}
                                            </p>

                                            {/* Description */}
                                            <div className="flex-grow">
                                                {license.detailedInfo.description.map((desc, index) => (
                                                    <p key={index} className={`text-xs mb-3 ${license.isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                                        {desc}
                                                    </p>
                                                ))}
                                            </div>

                                            {/* Go Back Button */}
                                            <button
                                                onClick={() => toggleFlip(license.title)}
                                                className={`w-full py-3 rounded-lg text-sm font-semibold transition-all mt-4 ${
                                                    license.isDark
                                                        ? 'bg-white text-black hover:bg-gray-200'
                                                        : 'bg-black text-white hover:bg-gray-800'
                                                }`}
                                            >
                                                Go back
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
