import { useState, useEffect } from 'react';

export default function VoiceConcierge() {
    const [isListening, setIsListening] = useState(false);

    const [response, setResponse] = useState<string>('');

    // Simulate occasional voice interaction
    useEffect(() => {
        const interval = setInterval(() => {
            const random = Math.random();
            if (random > 0.95 && !isListening) {
                // Simulate "LuxAura" wake word detection or system proactive message
                setResponse("Ready for transmutation.");
                setTimeout(() => setResponse(''), 3000);
            }
        }, 5000);
        return () => clearInterval(interval);
    }, [isListening]);

    return (
        <div className="flex items-center gap-4 bg-black/60 backdrop-blur-md rounded-full px-6 py-2 border border-white/10 pointer-events-auto">
            <div className={`relative flex items-center justify-center size-8 rounded-full border border-primary/30 transition-all duration-500 ${isListening ? 'bg-primary/20 scale-110' : 'bg-transparent'}`}>
                <span className="material-symbols-outlined text-primary text-lg">graphic_eq</span>
                {isListening && (
                    <span className="absolute inset-0 rounded-full border border-primary animate-ping"></span>
                )}
            </div>

            <div className="flex flex-col">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none">LuxAura Voice</span>
                <span className="text-xs text-white/80 h-4 overflow-hidden whitespace-nowrap min-w-[200px]">
                    {response || (isListening ? "Listening..." : "Concierge Active")}
                </span>
            </div>

            <button
                onClick={() => setIsListening(!isListening)}
                className="ml-2 text-white/40 hover:text-white transition-colors"
            >
                <span className="material-symbols-outlined text-lg">{isListening ? 'mic' : 'mic_off'}</span>
            </button>
        </div>
    );
}
