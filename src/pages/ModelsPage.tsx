import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { collection, query, getDocs } from 'firebase/firestore';
// import { db } from '../lib/firebase';
import { BottomNavigation } from '../components/dashboard/BottomNavigation';
import { TopPersonas } from '../components/dashboard/TopPersonas';



const ModelsPage = () => {
    const navigate = useNavigate();
    // const [models, setModels] = useState<Model[]>([]);
    // const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch models logic simulated for now, similar to TopPersonas but full roster
        // Real implementation would fetch collection(db, 'users', uid, 'roster')
        // For now, we reuse the TopPersonas visual logic but expanded
        // setLoading(false);
    }, []);

    return (
        <div className="min-h-screen bg-background-dark text-white font-display pb-24">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-background-dark/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <h1 className="text-xl font-bold tracking-widest uppercase">My Models</h1>
                <button
                    onClick={() => navigate('/studio')}
                    className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold hover:bg-primary hover:text-black transition-all"
                >
                    <span className="material-symbols-outlined text-sm">add</span>
                    NEW MODEL
                </button>
            </header>

            <main className="p-6">
                <div className="mb-8">
                    <h2 className="text-3xl font-light mb-2">Agency Roster</h2>
                    <p className="text-gray-400 text-sm">Manage your digital talent and training pipelines.</p>
                </div>

                {/* Reusing TopPersonas as the "All Models" view for now since it connects to live data */}
                <TopPersonas />

                <div className="mt-8 p-6 rounded-xl border border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center text-center gap-4 hover:border-primary/30 transition-colors cursor-pointer" onClick={() => navigate('/studio')}>
                    <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center">
                        <span className="material-symbols-outlined text-3xl text-primary">person_add</span>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Scout New Talent</h3>
                        <p className="text-sm text-gray-500 max-w-xs mx-auto mt-1">
                            Launch the Studio to generate new personas from raw inputs.
                        </p>
                    </div>
                </div>
            </main>

            <BottomNavigation />
        </div>
    );
};

export default ModelsPage;
