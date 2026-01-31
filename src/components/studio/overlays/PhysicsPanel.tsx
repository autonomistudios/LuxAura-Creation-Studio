import type { Dispatch, SetStateAction } from 'react';

interface PhysicsPanelProps {
    zeroG: boolean;
    setZeroG: Dispatch<SetStateAction<boolean>>;
    windVelocity: number;
    setWindVelocity: Dispatch<SetStateAction<number>>;
}

export const PhysicsPanel = ({ zeroG, setZeroG, windVelocity, setWindVelocity }: PhysicsPanelProps) => {
    return (
        <aside className="bg-studio-panel backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-44 pointer-events-auto flex flex-col gap-5">
            <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>science</span>
                <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-60">Physics</h3>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between items-center">
                    <span className="text-[11px] font-medium text-white/70">Zero-G</span>
                    <button
                        aria-checked={zeroG}
                        onClick={() => setZeroG(!zeroG)}
                        className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${zeroG ? 'bg-primary shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'bg-white/20'}`}
                        role="switch"
                    >
                        <span
                            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${zeroG ? 'translate-x-4' : 'translate-x-0'}`}
                        ></span>
                    </button>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                        <span className="text-white/70 uppercase tracking-tighter">Wind Velocity</span>
                        <span className="text-primary font-mono">{windVelocity.toFixed(1)}m/s</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="20"
                        step="0.1"
                        value={windVelocity}
                        onChange={(e) => setWindVelocity(parseFloat(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                </div>
            </div>
        </aside>
    );
};
