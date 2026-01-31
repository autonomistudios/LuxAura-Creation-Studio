import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const BrandScanner = ({ onComplete, brandName, websiteUrl }: { onComplete: () => void; brandName: string; websiteUrl: string }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState(`Locating ${brandName} signal...`);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 40);

        // Simulated personalized status updates
        setTimeout(() => setStatus(`Scraping visual assets from ${new URL(websiteUrl).hostname}...`), 800);
        setTimeout(() => setStatus("Extracting Color Hex Codes..."), 1800);
        setTimeout(() => setStatus(`Synthesizing ${brandName} Aesthetic Model...`), 2800);
        setTimeout(() => {
            setStatus("DNA Synthesis Complete.");
            setTimeout(onComplete, 1000);
        }, 3800);

        return () => clearInterval(interval);
    }, [onComplete, brandName, websiteUrl]);

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="relative w-48 h-48 mb-8">
                {/* Rotating Scanner Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                />

                {/* Inner Pulse */}
                <motion.div
                    animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-4 rounded-full bg-primary/10 border border-primary/50 flex items-center justify-center backdrop-blur-sm"
                >
                    <span className="material-symbols-outlined text-4xl text-primary">fingerprint</span>
                </motion.div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 tracking-widest uppercase">Brand DNA Scanner</h3>
            <p className="text-primary text-sm font-mono mb-6 min-h-[1.5rem]">{status}</p>

            {/* Progress Bar */}
            <div className="w-full max-w-xs bg-gray-800 h-1 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-primary"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <p className="text-gray-500 text-xs mt-2 font-mono">{progress}%</p>
        </div>
    );
};
