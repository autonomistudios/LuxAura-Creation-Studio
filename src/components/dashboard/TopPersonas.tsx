import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import type { Persona } from '../../lib/personas';

export const TopPersonas = () => {
    const [roster, setRoster] = useState<Persona[]>([]);

    useEffect(() => {
        const user = auth.currentUser;
        if (!user) return;

        const unsub = onSnapshot(collection(db, 'users', user.uid, 'roster'), (snapshot) => {
            const loadedPersonas = snapshot.docs.map(doc => doc.data() as Persona);
            setRoster(loadedPersonas);
        });

        return () => unsub();
    }, []);

    // Fallback if roster is loading
    const displayList = roster.length > 0 ? roster : [];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl bg-surface-dark border border-white/5 p-5 mb-4"
        >
            <div className="flex justify-between items-end mb-5">
                <div>
                    <p className="text-white font-bold text-base">Top Booking Personas</p>
                    <p className="text-white/40 text-xs">Ranking by popularity</p>
                </div>
                <button className="text-xs text-primary font-bold bg-primary/10 px-2 py-1 rounded hover:bg-primary/20 transition cursor-pointer">
                    Roster: {roster.length}
                </button>
            </div>
            <div className="flex flex-col gap-4">
                {displayList.slice(0, 3).map((persona, index) => (
                    <div key={persona.id}>
                        <div className="flex items-center gap-4">
                            <div className={`flex items-center justify-center font-bold text-sm w-4 ${index === 0 ? 'text-primary' : 'text-white/50'}`}>{index + 1}</div>
                            <div className="relative size-10 rounded-full overflow-hidden bg-white/10 border border-white/5">
                                <div className="w-full h-full bg-surface-highlight flex items-center justify-center text-[10px] text-white/40">
                                    {persona.id.slice(-2)}
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="text-white text-sm font-bold">{persona.name}</p>
                                <p className="text-white/40 text-xs">{persona.specialism} • {persona.tier}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-text-gold text-sm font-bold">{persona.availability}%</p>
                                <p className="text-white/40 text-[10px]">Avail.</p>
                            </div>
                        </div>
                        {index < 2 && <div className="w-full h-px bg-white/5 my-2"></div>}
                    </div>
                ))}
            </div>
        </motion.div>
    );
};
