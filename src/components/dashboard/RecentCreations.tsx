import { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useNavigate } from 'react-router-dom';

interface Generation {
    id: string;
    type: 'Image' | 'Video';
    prompt: string;
    url: string;
    timestamp: any;
    status: string;
}

export const RecentCreations = () => {
    const [creations, setCreations] = useState<Generation[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Query the last 5 generations
        const q = query(
            collection(db, 'generations'),
            orderBy('timestamp', 'desc'),
            limit(5)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Generation[];
            setCreations(data);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="rounded-2xl border border-white/10 bg-surface-dark p-6">
            <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Recent Creations</h3>
                <button
                    onClick={() => navigate('/studio')}
                    className="text-xs text-primary hover:text-white transition-colors uppercase tracking-widest font-bold"
                >
                    Create New
                </button>
            </div>

            <div className="space-y-4">
                {loading ? (
                    // Skeleton Loader
                    Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5 animate-pulse">
                            <div className="h-12 w-12 rounded bg-white/10 flex-shrink-0"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-20 bg-white/10 rounded"></div>
                                <div className="h-2 w-32 bg-white/10 rounded"></div>
                            </div>
                        </div>
                    ))
                ) : creations.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 text-sm italic">
                        No creations yet. Start orchestrating.
                    </div>
                ) : (
                    creations.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 transition-all group hover:bg-white/10 cursor-pointer">
                            <div className="h-12 w-12 rounded overflow-hidden bg-black relative flex-shrink-0 border border-white/10">
                                {item.type === 'Video' ? (
                                    <video src={item.url} className="h-full w-full object-cover" loop muted autoPlay />
                                ) : (
                                    <img src={item.url} alt="Creation" className="h-full w-full object-cover" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-medium truncate group-hover:text-primary transition-colors">{item.type} Generation</p>
                                <p className="text-gray-500 text-xs truncate font-mono">"{item.prompt}"</p>
                            </div>
                            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-primary text-sm">
                                    open_in_new
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
