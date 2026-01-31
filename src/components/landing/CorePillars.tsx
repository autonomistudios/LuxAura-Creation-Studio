
export const CorePillars = () => {
    return (
        <section className="py-24 px-6 relative bg-background-light dark:bg-background-dark">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-4 mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-light text-gray-900 dark:text-white mb-2">
                        Core <span className="text-primary">Pillars</span>
                    </h2>
                    <div className="w-16 h-[1px] bg-primary mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Pillar 1 */}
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

                    {/* Pillar 2 */}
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

                    {/* Pillar 3 */}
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
    );
};
