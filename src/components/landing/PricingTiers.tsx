
export const PricingTiers = () => {
    return (
        <section className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col gap-4 mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-light text-white mb-2">
                        Professional <span className="text-primary">Mastery Tiers</span>
                    </h2>
                    <div className="w-16 h-[1px] bg-primary mx-auto"></div>
                    <p className="text-gray-400 mt-4 font-light text-sm md:text-base max-w-2xl mx-auto">
                        Unlock the full potential of your identity with premium credit allocations.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">

                    {/* Atelier Tier */}
                    <div className="flex flex-col p-8 rounded-lg border border-white/10 bg-surface-dark hover:border-white/30 transition-all duration-300 relative group">
                        <div className="mb-6">
                            <h3 className="text-xl font-serif text-white tracking-wide">Atelier</h3>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Entry Level</p>
                        </div>
                        <div className="mb-8 flex items-baseline">
                            <span className="text-4xl font-light text-white">$50</span>
                            <span className="text-gray-500 ml-2 font-light">/month</span>
                        </div>
                        <div className="space-y-4 mb-10 flex-grow">
                            <div className="flex items-center gap-3 text-sm text-gray-300 font-light">
                                <span className="material-symbols-outlined text-primary text-base">token</span>
                                <span><strong className="text-white">500</strong> Credits</span>
                            </div>
                            <div className="w-full h-[1px] bg-white/5"></div>
                            <ul className="space-y-3 text-sm text-gray-400 font-light">
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-gray-500">check</span>
                                    <span>Standard Renders</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-gray-500">check</span>
                                    <span>Basic Identity Lock</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-gray-500">check</span>
                                    <span>Email Support</span>
                                </li>
                            </ul>
                        </div>
                        <button className="w-full py-4 border border-white/20 text-white hover:bg-white hover:text-black transition-colors duration-300 uppercase text-xs tracking-[0.2em] font-bold rounded-sm">
                            Get Started
                        </button>
                    </div>

                    {/* Maison Tier (Recommended) */}
                    <div className="flex flex-col p-8 rounded-lg border border-primary bg-surface-dark shadow-[0_0_40px_rgba(242,185,13,0.1)] relative transform md:-translate-y-4 z-10">
                        <div className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl-lg">Recommended</div>
                        <div className="mb-6">
                            <h3 className="text-2xl font-serif text-primary tracking-wide">Maison</h3>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Professional</p>
                        </div>
                        <div className="mb-8 flex items-baseline">
                            <span className="text-5xl font-light text-white">$85</span>
                            <span className="text-gray-500 ml-2 font-light">/month</span>
                        </div>
                        <div className="space-y-4 mb-10 flex-grow">
                            <div className="flex items-center gap-3 text-sm text-white font-medium">
                                <span className="material-symbols-outlined text-primary text-base">token</span>
                                <span><strong className="text-primary">1,200</strong> Credits</span>
                            </div>
                            <div className="w-full h-[1px] bg-white/10"></div>
                            <ul className="space-y-3 text-sm text-gray-300 font-light">
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>4K Studio Renders</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>Runway Video Enabled</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>Priority Processing</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>Commercial License</span>
                                </li>
                            </ul>
                        </div>
                        <button className="w-full py-4 bg-primary text-black hover:bg-white transition-colors duration-300 uppercase text-xs tracking-[0.2em] font-bold rounded-sm shadow-lg shadow-primary/20">
                            Get Started
                        </button>
                    </div>

                    {/* Empire Tier */}
                    <div className="flex flex-col p-8 rounded-lg border border-white/10 bg-surface-dark hover:border-primary/50 transition-all duration-300 relative group">
                        <div className="mb-6">
                            <h3 className="text-xl font-serif text-white tracking-wide">Empire</h3>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Agency</p>
                        </div>
                        <div className="mb-8 flex items-baseline">
                            <span className="text-4xl font-light text-white">$125</span>
                            <span className="text-gray-500 ml-2 font-light">/month</span>
                        </div>
                        <div className="space-y-4 mb-10 flex-grow">
                            <div className="flex items-center gap-3 text-sm text-gray-300 font-light">
                                <span className="material-symbols-outlined text-primary text-base">token</span>
                                <span><strong className="text-white">2,500</strong> Credits</span>
                            </div>
                            <div className="w-full h-[1px] bg-white/5"></div>
                            <ul className="space-y-3 text-sm text-gray-400 font-light">
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>Unlimited 4K Renders</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>Runway Video Priority</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-base text-primary">check</span>
                                    <span>Dedicated Account Mgr</span>
                                </li>
                            </ul>
                        </div>
                        <button className="w-full py-4 border border-primary/30 text-primary hover:bg-primary hover:text-black transition-colors duration-300 uppercase text-xs tracking-[0.2em] font-bold rounded-sm">
                            Get Started
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};
