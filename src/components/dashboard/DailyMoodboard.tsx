
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';

// Mock images mapped to aesthetics for the "Unlimited Budget" demo
// In prod, these would be generated dynamically or fetched from a CMS
const MOODBOARD_ASSETS: Record<string, string[]> = {
    'liquid-noir': [
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80', // Abstract Liquid
        'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80', // Neon Noir
        'https://images.unsplash.com/photo-1536566482680-fca31930a0bd?w=400&q=80', // Dark Gloss
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80'  // Fashion Shadow
    ],
    'neo-minimalist': [
        'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400&q=80', // White Minimal
        'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80', // Clean Lines
        'https://images.unsplash.com/photo-1464979681236-e28a881ec380?w=400&q=80', // Soft Light
        'https://images.unsplash.com/photo-1510279770292-4b34de9f5c23?w=400&q=80'  // Organic
    ],
    'bio-lux': [
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80', // Forest Light
        'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80', // Plant Detail
        'https://images.unsplash.com/photo-1530968464165-7a1861faafb9?w=400&q=80', // Green Glow
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80'  // Nature Texture
    ],
    'royal-gold': [
        'https://images.unsplash.com/photo-1542601906990-b4d3fb7d5b43?w=400&q=80', // Gold Texture
        'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=400&q=80', // Velvet
        'https://images.unsplash.com/photo-1605218427306-add5422e3a62?w=400&q=80', // Luxury Interior
        'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80'  // Warm Light
    ]
};

const DEFAULT_ASSETS = MOODBOARD_ASSETS['liquid-noir'];

export const DailyMoodboard = () => {
    const [aesthetic, setAesthetic] = useState<string>('liquid-noir');
    const [images, setImages] = useState<string[]>(DEFAULT_ASSETS);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAesthetic = async () => {
            const user = auth.currentUser;
            if (user) {
                try {
                    const docRef = doc(db, 'users', user.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        if (data.aesthetic && MOODBOARD_ASSETS[data.aesthetic]) {
                            setAesthetic(data.aesthetic);
                            setImages(MOODBOARD_ASSETS[data.aesthetic]);
                        }
                    }
                } catch (err) {
                    console.error("Failed to load aesthetic:", err);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };
        fetchAesthetic();
    }, []);

    if (loading) return <div className="h-48 w-full bg-white/5 animate-pulse rounded-xl mt-4"></div>;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-4 w-full"
        >
            <div className="flex justify-between items-end mb-3 px-1">
                <div>
                    <h3 className="text-white font-bold text-lg leading-none">Daily Inspiration</h3>
                    <p className="text-primary text-xs uppercase tracking-widest font-medium mt-1 opacity-80">
                        {aesthetic.replace('-', ' ')}
                    </p>
                </div>
                <button className="text-[10px] bg-white/5 hover:bg-white/10 text-white/50 px-2 py-1 rounded transition-colors">
                    REFRESH
                </button>
            </div>

            {/* Masonry-style Grid - Simulated with Flex for stability */}
            <div className="grid grid-cols-4 gap-2 h-48">
                {/* Hero Image (Left) */}
                <motion.div
                    className="col-span-2 row-span-2 relative group overflow-hidden rounded-lg cursor-pointer"
                    whileHover={{ scale: 0.98 }}
                >
                    <img
                        src={images[0]}
                        alt="Moodboard Hero"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                    <div className="absolute bottom-2 left-2">
                        <span className="text-white text-xs font-bold drop-shadow-lg">Primary</span>
                    </div>
                </motion.div>

                {/* Secondary Stack (Right) */}
                <div className="col-span-2 grid grid-rows-2 gap-2">
                    <motion.div
                        className="relative group overflow-hidden rounded-lg cursor-pointer"
                        whileHover={{ scale: 0.98 }}
                    >
                        <img
                            src={images[1]}
                            alt="Texture"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute bottom-1 left-2">
                            <span className="text-white/80 text-[10px] font-medium drop-shadow-md">Texture</span>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-2">
                        <motion.div
                            className="relative group overflow-hidden rounded-lg cursor-pointer"
                            whileHover={{ scale: 0.98 }}
                        >
                            <img
                                src={images[2]}
                                alt="Detail"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </motion.div>
                        <motion.div
                            className="relative group overflow-hidden rounded-lg cursor-pointer"
                            whileHover={{ scale: 0.98 }}
                        >
                            <img
                                src={images[3]}
                                alt="Lighting"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Overlay Count */}
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-bold">+12</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
