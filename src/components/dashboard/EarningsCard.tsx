import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';

export const EarningsCard = () => {
    const [stats, setStats] = useState({
        totalValue: 0,
        growth: 0,
        label: 'vs last month'
    });

    useEffect(() => {
        const user = auth.currentUser;
        if (!user) return;

        const unsub = onSnapshot(doc(db, 'users', user.uid, 'stats', 'earnings'), (doc) => {
            if (doc.exists()) {
                setStats(doc.data() as any);
            }
        });

        return () => unsub();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-4 w-full rounded-xl bg-gradient-to-br from-surface-dark to-[#161616] border border-white/5 p-6 shadow-lg relative overflow-hidden group"
        >
            {/* Decorative background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="relative z-10 flex flex-col gap-1">
                <p className="text-white/60 text-sm font-medium uppercase tracking-wider">Total Global Earnings</p>
                <h2 className="text-primary text-4xl font-extrabold tracking-tight mt-2">
                    ${stats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-green-400 text-sm font-bold flex items-center">
                        <span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>
                        +{stats.growth}%
                    </span>
                    <span className="text-white/40 text-xs">{stats.label}</span>
                </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                    <p className="text-white text-lg font-bold">452</p>
                    <p className="text-white/50 text-xs">Active Agencies</p>
                </div>
                <div>
                    <p className="text-white text-lg font-bold">1,204</p>
                    <p className="text-white/50 text-xs">Subscribers</p>
                </div>
                <div className="h-8 w-px bg-white/10"></div>
                <button className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold hover:bg-primary/20 transition cursor-pointer">
                    View Report
                </button>
            </div>
        </motion.div>
    );
};
