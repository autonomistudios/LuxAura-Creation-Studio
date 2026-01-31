
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Stars, Sparkles, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// --- CUSTOM SHADER MATERIAL FOR "LIQUID AURA" ---
const LiquidShaderMaterial = {
    uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#50c878') },
        uSecondaryColor: { value: new THREE.Color('#000000') }
    },
    vertexShader: `
      varying vec2 vUv;
      varying float vElevation;
      uniform float uTime;
      
      void main() {
        vUv = uv;
        
        vec4 modelPosition = modelMatrix * vec4(position, 1.0);
        
        float elevation = sin(modelPosition.x * 3.0 + uTime) * sin(modelPosition.z * 1.5 + uTime) * 0.2;
        modelPosition.y += elevation;
        
        vElevation = elevation;
        
        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectionPosition = projectionMatrix * viewPosition;
        
        gl_Position = projectionPosition;
        gl_PointSize = 4.0; 
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uSecondaryColor;
      varying float vElevation;
      
      void main() {
        float mixStrength = (vElevation + 0.2) * 2.0;
        vec3 color = mix(uSecondaryColor, uColor, mixStrength);
        gl_FragColor = vec4(color, 0.8);
      }
    `
};

interface VolumetricStageProps {
    zeroG: boolean;
    windVelocity: number;
}

const DigitalDNA = ({ zeroG, windVelocity }: { zeroG: boolean; windVelocity: number }) => {
    const pointsRef = useRef<THREE.Points>(null!);
    const shaderRef = useRef<THREE.ShaderMaterial>(null!);

    // Generate particles for a double helix shape
    const particles = useMemo(() => {
        const temp = [];
        const count = 4000; // Increased density
        const radius = 1.2;
        const height = 5;

        for (let i = 0; i < count; i++) {
            const t = i / count;
            const angle = t * Math.PI * 20;

            const x1 = Math.cos(angle) * (radius - (1 - t) * 0.5); // Tapering
            const z1 = Math.sin(angle) * (radius - (1 - t) * 0.5);
            const y1 = (t - 0.5) * height;

            const x2 = Math.cos(angle + Math.PI) * (radius - (1 - t) * 0.5);
            const z2 = Math.sin(angle + Math.PI) * (radius - (1 - t) * 0.5);
            const y2 = (t - 0.5) * height;

            // Add some "volumetric noise" points
            const isHelix = Math.random() > 0.15;
            const x = isHelix ? (i % 2 === 0 ? x1 : x2) : (Math.random() - 0.5) * 5;
            const y = isHelix ? (i % 2 === 0 ? y1 : y2) : (Math.random() - 0.5) * 6;
            const z = isHelix ? (i % 2 === 0 ? z1 : z2) : (Math.random() - 0.5) * 5;

            // Add some jitter
            temp.push(x + (Math.random() - 0.5) * 0.1, y + (Math.random() - 0.5) * 0.1, z + (Math.random() - 0.5) * 0.1);
        }
        return new Float32Array(temp);
    }, []);

    useFrame((state) => {
        if (!pointsRef.current) return;

        const time = state.clock.elapsedTime;

        // ANIMATE SHADER
        if (shaderRef.current) {
            shaderRef.current.uniforms.uTime.value = time;
        }

        // Base Rotation
        pointsRef.current.rotation.y = time * 0.15;

        // Physics: Wind (Skew/Drift) + Liquid Turbulence
        if (windVelocity > 0) {
            pointsRef.current.rotation.z = Math.sin(time * 0.5) * 0.15 * (windVelocity * 0.5);
            pointsRef.current.rotation.x = Math.cos(time * 0.3) * 0.05 * (windVelocity * 0.3);
        } else {
            pointsRef.current.rotation.z *= 0.98;
            pointsRef.current.rotation.x *= 0.98;
        }

        // Physics: Zero-G (Expansion/Breathing)
        if (zeroG) {
            const scale = 1 + Math.sin(time) * 0.2;
            pointsRef.current.scale.set(scale, scale, scale);
        } else {
            // Smooth return to normal
            pointsRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                    args={[particles, 3]}
                />
            </bufferGeometry>
            {/* Using Custom Shader for "Liquid" look on points */}
            <shaderMaterial
                ref={shaderRef}
                transparent={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexShader={LiquidShaderMaterial.vertexShader}
                fragmentShader={LiquidShaderMaterial.fragmentShader}
                uniforms={LiquidShaderMaterial.uniforms}
            />
        </points>
    );
};

export default function VolumetricStage({ zeroG, windVelocity }: VolumetricStageProps) {
    return (
        <div className="w-full h-full absolute inset-0 bg-black">
            <Canvas shadows gl={{ antialias: true, toneMapping: THREE.ReinhardToneMapping, toneMappingExposure: 1.5 }} className="bg-[#050505]">
                <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={45} />

                {/* Environment - CinematicStudio Lighting */}
                <fog attach="fog" args={['#050505', 5, 20]} />
                <Environment preset="city" />

                {/* Main Lights */}
                <ambientLight intensity={0.1} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} castShadow shadow-mapSize={[2048, 2048]} color="#50c878" />
                <pointLight position={[-10, -10, -10]} intensity={5} color="#4a90e2" />

                {/* Particle System Stage */}
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <DigitalDNA zeroG={zeroG} windVelocity={windVelocity} />
                </Float>

                {/* Atmosphere - Depth & Grain */}
                <Stars radius={150} depth={50} count={7000} factor={4} saturation={0} fade speed={1.5} />
                <Sparkles count={100} scale={8} size={3} speed={0.4} opacity={0.4} noise={0.5} color="#ffffff" />

                {/* Floor Reflection for grounding */}
                <ContactShadows resolution={1024} scale={10} blur={2.5} opacity={0.5} far={10} color="#000000" />

                {/* Controls */}
                <OrbitControls
                    enableZoom={true}
                    maxDistance={15}
                    minDistance={3}
                    autoRotate
                    autoRotateSpeed={0.8}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 1.5}
                />
            </Canvas>
        </div>
    );
}
