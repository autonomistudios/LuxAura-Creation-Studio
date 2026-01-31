
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNavigation = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav className="absolute bottom-0 left-0 right-0 w-full bg-[#121212]/90 backdrop-blur-md border-t border-white/5 px-6 h-20 flex items-start justify-between pt-4 pb-6 z-50">
            <button
                onClick={() => navigate('/dashboard')}
                className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${location.pathname === '/dashboard' ? 'text-primary' : 'text-white/40 hover:text-white'}`}
            >
                <span className="material-symbols-outlined">dashboard</span>
                <span className="text-[10px] font-medium">Home</span>
            </button>
            <button
                onClick={() => navigate('/revenue')}
                className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors cursor-pointer cursor-not-allowed opacity-50"
            >
                <span className="material-symbols-outlined">insights</span>
                <span className="text-[10px] font-medium">Revenue</span>
            </button>
            <button
                onClick={() => navigate('/models')}
                className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${location.pathname === '/models' ? 'text-primary' : 'text-white/40 hover:text-white'}`}
            >
                <span className="material-symbols-outlined">people</span>
                <span className="text-[10px] font-medium">Models</span>
            </button>
            <button
                onClick={() => navigate('/studio')}
                className="flex flex-col items-center gap-1 text-white/40 hover:text-primary transition-colors cursor-pointer group"
            >
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center mb-[-4px] group-hover:bg-primary group-hover:text-black transition-all">
                    <span className="material-symbols-outlined">add</span>
                </div>
                <span className="text-[10px] font-bold group-hover:text-primary">Create</span>
            </button>
            <button
                onClick={() => navigate('/onboarding')}
                className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors cursor-pointer"
            >
                <span className="material-symbols-outlined">settings</span>
                <span className="text-[10px] font-medium">Settings</span>
            </button>
        </nav>
    );
};
