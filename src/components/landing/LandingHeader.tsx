
export const LandingHeader = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background-light/90 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
            <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
                <div className="w-12"></div>
                <h2 className="text-xl font-bold tracking-[0.2em] uppercase text-center flex-1 text-gray-900 dark:text-white">
                    LuxAura
                </h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex items-center justify-center text-gray-900 dark:text-white hover:text-primary transition-colors cursor-pointer">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
};
