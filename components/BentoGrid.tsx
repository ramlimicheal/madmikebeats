import React from 'react';

export const BentoGrid: React.FC = () => {
    return (
        <section className="bg-zinc-950 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Large card - Premium Quality */}
                    <div className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-lg p-8 hover:border-zinc-700 transition-all">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-semibold text-white mb-2">Industry-Ready Production</h3>
                                <p className="text-zinc-400 text-sm mb-4">Every beat is professionally mixed and mastered, ready for immediate use in your projects. No additional processing needed.</p>
                                <ul className="space-y-2 text-xs text-zinc-500">
                                    <li className="flex items-center gap-2">
                                        <span className="text-purple-500">✓</span>
                                        Professional mixing & mastering
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-purple-500">✓</span>
                                        WAV & MP3 formats included
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-purple-500">✓</span>
                                        Track stems available
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Small card - Instant Delivery */}
                    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-all">
                        <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4">
                            <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Instant Delivery</h3>
                        <p className="text-zinc-400 text-xs">Download your beats immediately after purchase. No waiting, no delays.</p>
                    </div>

                    {/* Small card - Clear Licensing */}
                    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-all">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Clear Licensing</h3>
                        <p className="text-zinc-400 text-xs">Transparent terms with no hidden fees. Use your beats with confidence.</p>
                    </div>

                    {/* Medium card - Professional Support */}
                    <div className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-white mb-2">Professional Support</h3>
                                <p className="text-zinc-400 text-xs">Have questions? Our team is here to help with licensing, technical issues, and more.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
