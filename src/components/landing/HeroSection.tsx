
export const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-end justify-center pb-20 pt-32 overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center z-0" data-alt="High-fashion AI model portrait with sharp lighting and avant-garde makeup" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDEX6yLFWzv15Gc4-lZ92RL9LC6tEmDJCvvwjEgikJrMGvI8F-diqw-8u5GbUtoYW-VY1UyFIfUZK87SeUelcpZL5lBXsRnFN2pccmJRrYeH3kjMevAOAkXdxXh5jMaXAEF4UuVSWRem3E2MS5KyaNUPXmuXmrmzIzvBgSqiV7pRKgVDKpUeIT2chYHy12As6X_skXl1XjrJ7d-KdGUTIs_-1y31dAnKgKYqeNeCxRyZDiXBPXS6Yqn2A3k_7F_DEfFIbvJZJrtDAA")' }}></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background-dark z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent z-10 opacity-90 h-1/2 bottom-0 top-auto"></div>

            <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center gap-6 animate-fade-in-up">
                <div className="space-y-4">
                    <p className="text-primary font-medium tracking-[0.2em] uppercase text-xs md:text-sm">
                        100% Identity Locked
                    </p>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1] text-white max-w-4xl mx-auto">
                        Artistry <br /><span className="font-medium italic text-white/90">Transmuted</span>
                    </h1>
                </div>
                <p className="text-gray-300 dark:text-gray-400 text-sm md:text-lg max-w-xl mx-auto font-light leading-relaxed opacity-80">
                    Where artificial intelligence meets haute couture. Experience the future of digital modeling.
                </p>
                <div className="pt-6">
                    <button className="group relative flex items-center justify-center px-8 py-4 bg-transparent border border-primary/50 text-primary hover:bg-primary hover:text-background-dark transition-all duration-300 rounded-full overflow-hidden cursor-pointer">
                        <span className="relative z-10 text-sm font-bold tracking-[0.15em] uppercase">Start with 5 Free Masterpieces</span>
                    </button>
                </div>
            </div>
        </section>
    );
};
