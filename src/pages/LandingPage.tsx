

const LandingPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased selection:bg-primary selection:text-background-dark">
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background-light/90 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
          <div className="w-12"></div>
          <h2 className="text-xl font-bold tracking-[0.2em] uppercase text-center flex-1 text-gray-900 dark:text-white">
            LuxAura
          </h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex items-center justify-center text-gray-900 dark:text-white hover:text-primary transition-colors">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-grow">
        <section className="relative min-h-screen flex items-end justify-center pb-20 pt-32 overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center z-0" data-alt="High-fashion AI model portrait with sharp lighting and avant-garde makeup" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDEX6yLFWzv15Gc4-lZ92RL9LC6tEmDJCvvwjEgikJrMGvI8F-diqw-8u5GbUtoYW-VY1UyFIfUZK87SeUelcpZL5lBXsRnFN2pccmJRrYeH3kjMevAOAkXdxXh5jMaXAEF4UuVSWRem3E2MS5KyaNUPXmuXmrmzIzvBgSqiV7pRKgVDKpUeIT2chYHy12As6X_skXl1XjrJ7d-KdGUTIs_-1y31dAnKgKYqeNeCxRyZDiXBPXS6Yqn2A3k_7F_DEfFIbvJZJrtDAA")'}}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background-dark z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent z-10 opacity-90 h-1/2 bottom-0 top-auto"></div>
          <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center gap-6 animate-fade-in-up">
            <div className="space-y-4">
              <p className="text-primary font-medium tracking-[0.2em] uppercase text-xs md:text-sm">
                100% Identity Locked
              </p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1] text-white max-w-4xl mx-auto">
                Artistry <br/><span className="font-medium italic text-white/90">Transmuted</span>
              </h1>
            </div>
            <p className="text-gray-300 dark:text-gray-400 text-sm md:text-lg max-w-xl mx-auto font-light leading-relaxed opacity-80">
              Where artificial intelligence meets haute couture. Experience the future of digital modeling.
            </p>
            <div className="pt-6">
              <button className="group relative flex items-center justify-center px-8 py-4 bg-transparent border border-primary/50 text-primary hover:bg-primary hover:text-background-dark transition-all duration-300 rounded-full overflow-hidden">
                <span className="relative z-10 text-sm font-bold tracking-[0.15em] uppercase">Start with 5 Free Masterpieces</span>
              </button>
            </div>
          </div>
        </section>
        <section className="py-24 px-6 relative bg-background-light dark:bg-background-dark">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-4 mb-16 text-center">
              <h2 className="text-3xl md:text-5xl font-light text-gray-900 dark:text-white mb-2">
                Core <span className="text-primary">Pillars</span>
              </h2>
              <div className="w-16 h-[1px] bg-primary mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group relative p-8 rounded-lg border border-gray-200 dark:border-white/10 hover:border-primary/50 bg-white dark:bg-surface-dark transition-all duration-500 hover:-translate-y-1">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/0 group-hover:via-primary/50 to-transparent transition-all duration-500"></div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors duration-300">
                  <span className="material-symbols-outlined text-[28px]">face_3</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 tracking-wide">Pixel-Perfect Identity</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-light">
                  Empowering Barbers &amp; Stylists with flawless digital avatars that retain every nuance of your craft.
                </p>
              </div>
              <div className="group relative p-8 rounded-lg border border-gray-200 dark:border-white/10 hover:border-primary/50 bg-white dark:bg-surface-dark transition-all duration-500 hover:-translate-y-1">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/0 group-hover:via-primary/50 to-transparent transition-all duration-500"></div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors duration-300">
                  <span className="material-symbols-outlined text-[28px]">groups</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 tracking-wide">Virtual Agency</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-light">
                  Exclusive booking access to elite AI models tailored for campaigns that demand perfection.
                </p>
              </div>
              <div className="group relative p-8 rounded-lg border border-gray-200 dark:border-white/10 hover:border-primary/50 bg-white dark:bg-surface-dark transition-all duration-500 hover:-translate-y-1">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/0 group-hover:via-primary/50 to-transparent transition-all duration-500"></div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors duration-300">
                  <span className="material-symbols-outlined text-[28px]">movie_filter</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 tracking-wide">Cinema Studio</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-light">
                  Produce breathtaking 8-second runway clips that captivate audiences instantly.
                </p>
              </div>
            </div>
          </div>
        </section>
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
                <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors bg-surface-dark">
                    <img alt="The Source" className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLmKpsypHH6tdo5qrdtJOCmzZj0guAo12xleQsJhwQMp3DTigk86QLln8kAjkWP2XA-7a_TUoz0XHIR8hNea1ke6Qcew9Y0hs_Zw0VXYYZ8nBA9vWwcfMN_JgqJENzDd92PbIKgXtGppIQzJTjVPmTe4I6ZDPlj6834DFelEsJ1v4dgzmzWQkWHmOEW_GoMK6Ekqrt16UaiwiKAFv_PNr9tbleFSFAQ8KerRPfPNdUooidS44rh8YUD45Ru3cx5IDB2iRLytUHQkY"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                    <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-widest text-primary font-bold">Raw Input</div>
                  </div>
                  <div className="text-center">
                    <span className="block text-primary/60 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Step 01</span>
                    <h3 className="text-xl font-serif text-white mb-1">The Source</h3>
                    <p className="text-xs text-gray-500 font-light tracking-wide">Raw Client Photo</p>
                  </div>
                </div>
                <div className="hidden md:flex flex-col pt-[150px] items-center justify-start z-10 text-primary">
                  <span className="material-symbols-outlined text-sm bg-black px-1">commit</span>
                </div>
                <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors bg-surface-dark">
                    <img alt="The Lock" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAGTqJuVCncyS1snCdqC29bWjU4Cd2g9shnlFHmoOySHyDI8WoqrCEuA7osxt72YZkSQIRjLOQfwkNe6Ok6YY9bSCeR5H2ZXZRdH9_bVtGiKwUhUzUVVmFrwqZAopZid1_OknIb8P04uG1mLRpa895fhx03mMjB_zMNmVOlTBeJI3NGOvJDt5nFJQpmXdtjDQnpkZgY9_-sYe8mbO1SvCsPYtBb5KJZzXXHWphzUYlZfL7cCPdysVpsRMByFpxXdLek3fWlT2ox38"/>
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
                <div className="hidden md:flex flex-col pt-[150px] items-center justify-start z-10 text-primary">
                  <span className="material-symbols-outlined text-sm bg-black px-1">commit</span>
                </div>
                <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors bg-surface-dark">
                    <img alt="The Masterpiece" className="w-full h-full object-cover brightness-110 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC76WlSPiRRnEIC5FMvzCamhU4nKDbRvqWhw-c525PkH_25RPClksyS_VfAYFfhISp8eYmi19Zygyjcrnnjbujj7Gik6hc05DV13HZeCAPllY9_Biq1UgFqAN7qSX9O3MEj9W5u9vKf4wXLoWf_zZlRA-c_gwO__pjcbZAOdDELuS4UasiD6nWzpKVYOPSy-j2GjsrJKZBSt8cl0gi27wpMc1TIx4ihSfLCcSxMrQOhDnsEuzhDXSMJg4xLSdHD5aNxf0Kcg9iVMXM"/>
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
                <div className="hidden md:flex flex-col pt-[150px] items-center justify-start z-10 text-primary">
                  <span className="material-symbols-outlined text-sm bg-black px-1">commit</span>
                </div>
                <div className="snap-center shrink-0 w-[280px] group flex flex-col z-10">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-sm border border-primary/30 shadow-[0_0_30px_rgba(242,185,13,0.1)] group-hover:shadow-[0_0_50px_rgba(242,185,13,0.25)] transition-all bg-surface-dark">
                    <img alt="The Runway" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[8000ms] ease-linear" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe4odUK0h9KCarvqgFDHUxmYdoF5K8HeowPXyldDMHaf4yLRU9AxO0xYe_EXlDRPgX64XGwwInxAmlTYIvnxgjeflMp2UMa3oza1o9OLpxBhBlc7dCGUVontRXBwJkOR8R773zTnWPfRkCKED9qzDA_3F0vWTliRj-oG0Q-JO6CJ0IsUAvxFWsm8zHrbOYPsqcUBoh7BXr-Uo85SyHGGbuNwiOv3Qr4ooUAHnbtA16r29w3KLFio8ZoH4eVxLqY7WIPaI8dPh7JxI"/>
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
        <section className="relative py-32 px-6 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20" data-alt="Abstract golden glow gradient background" style={{backgroundImage: 'radial-gradient(circle at center, #f2b90d 0%, transparent 70%)'}}></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col gap-8">
            <h2 className="text-4xl md:text-6xl font-light text-gray-900 dark:text-white tracking-tight">
              Ascend to the <span className="font-bold italic">Elite</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto">
              Join the exclusive circle of digital artistry and redefine the boundaries of beauty.
            </p>
            <div className="flex justify-center pt-4">
              <button className="flex items-center justify-center h-14 px-10 bg-primary text-background-dark hover:bg-white hover:text-black transition-all duration-300 rounded-md shadow-[0_0_20px_rgba(242,185,13,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                <span className="text-base font-bold tracking-[0.1em] uppercase">Join the Elite</span>
              </button>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
          <h3 className="text-2xl font-bold tracking-[0.2em] text-gray-900 dark:text-white uppercase">LuxAura</h3>
          <div className="flex gap-8">
            <a className="text-gray-500 hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined">center_focus_strong</span>
            </a>
            <a className="text-gray-500 hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a className="text-gray-500 hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined">work</span>
            </a>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-600 font-light tracking-widest uppercase">
            © 2024 LuxAura. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
