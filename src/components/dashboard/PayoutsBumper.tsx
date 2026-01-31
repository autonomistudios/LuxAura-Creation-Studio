
export const PayoutsBumper = () => {
    return (
        <div className="bg-gradient-to-b from-surface-dark to-[#101010] border-t border-white/5 -mx-4 px-6 pt-6 pb-2 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h4 className="text-white text-base font-bold">Admin Payouts</h4>
                    <p className="text-white/50 text-xs">Next payout: Oct 1st</p>
                </div>
                <span className="px-2 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider rounded">Available</span>
            </div>
            <div className="flex gap-4 mb-4">
                <div className="flex-1 bg-black/20 rounded-lg p-3 border border-white/5 flex items-center gap-3">
                    <div className="size-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                        <span className="material-symbols-outlined text-sm">history</span>
                    </div>
                    <div>
                        <p className="text-white text-xs font-bold">Recent</p>
                        <p className="text-white/40 text-[10px]">$12k • Sep 1</p>
                    </div>
                </div>
            </div>
            <button className="w-full h-12 bg-primary hover:bg-primary/90 text-black text-sm font-bold uppercase tracking-wide rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 cursor-pointer">
                <span className="material-symbols-outlined">payments</span>
                Process Payout
            </button>
            <div className="h-6"></div> {/* Spacer for bottom nav clearance */}
        </div>
    );
};
