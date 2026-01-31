
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { PromptArchitect } from '../../lib/agent/PromptArchitect';
import * as THREE from 'three';

// Types for the simulation
interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

const SingularityOrb = ({ isListening }: { isListening: boolean }) => {
    const materialRef = useRef<any>(null!);

    useFrame(() => {
        if (!materialRef.current) return;

        // Target values based on state
        const targetDistort = isListening ? 0.6 : 0.3;
        const targetSpeed = isListening ? 8 : 2;
        const targetColor = isListening ? new THREE.Color('#f2b90d') : new THREE.Color('#50c878');

        // Lerp to targets for smooth transition
        materialRef.current.distort = THREE.MathUtils.lerp(materialRef.current.distort, targetDistort, 0.05);
        materialRef.current.speed = THREE.MathUtils.lerp(materialRef.current.speed, targetSpeed, 0.05);
        materialRef.current.color.lerp(targetColor, 0.05);
    });

    return (
        <Sphere args={[1, 64, 64]} scale={1.2}>
            <MeshDistortMaterial
                ref={materialRef}
                color="#50c878"
                envMapIntensity={0.4}
                clearcoat={1}
                clearcoatRoughness={0}
                metalness={0.5}
            />
        </Sphere>
    );
};

export const LuxAuraConcierge = ({ onGenerate }: { onGenerate?: (prompt: string) => void }) => {
    const [isActive, setIsActive] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
    const [messages, setMessages] = useState<Message[]>([]);

    // Initial greeting
    useEffect(() => {
        if (isActive && messages.length === 0) {
            simulateAssistantResponse("Greetings. I am LuxAura. Your creative directives are my command. How shall we reshape reality today?");
        }
    }, [isActive]);

    const handleToggle = () => {
        if (!isActive) {
            setIsActive(true);
            setConnectionStatus('connecting');
            setTimeout(() => setConnectionStatus('connected'), 1500);
        } else {
            setIsActive(false);
            setConnectionStatus('disconnected');
            setIsListening(false);
        }
    };

    const simulateAssistantResponse = (text: string) => {
        const msg: Message = {
            id: Date.now().toString(),
            role: 'assistant',
            content: text,
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, msg]);

        // Use browser speech as fallback
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes('Google') && v.name.includes('Female')) || voices[0];
            utterance.voice = preferredVoice;
            utterance.pitch = 0.9;
            utterance.rate = 0.95;
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleMicClick = () => {
        if (!isListening) {
            setIsListening(true);

            // Simulate listening delay + Agent Orchestration
            setTimeout(async () => {
                setIsListening(false);

                const mockInput = "Create a futuristic evening gown";
                simulateAssistantResponse(`I heard: "${mockInput}". Orchestrating enhancement...`);

                const { refinedPrompt, reasoning } = await PromptArchitect.enhance(mockInput, {
                    name: "User Brand",
                    aesthetic: "liquid-noir"
                });

                const responses = [
                    `Directives received. ${reasoning}`,
                    `Optimizing prompt: ${refinedPrompt}`,
                    "Accessing the Veo 3.1 pipeline with your brand vectors."
                ];

                let delay = 0;
                responses.forEach((res, index) => {
                    setTimeout(() => {
                        simulateAssistantResponse(res);
                        // Trigger generation on the final specific response
                        if (index === 2 && onGenerate) {
                            setTimeout(() => onGenerate(refinedPrompt), 1000);
                        }
                    }, delay);
                    delay += 2500;
                });
            }, 2000);
        }
    };

    return (
        <>
            {/* Minimized Orb / Toggle */}
            <motion.div
                className="fixed bottom-8 right-8 z-50 flex items-end gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="relative group">
                    <button
                        onClick={handleToggle}
                        className={`relative z-10 size-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 border border-white/10 overflow-hidden ${isActive ? 'bg-black' : 'bg-background-dark/90 hover:scale-105'}`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-tr from-[#50c878]/20 via-transparent to-[#f2b90d]/20 transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>

                        {isActive ? (
                            <span className="material-symbols-outlined text-[#50c878] text-3xl animate-pulse">check_circle</span>
                        ) : (
                            <div className="flex items-center justify-center size-full">
                                <span className="material-symbols-outlined text-white text-2xl drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">temp_preferences_custom</span>
                            </div>
                        )}
                    </button>
                    <div className={`absolute inset-0 rounded-full border border-[#50c878] ${isActive ? 'animate-ping opacity-20' : 'opacity-0'}`}></div>
                </div>
            </motion.div>

            {/* Main Concierge Interface */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 20, y: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, x: 20, y: 20 }}
                        className="fixed bottom-28 right-8 z-40 w-[380px] bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col font-display"
                    >
                        {/* Status Header */}
                        <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-white/5">
                            <div className="flex items-center gap-2">
                                <div className={`size-2 rounded-full ${connectionStatus === 'connected' ? 'bg-[#50c878] shadow-[0_0_8px_#50c878]' : 'bg-yellow-500 animate-pulse'}`}></div>
                                <span className="text-xs font-bold tracking-widest text-white/90 uppercase">LuxAura Live</span>
                            </div>
                            <span className="text-[10px] text-white/40 font-mono">VEO-3.1-Connected</span>
                        </div>

                        {/* 3D Visualizer Area (The Singularity) */}
                        <div className="h-40 bg-gradient-to-b from-black/50 to-transparent relative flex items-center justify-center border-b border-white/5 overflow-hidden">
                            <div className="absolute inset-0 z-0 opacity-50 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#50c878]/20 via-transparent to-transparent"></div>
                            <Canvas camera={{ position: [0, 0, 3], fov: 45 }} className="!h-full !w-full z-10">
                                <ambientLight intensity={0.5} />
                                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#50c878" />
                                <pointLight position={[-10, -10, -10]} intensity={2} color="#f2b90d" />
                                <Float speed={4} rotationIntensity={1} floatIntensity={1}>
                                    <SingularityOrb isListening={isListening} />
                                </Float>
                            </Canvas>
                            <div className="absolute top-2 right-2 text-[10px] font-mono text-primary/50 z-20">NEURAL_LINK_ACTIVE</div>
                        </div>

                        {/* Chat History */}
                        <div className="h-[300px] overflow-y-auto p-4 flex flex-col gap-4 scroll-smooth">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${msg.role === 'user'
                                        ? 'bg-white/10 text-white rounded-br-none'
                                        : 'bg-[#50c878]/10 text-primary border border-[#50c878]/20 rounded-bl-none'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </motion.div>
                            ))}
                            {isListening && (
                                <div className="flex justify-start">
                                    <div className="flex gap-1 items-center bg-white/5 p-3 rounded-lg rounded-bl-none">
                                        <span className="size-1.5 bg-white/50 rounded-full animate-bounce"></span>
                                        <span className="size-1.5 bg-white/50 rounded-full animate-bounce delay-75"></span>
                                        <span className="size-1.5 bg-white/50 rounded-full animate-bounce delay-150"></span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white/5 border-t border-white/10 flex items-center gap-3">
                            <button
                                onMouseDown={handleMicClick}
                                className={`size-12 rounded-full flex items-center justify-center transition-all ${isListening
                                    ? 'bg-red-500/20 text-red-500 border border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                                    : 'bg-white/10 text-white border border-white/10 hover:bg-white/20'
                                    }`}
                            >
                                <span className="material-symbols-outlined">{isListening ? 'mic_off' : 'mic'}</span>
                            </button>
                            <input
                                type="text"
                                placeholder="Command the construct..."
                                className="flex-1 bg-transparent border-none text-white placeholder:text-white/20 focus:ring-0 text-sm font-light"
                            />
                            <button className="text-[#50c878] hover:text-white transition-colors">
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
