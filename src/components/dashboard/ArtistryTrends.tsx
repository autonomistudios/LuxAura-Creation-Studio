import { motion } from 'framer-motion';

export const ArtistryTrends = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-xl bg-surface-dark border border-white/5 p-5 mb-8"
        >
            <div className="flex justify-between items-center mb-6">
                <div>
                    <p className="text-white font-bold text-base">Artistry Trends</p>
                    <p className="text-white/40 text-xs">Category Usage</p>
                </div>
                <div className="flex gap-2 text-white/20">
                    <span className="material-symbols-outlined text-sm">bar_chart</span>
                </div>
            </div>
            <div className="flex items-end justify-between h-32 gap-4">
                {/* Bar 1 */}
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-2 group cursor-pointer">
                    <span className="text-white/60 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">25%</span>
                    <div className="w-full bg-surface-highlight rounded-t-sm relative h-1/4 group-hover:bg-surface-highlight/80 transition-all"></div>
                    <span className="text-white/40 text-[10px] font-medium uppercase tracking-wide">Barber</span>
                </div>
                {/* Bar 2 */}
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-2 group cursor-pointer">
                    <span className="text-white/60 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">35%</span>
                    <div className="w-full bg-surface-highlight rounded-t-sm relative h-[35%] group-hover:bg-surface-highlight/80 transition-all"></div>
                    <span className="text-white/40 text-[10px] font-medium uppercase tracking-wide">Stylist</span>
                </div>
                {/* Bar 3 (Active) */}
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-2 group cursor-pointer">
                    <span className="text-primary text-xs font-bold">40%</span>
                    <div className="w-full bg-primary rounded-t-sm relative h-[40%] shadow-[0_0_15px_rgba(242,185,13,0.3)]"></div>
                    <span className="text-primary text-[10px] font-bold uppercase tracking-wide">Designer</span>
                </div>
            </div>
        </motion.div>
    );
};
