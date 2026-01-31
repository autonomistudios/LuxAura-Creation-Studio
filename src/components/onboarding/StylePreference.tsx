import { motion } from 'framer-motion';

interface StyleOption {
    id: string;
    label: string;
    description: string;
    color: string;
}

const styles: StyleOption[] = [
    { id: 'liquid-noir', label: 'Liquid Noir', description: 'High contrast, moody, elegant shadows.', color: '#0a0a0a' },
    { id: 'neo-minimalist', label: 'Neo Minimalist', description: 'Clean lines, negative space, soft light.', color: '#f5f5f5' },
    { id: 'royal-gold', label: 'Royal Gold', description: 'Opulent textures, warm metallic hues.', color: '#d4af37' },
    { id: 'bio-lux', label: 'Bio Lux', description: 'Natural textures, bioluminescent, earthy.', color: '#8d6e63' },
];

export const StylePreference = ({ onSelect }: { onSelect: (styleId: string) => void }) => {
    return (
        <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2 text-center">Select Aesthetic</h3>
            <p className="text-gray-400 text-sm text-center mb-6">Choose visual foundation for your brand.</p>

            <div className="grid grid-cols-1 gap-4">
                {styles.map((style) => (
                    <motion.button
                        key={style.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelect(style.id)}
                        className="relative z-20 cursor-pointer overflow-hidden rounded-lg p-4 border border-white/10 text-left bg-surface-dark group hover:border-primary/50 transition-all shadow-sm"
                    >
                        <div className="absolute right-0 top-0 h-full w-1" style={{ backgroundColor: style.color }}></div>
                        <h4 className="text-white font-bold tracking-wide group-hover:text-primary transition-colors">{style.label}</h4>
                        <p className="text-gray-500 text-xs mt-1 font-light">{style.description}</p>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};
