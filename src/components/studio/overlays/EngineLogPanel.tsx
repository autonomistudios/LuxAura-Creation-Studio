interface EngineLogPanelProps {
    zeroG: boolean;
}

export const EngineLogPanel = ({ zeroG }: EngineLogPanelProps) => {
    return (
        <aside className="bg-studio-panel backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-52 pointer-events-auto flex flex-col h-48">
            <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>terminal</span>
                <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-60">Engine Log</h3>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar font-mono text-[9px] space-y-2 text-white/40">
                <div className="flex gap-2">
                    <span className="text-primary/60">[0.00ms]</span>
                    <span>Mesh Mapping locked.</span>
                </div>
                <div className="flex gap-2">
                    <span className="text-primary/60">[0.02ms]</span>
                    <span className="text-white/80">Vertex shift: +1.2mm</span>
                </div>
                {zeroG && (
                    <div className="flex gap-2">
                        <span className="text-primary/60">[0.04ms]</span>
                        <span className="text-primary">Applying Zero-G vector.</span>
                    </div>
                )}
                {!zeroG && (
                    <div className="flex gap-2">
                        <span className="text-primary/60">[0.04ms]</span>
                        <span className="text-white/60">Gravity normal.</span>
                    </div>
                )}
                <div className="flex gap-2 text-primary/90">
                    <span>&gt;</span>
                    <span className="animate-pulse">Rendering Astra-09...</span>
                </div>
                <div className="flex gap-2">
                    <span className="text-primary/60">[0.07ms]</span>
                    <span>Cloth collision synced.</span>
                </div>
            </div>
        </aside>
    );
};
