import { useState } from 'react';
import VolumetricStage from '../components/studio/VolumetricStage';
import { StudioHeader } from '../components/studio/overlays/StudioHeader';
import { PhysicsPanel } from '../components/studio/overlays/PhysicsPanel';
import { EngineLogPanel } from '../components/studio/overlays/EngineLogPanel';
import { OrchestrationControl } from '../components/studio/overlays/OrchestrationControl';
import { LuxAuraConcierge } from '../components/studio/LuxAuraConcierge';

import { generateCinematic } from '../lib/orchestration';

const Studio = () => {
  const [zeroG, setZeroG] = useState(false);
  const [windVelocity, setWindVelocity] = useState(4.2);
  const [generatedMedia, setGeneratedMedia] = useState<{ url: string, type: 'Image' | 'Video' } | null>(null);

  const handleMediaGenerated = (url: string, type: 'Image' | 'Video') => {
    setGeneratedMedia({ url, type });
    console.log(`Generated ${type}: ${url}`);
  };

  // Handlers for Concierge-driven generation
  const handleConciergeGenerate = async (prompt: string) => {
    // Concierge defaults to Video for maximum "Wow"
    const result = await generateCinematic({
      type: 'Video',
      resolution: '4K',
      aspectRatio: '16:9',
      prompt: prompt
    });
    handleMediaGenerated(result.url, 'Video');
  };

  return (
    <div className="bg-background-deep font-display text-white antialiased h-screen overflow-hidden relative">
      <StudioHeader />

      <main className="relative h-full w-full bg-black overflow-hidden">
        {/* 3D Volumetric Stage */}
        <div className="absolute inset-0 z-0">
          <VolumetricStage zeroG={zeroG} windVelocity={windVelocity} />
        </div>

        {/* Generated Media Preview Overlay (Simple implementation) */}
        {generatedMedia && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 p-2 bg-black/50 backdrop-blur-md rounded-xl border border-primary/30">
            <div className="relative group">
              {generatedMedia.type === 'Video' ? (
                <video src={generatedMedia.url} className="w-96 rounded-lg shadow-2xl" controls autoPlay loop />
              ) : (
                <img src={generatedMedia.url} className="w-96 rounded-lg shadow-2xl" alt="Generated Output" />
              )}
              <button
                onClick={() => setGeneratedMedia(null)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full size-6 flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <span className="material-symbols-outlined text-xs">close</span>
              </button>
            </div>
          </div>
        )}

        {/* UI Overlay */}
        <div className="absolute inset-0 z-10 p-4 pointer-events-none flex flex-col justify-end gap-4 pb-12">
          <div className="flex items-end justify-between w-full gap-4">
            <PhysicsPanel
              zeroG={zeroG}
              setZeroG={setZeroG}
              windVelocity={windVelocity}
              setWindVelocity={setWindVelocity}
            />
            <EngineLogPanel zeroG={zeroG} />
          </div>

          <OrchestrationControl onMediaGenerated={handleMediaGenerated} />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-8 bg-black pointer-events-none">
        <div className="mx-auto mt-4 h-1 w-32 rounded-full bg-white/20"></div>
      </div>

      <LuxAuraConcierge onGenerate={handleConciergeGenerate} />
    </div>
  );
};

export default Studio;
