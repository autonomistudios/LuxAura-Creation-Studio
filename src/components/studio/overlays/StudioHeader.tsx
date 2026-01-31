import { useNavigate } from 'react-router-dom';
import VoiceConcierge from '../VoiceConcierge';

export const StudioHeader = () => {
    const navigate = useNavigate();
    return (
        <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
            <button
                onClick={() => navigate('/dashboard')}
                className="flex size-10 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white hover:bg-black/60 transition-colors pointer-events-auto cursor-pointer"
            >
                <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>close</span>
            </button>
            <VoiceConcierge />
            <div className="flex flex-col items-center">
                <h1 className="text-[10px] tracking-[0.2em] uppercase text-primary font-bold">Anti-gravity Studio</h1>
                <span className="text-sm font-medium tracking-tight">Astra-09 <span className="text-xs opacity-50 font-normal">RT-Render</span></span>
            </div>
            <div className="flex items-center gap-2 pointer-events-auto">
                <div className="flex items-center gap-1 bg-primary/10 border border-primary/20 px-2 py-1 rounded-full">
                    <div className="size-1.5 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-[10px] font-bold text-primary">LIVE</span>
                </div>
            </div>
        </header>
    );
};
