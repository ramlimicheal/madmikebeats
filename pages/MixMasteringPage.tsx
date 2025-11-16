import React, { useState } from 'react';
import { ShineBorder } from '../components/ui/shine-border';
import { FaqItem } from '../types';

const MIXING_MASTERING_FAQ: FaqItem[] = [
    { question: 'What\'s the difference between mixing and mastering?', answer: 'Mixing is the process of balancing individual tracks, adjusting levels, EQ, compression, and effects. Mastering is the final polish - optimizing the overall sound, ensuring consistency across tracks, and preparing for distribution.' },
    { question: 'How long does the process take?', answer: 'Mixing typically takes 3-5 days per song, mastering 1-2 days. Rush delivery is available for an additional fee. You\'ll receive updates throughout the process.' },
    { question: 'How many revisions do I get?', answer: 'All packages include 2 rounds of revisions. Additional revisions can be purchased if needed. We want you to be 100% satisfied with the final product.' },
    { question: 'What file formats do you accept?', answer: 'We accept WAV, AIFF, and high-quality MP3 files. For mixing, please provide stems/individual tracks. For mastering, provide your final stereo mix.' },
    { question: 'Do I need to provide reference tracks?', answer: 'While not required, reference tracks help us understand your vision and desired sound. They\'re highly recommended for best results.' },
];

const FaqAccordionItem: React.FC<{ item: FaqItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-zinc-800">
            <h2>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex justify-between items-center w-full py-4 text-left text-sm font-medium"
                    aria-expanded={isOpen}
                >
                    <span className="text-zinc-100">{item.question}</span>
                    <svg className={`w-4 h-4 transform transition-transform text-zinc-400 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
            </h2>
            <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="pb-4 pr-8">
                        <p className="text-zinc-400 text-xs">{item.answer}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const ServiceCard: React.FC<{
    title: string;
    price: string;
    priceSubtitle?: string;
    features: string[];
    isPopular?: boolean;
    turnaround: string;
}> = ({ title, price, priceSubtitle, features, isPopular, turnaround }) => {
    return (
        <div className={`relative overflow-hidden bg-zinc-900 rounded-lg p-6 ${isPopular ? 'ring-2 ring-white' : ''}`}>
            <ShineBorder />
            {isPopular && (
                <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white text-black">
                        Most Popular
                    </span>
                </div>
            )}
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">{price}</span>
                    {priceSubtitle && <span className="text-sm text-zinc-400">{priceSubtitle}</span>}
                </div>
                <p className="text-xs text-zinc-500 mt-1">{turnaround}</p>
            </div>
            <ul className="space-y-3 mb-6">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-zinc-300">
                        <svg className="w-5 h-5 text-white flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
            <button className="w-full bg-white text-black font-semibold text-sm py-2.5 rounded-md hover:bg-zinc-200 transition-colors">
                Get Started
            </button>
        </div>
    );
};

const MixMasteringPage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Professional Mix & Mastering
                    </h1>
                    <p className="mt-3 text-base text-zinc-400 max-w-3xl mx-auto">
                        Take your music to the next level with industry-standard mixing and mastering services.
                        Get radio-ready sound that competes with major releases.
                    </p>
                </div>

                {/* Services Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path>
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Mixing</h3>
                        <p className="text-sm text-zinc-400">
                            Balance, EQ, compression, and creative processing to make your tracks shine
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Mastering</h3>
                        <p className="text-sm text-zinc-400">
                            Final polish, loudness optimization, and preparation for all streaming platforms
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Full Package</h3>
                        <p className="text-sm text-zinc-400">
                            Complete mix and mastering service for the best results and value
                        </p>
                    </div>
                </div>
            </div>

            {/* Pricing Section */}
            <div className="bg-zinc-950/50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">Service Packages</h2>
                        <p className="text-sm text-zinc-400">Choose the service that fits your needs</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ServiceCard
                            title="Mixing Only"
                            price="$150"
                            priceSubtitle="per song"
                            turnaround="3-5 business days"
                            features={[
                                'Professional stereo mix',
                                'Vocal tuning & timing',
                                'EQ, compression & effects',
                                'Level balancing',
                                'Stereo enhancement',
                                '2 rounds of revisions',
                                'Hi-res WAV file delivery'
                            ]}
                        />
                        <ServiceCard
                            title="Mix + Master"
                            price="$250"
                            priceSubtitle="per song"
                            turnaround="5-7 business days"
                            isPopular={true}
                            features={[
                                'Everything in Mixing package',
                                'Professional mastering',
                                'Loudness optimization',
                                'Streaming platform ready',
                                'Multiple format delivery',
                                '3 rounds of revisions',
                                'DDP & stems included',
                                'Radio-ready quality'
                            ]}
                        />
                        <ServiceCard
                            title="Mastering Only"
                            price="$75"
                            priceSubtitle="per song"
                            turnaround="1-2 business days"
                            features={[
                                'Professional mastering',
                                'Loudness optimization',
                                'EQ & compression',
                                'Stereo enhancement',
                                'Format conversion',
                                '2 rounds of revisions',
                                'Multiple format delivery'
                            ]}
                        />
                    </div>

                    {/* Album Packages */}
                    <div className="mt-12 text-center">
                        <div className="relative overflow-hidden bg-zinc-900 rounded-lg p-8 max-w-4xl mx-auto">
                            <ShineBorder />
                            <h3 className="text-xl font-semibold text-white mb-3">Album Packages Available</h3>
                            <p className="text-sm text-zinc-400 mb-4">
                                Working on a full project? Get discounted rates for albums and EPs.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                                <div>
                                    <div className="text-2xl font-bold text-white mb-1">EP (4-6 songs)</div>
                                    <div className="text-zinc-300">Save 15%</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white mb-1">Album (7-12 songs)</div>
                                    <div className="text-zinc-300">Save 20%</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white mb-1">Album (13+ songs)</div>
                                    <div className="text-zinc-300">Save 25%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Process Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">How It Works</h2>
                    <p className="text-sm text-zinc-400">Simple, straightforward process</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                            1
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Submit Your Tracks</h3>
                        <p className="text-sm text-zinc-400">
                            Upload your files and provide reference tracks if you have them
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                            2
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">We Get to Work</h3>
                        <p className="text-sm text-zinc-400">
                            Professional mixing/mastering with industry-standard tools
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                            3
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Review & Revise</h3>
                        <p className="text-sm text-zinc-400">
                            Listen to your mix and request changes if needed
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                            4
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Final Delivery</h3>
                        <p className="text-sm text-zinc-400">
                            Receive your mastered tracks ready for release
                        </p>
                    </div>
                </div>
            </div>

            {/* FAQ & Contact Section */}
            <div className="bg-zinc-950/50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <div>
                            <h2 className="text-xl font-semibold mb-6">Frequently Asked Questions</h2>
                            <div className="space-y-0">
                                {MIXING_MASTERING_FAQ.map((item, index) => (
                                    <FaqAccordionItem key={index} item={item} />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold mb-6">Get Started Today</h2>
                            <div className="relative overflow-hidden bg-zinc-900 p-6 rounded-lg">
                                <ShineBorder />
                                <p className="text-zinc-400 text-sm mb-5">
                                    Ready to elevate your sound? Fill out the form below and we'll get back to you within 24 hours.
                                </p>
                                <form className="space-y-3">
                                    <div>
                                        <label htmlFor="name" className="sr-only">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            placeholder="Your Name"
                                            className="w-full h-9 px-3 text-sm rounded-md bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="sr-only">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            placeholder="Your Email"
                                            className="w-full h-9 px-3 text-sm rounded-md bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="service" className="sr-only">Service</label>
                                        <select
                                            name="service"
                                            id="service"
                                            className="w-full h-9 px-3 text-sm rounded-md bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
                                        >
                                            <option value="">Select a service</option>
                                            <option value="mixing">Mixing Only</option>
                                            <option value="mastering">Mastering Only</option>
                                            <option value="both">Mix + Master</option>
                                            <option value="album">Album Package</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="tracks" className="sr-only">Number of Tracks</label>
                                        <input
                                            type="number"
                                            name="tracks"
                                            id="tracks"
                                            placeholder="Number of Tracks"
                                            min="1"
                                            className="w-full h-9 px-3 text-sm rounded-md bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="sr-only">Message</label>
                                        <textarea
                                            name="message"
                                            id="message"
                                            rows={4}
                                            placeholder="Tell us about your project..."
                                            className="w-full px-3 py-2 text-sm rounded-md bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-white text-black font-semibold text-sm py-2.5 rounded-md hover:bg-zinc-200 transition-colors"
                                    >
                                        Request Quote
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* What You Get Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">What You Get</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                        <div className="text-white mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Industry Standard Quality</h3>
                        <p className="text-sm text-zinc-400">Mixing and mastering that meets professional broadcast standards</p>
                    </div>
                    <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                        <div className="text-white mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Fast Turnaround</h3>
                        <p className="text-sm text-zinc-400">Quick delivery without compromising on quality</p>
                    </div>
                    <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                        <div className="text-white mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Revisions Included</h3>
                        <p className="text-sm text-zinc-400">Multiple revision rounds to ensure your complete satisfaction</p>
                    </div>
                    <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                        <div className="text-white mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Multiple Formats</h3>
                        <p className="text-sm text-zinc-400">Receive files in all major formats for any platform</p>
                    </div>
                    <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                        <div className="text-white mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Direct Communication</h3>
                        <p className="text-sm text-zinc-400">Work directly with the engineer throughout the process</p>
                    </div>
                    <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                        <div className="text-white mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">100% Satisfaction Guarantee</h3>
                        <p className="text-sm text-zinc-400">We won't stop until you're completely happy with the result</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MixMasteringPage;
