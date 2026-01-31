export const DashboardHeader = ({ title = "Agency Revenue" }: { title?: string }) => {
    return (
        <header className="flex items-center justify-between p-6 pb-2 bg-transparent z-10">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-white/10" data-alt="User profile avatar showing a stylized fashion silhouette" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZ4IuFuOi6bPgsEgMh96_7-pEar7wEjYTcBiORECKSD824l8WD7juEffxZtgtOGzolP3eCvI-HfrfrA_dQ6SeJYQ9BGa6LwgAxTWwAr1Awt2GMwRQARTYPVQCD5txEDMptPsSmCB8zHa8UOk0SmRDFyTa4s597wk0bbVbViEGQI61JSqTgXEyEq3EANA18_ro5D4sGg5JZjW5AJ6d9iEKb6dyUeWB6FGVqvsCEG1uE5dHWHrhd-Dk3zq1W5cz6RiPm1GcqRahOXeI")' }}>
                    </div>
                    <div className="absolute bottom-0 right-0 size-2.5 bg-green-500 rounded-full border border-[#121212]"></div>
                </div>
                <div>
                    <h1 className="text-white text-lg font-bold leading-tight">{title}</h1>
                    <p className="text-white/50 text-xs font-medium">LuxAura Admin</p>
                </div>
            </div>
            <button className="flex items-center justify-center size-10 rounded-full hover:bg-white/5 transition-colors text-white relative cursor-pointer">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 size-2 bg-primary rounded-full"></span>
            </button>
        </header>
    );
};
