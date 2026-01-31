
export const MasterpieceShowcase = () => {
    return (
        <section className="py-24 bg-black text-white relative border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16 text-center space-y-4">
                    <h2 className="text-3xl md:text-5xl font-light tracking-tight">
                        Masterpiece <span className="text-primary italic font-serif">Showcase</span>
                    </h2>
                    <p className="text-gray-400 font-light text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Witness the alchemy of identity. From a single raw image to a living, breathing cinematic universe.
                    </p>
                </div>
                <div className="relative w-full">
                    <div className="hidden md:block absolute top-[150px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0"></div>
                    <div className="flex overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 md:justify-center gap-4 md:gap-8 snap-x snap-mandatory hide-scrollbar">
                        {/* Step 1 */}
                        <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors bg-surface-dark">
                                <img alt="The Source" className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLmKpsypHH6tdo5qrdtJOCmzZj0guAo12xleQsJhwQMp3DTigk86QLln8kAjkWP2XA-7a_TUoz0XHIR8hNea1ke6Qcew9Y0hs_Zw0VXYYZ8nBA9vWwcfMN_JgqJENzDd92PbIKgXtGppIQzJTjVPmTe4I6ZDPlj6834DFelEsJ1v4dgzmzWQkWHmOEW_GoMK6Ekqrt16UaiwiKAFv_PNr9tbleFSFAQ8KerRPfPNdUooidS44rh8YUD45Ru3cx5IDB2iRLytUHQkY" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                                <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-widest text-primary font-bold">Raw Input</div>
                            </div>
                            <div className="text-center">
                                <span className="block text-primary/60 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Step 01</span>
                                <h3 className="text-xl font-serif text-white mb-1">The Source</h3>
                                <p className="text-xs text-gray-500 font-light tracking-wide">Raw Client Photo</p>
                            </div>
                        </div>

                        {/* Separator */}
                        <div className="hidden md:flex flex-col pt-[150px] items-center justify-start z-10 text-primary">
                            <span className="material-symbols-outlined text-sm bg-black px-1">commit</span>
                        </div>

                        {/* Step 2 */}
                        <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors bg-surface-dark">
                                <img alt="The Lock" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAGTqJuVCncyS1snCdqC29bWjU4Cd2g9shnlFHmoOySHyDI8WoqrCEuA7osxt72YZkSQIRjLOQfwkNe6Ok6YY9bSCeR5H2ZXZRdH9_bVtGiKwUhUzUVVmFrwqZAopZid1_OknIb8P04uG1mLRpa895fhx03mMjB_zMNmVOlTBeJI3NGOvJDt5nFJQpmXdtjDQnpkZgY9_-sYe8mbO1SvCsPYtBb5KJZzXXHWphzUYlZfL7cCPdysVpsRMByFpxXdLek3fWlT2ox38" />
                                <div className="absolute inset-0 flex">
                                    <div className="w-1/2 h-full border-r border-primary/50 bg-primary/5"></div>
                                    <div className="w-1/2 h-full"></div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full border border-primary/50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                                        <span className="material-symbols-outlined text-primary text-xl">lock</span>
                                    </div>
                                </div>
                                <div className="absolute bottom-4 w-full text-center">
                                    <span className="text-[10px] uppercase tracking-widest text-white bg-black/70 px-2 py-1 border border-primary/30">100% Match</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <span className="block text-primary/60 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Step 02</span>
                                <h3 className="text-xl font-serif text-white mb-1">The Lock</h3>
                                <p className="text-xs text-gray-500 font-light tracking-wide">Pixel-Perfect Identity</p>
                            </div>
                        </div>

                        {/* Separator */}
                        <div className="hidden md:flex flex-col pt-[150px] items-center justify-start z-10 text-primary">
                            <span className="material-symbols-outlined text-sm bg-black px-1">commit</span>
                        </div>

                        {/* Step 3 */}
                        <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors bg-surface-dark">
                                <img alt="The Masterpiece" className="w-full h-full object-cover brightness-110 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC76WlSPiRRnEIC5FMvzCamhU4nKDbRvqWhw-c525PkH_25RPClksyS_VfAYFfhISp8eYmi19Zygyjcrnnjbujj7Gik6hc05DV13HZeCAPllY9_Biq1UgFqAN7qSX9O3MEj9W5u9vKf4wXLoWf_zZlRA-c_gwO__pjcbZAOdDELuS4UasiD6nWzpKVYOPSy-j2GjsrJKZBSt8cl0gi27wpMc1TIx4ihSfLCcSxMrQOhDnsEuzhDXSMJg4xLSdHD5aNxf0Kcg9iVMXM" />
                                <div className="absolute top-4 right-4">
                                    <span className="material-symbols-outlined text-primary text-lg drop-shadow-[0_0_8px_rgba(242,185,13,0.8)]">star</span>
                                </div>
                                <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-widest text-primary font-bold">4K Render</div>
                            </div>
                            <div className="text-center">
                                <span className="block text-primary/60 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Step 03</span>
                                <h3 className="text-xl font-serif text-white mb-1">The Masterpiece</h3>
                                <p className="text-xs text-gray-500 font-light tracking-wide">4K Studio Quality</p>
                            </div>
                        </div>

                        {/* Separator */}
                        <div className="hidden md:flex flex-col pt-[150px] items-center justify-start z-10 text-primary">
                            <span className="material-symbols-outlined text-sm bg-black px-1">commit</span>
                        </div>

                        {/* Step 4 */}
                        <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-primary/30 shadow-[0_0_30px_rgba(242,185,13,0.1)] group-hover:shadow-[0_0_50px_rgba(242,185,13,0.25)] transition-all bg-surface-dark">
                                <img alt="The Runway" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[8000ms] ease-linear" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe4odUK0h9KCarvqgFDHUxmYdoF5K8HeowPXyldDMHaf4yLRU9AxO0xYe_EXlDRPgX64XGwwInxAmlTYIvnxgjeflMp2UMa3oza1o9OLpxBhBlc7dCGUVontRXBwJkOR8R773zTnWPfRkCKED9qzDA_3F0vWTliRj-oG0Q-JO6CJ0IsUAvxFWsm8zHrbOYPsqcUBoh7BXr-Uo85SyHGGbuNwiOv3Qr4ooUAHnbtA16r29w3KLFio8ZoH4eVxLqY7WIPaI8dPh7JxI" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                                    <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/10 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-white">play_arrow</span>
                                    </div>
                                </div>
                                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-white bg-black/60 px-1 border border-white/10">00:08</div>
                            </div>
                            <div className="text-center">
                                <span className="block text-primary/60 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Step 04</span>
                                <h3 className="text-xl font-serif italic text-white mb-1">The Runway</h3>
                                <p className="text-xs text-gray-500 font-light tracking-wide">Cinematic Motion</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-2 mt-4 md:hidden">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};
