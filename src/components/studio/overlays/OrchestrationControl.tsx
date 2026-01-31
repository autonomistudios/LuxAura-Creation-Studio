import { useState } from 'react';
import { generateCinematic } from '../../../lib/orchestration';
import type { CinematicOptions } from '../../../lib/orchestration';

interface OrchestrationControlProps {
    onMediaGenerated?: (url: string, type: 'Image' | 'Video') => void;
}

export const OrchestrationControl = ({ onMediaGenerated }: OrchestrationControlProps) => {
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async (type: 'Image' | 'Video') => {
        setIsGenerating(true);
        try {
            // Simulate context-aware prompt
            const options: CinematicOptions = {
                type,
                resolution: '4K',
                aspectRatio: '16:9',
                prompt: 'High-fashion editorial shot in zero-gravity obsidian void, liquid gold lighting'
            };

            const result = await generateCinematic(options);

            if (result.status === 'completed' && onMediaGenerated) {
                onMediaGenerated(result.url, type);
            }
        } catch (error) {
            console.error("Generation failed", error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex items-center justify-between bg-studio-panel backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3 pointer-events-auto">
            <div className="flex items-center gap-4">
                <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest opacity-40">Orchestration</span>
                    <span className="text-xs font-bold text-white">Empire Tier v2.4</span>
                </div>
                <div className="h-6 w-px bg-white/10"></div>
                <div className="flex flex-col text-primary">
                    <span className="text-[9px] uppercase tracking-widest opacity-60">Status</span>
                    <span className="text-xs font-bold">{isGenerating ? 'Rendering...' : 'Ready'}</span>
                </div>
            </div>
            <div className="flex gap-2">
                <button
                    onClick={() => handleGenerate('Video')}
                    disabled={isGenerating}
                    className="size-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/80 active:bg-white/20 hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    <span className="material-symbols-outlined">{isGenerating ? 'hourglass_empty' : 'videocam'}</span>
                </button>
                <button
                    onClick={() => handleGenerate('Image')}
                    disabled={isGenerating}
                    className="size-10 flex items-center justify-center rounded-xl bg-primary text-black shadow-[0_0_15px_rgba(212,175,55,0.3)] font-bold hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    <span className="material-symbols-outlined">{isGenerating ? 'hourglass_empty' : 'photo_camera'}</span>
                </button>
            </div>
        </div>
    );
};
