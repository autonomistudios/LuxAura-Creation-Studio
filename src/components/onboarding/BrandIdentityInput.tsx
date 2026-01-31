import { useState } from 'react';
import { motion } from 'framer-motion';

interface BrandIdentityInputProps {
    onComplete: (data: { brandName: string; websiteUrl: string }) => void;
}

export const BrandIdentityInput = ({ onComplete }: BrandIdentityInputProps) => {
    const [brandName, setBrandName] = useState('');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [isValidating, setIsValidating] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!brandName || !websiteUrl) return;

        setIsValidating(true);
        // Simulate validation/connection delay for effect
        setTimeout(() => {
            onComplete({ brandName, websiteUrl });
        }, 1500);
    };

    return (
        <div className="flex flex-col h-full px-6 pt-8 pb-8">
            <div className="text-center mb-8">
                <h3 className="text-2xl font-light text-white mb-2">Brand Origin</h3>
                <p className="text-white/40 text-sm font-light">
                    Connect your digital presence. We will extract your visual DNA.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1">
                <div className="space-y-6">
                    <div className="group">
                        <label className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block ml-4">Brand Name</label>
                        <div className="flex w-full items-center rounded-full overflow-hidden border border-white/10 bg-white/5 focus-within:border-primary/50 focus-within:bg-white/10 transition-all h-16">
                            <input
                                type="text"
                                value={brandName}
                                onChange={(e) => setBrandName(e.target.value)}
                                className="flex-1 bg-transparent text-white border-none focus:ring-0 px-6 text-lg placeholder:text-white/20"
                                placeholder="e.g. Vogue Noir"
                                required
                            />
                            <div className="pr-6 text-white/30">
                                <span className="material-symbols-outlined">badge</span>
                            </div>
                        </div>
                    </div>

                    <div className="group">
                        <label className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block ml-4">Website URL</label>
                        <div className="flex w-full items-center rounded-full overflow-hidden border border-white/10 bg-white/5 focus-within:border-primary/50 focus-within:bg-white/10 transition-all h-16">
                            <input
                                type="url"
                                value={websiteUrl}
                                onChange={(e) => setWebsiteUrl(e.target.value)}
                                className="flex-1 bg-transparent text-white border-none focus:ring-0 px-6 text-lg placeholder:text-white/20"
                                placeholder="https://..."
                                required
                            />
                            <div className="pr-6 text-white/30">
                                <span className="material-symbols-outlined">link</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-auto">
                    <button
                        type="submit"
                        disabled={isValidating || !brandName || !websiteUrl}
                        className="w-full h-14 rounded-full bg-primary hover:bg-[#d9a50b] disabled:opacity-50 disabled:cursor-not-allowed text-background-dark font-bold text-lg tracking-wide transition-all shadow-[0_0_20px_rgba(242,185,13,0.2)] hover:shadow-[0_0_30px_rgba(242,185,13,0.4)] flex items-center justify-center gap-2 relative overflow-hidden"
                    >
                        {isValidating ? (
                            <motion.div
                                className="flex items-center gap-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <span className="animate-spin material-symbols-outlined text-xl">sync</span>
                                <span>Establishing Neural Link...</span>
                            </motion.div>
                        ) : (
                            <>
                                Initialize Calibration
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </>
                        )}
                    </button>
                    {isValidating && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center text-xs text-primary mt-4 font-mono"
                        >
                            Pinging {new URL(websiteUrl || 'http://localhost').hostname}...
                        </motion.p>
                    )}
                </div>
            </form>
        </div>
    );
};
