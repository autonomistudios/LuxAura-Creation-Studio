import { motion } from 'framer-motion';

export const AnalyticsOverview = () => {
    return (
        <>
            <div className="mt-8 mb-4 flex items-center justify-between">
                <h3 className="text-white text-xl font-bold tracking-tight">Analytics Overview</h3>
                <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors cursor-pointer">Export</button>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-xl bg-surface-dark border border-white/5 p-5 mb-4"
            >
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-white font-bold text-base">Credit Consumption</p>
                        <p className="text-white/40 text-xs">Standard vs 4K Print Usage</p>
                    </div>
                    <span className="material-symbols-outlined text-white/20">pie_chart</span>
                </div>
                <div className="flex items-center gap-6">
                    {/* Donut Chart Representation */}
                    <div className="relative size-24 shrink-0">
                        <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                            {/* Background Circle */}
                            <path className="text-white/10" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                            {/* 4K Print Segment (85%) */}
                            <path className="text-primary drop-shadow-[0_0_8px_rgba(242,185,13,0.3)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="85, 100" strokeWidth="3"></path>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-white font-bold text-sm">85%</span>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center gap-3">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(242,185,13,0.5)]"></span>
                                <span className="text-white text-sm">4K Print</span>
                            </div>
                            <span className="text-white font-bold text-sm">4,200</span>
                        </div>
                        <div className="w-full h-px bg-white/5"></div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-white/20"></span>
                                <span className="text-white/60 text-sm">Standard</span>
                            </div>
                            <span className="text-white/60 font-medium text-sm">840</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};
