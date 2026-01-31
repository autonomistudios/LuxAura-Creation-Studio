
export const LandingFooter = () => {
    return (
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
    );
};
