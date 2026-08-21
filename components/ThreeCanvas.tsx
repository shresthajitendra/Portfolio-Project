"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import Avatar3D from "./Avatar3D";
import Laptop3D from "./Laptop3D";

interface ThreeCanvasProps {
  isLoading: boolean;
}

export default function ThreeCanvas({ isLoading }: ThreeCanvasProps) {
  return (
    <div className="w-full h-full relative min-h-[400px] md:min-h-[550px]">
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false }}
        performance={{ min: 0.5 }}
        className="w-full h-full"
      >
        {/* Cinematic Lighting System */}
        <ambientLight intensity={0.25} />
        
        {/* Cyan Futuristic Key Light */}
        <directionalLight
          position={[5, 3, 5]}
          intensity={1.2}
          color="#00f0ff"
        />

        {/* Gold Luxury Fill Light */}
        <directionalLight
          position={[-5, -3, 2]}
          intensity={0.8}
          color="#d4af37"
        />

        {/* Purple Back Light for silhouette glow */}
        <pointLight
          position={[0, 4, -4]}
          intensity={1.8}
          color="#8a2be2"
          distance={15}
        />

        {/* Depth Fog */}
        <fog attach="fog" args={["#030303", 5, 20]} />

        <Suspense fallback={null}>
          {!isLoading && (
            <group>
              {/* Central Holographic Avatar */}
              <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
                <Avatar3D />
              </Float>

              {/* Floating Code Laptop */}
              <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.5} floatingRange={[0.2, 0.4]}>
                <group position={[1.8, -0.6, 0.8]} scale={0.7} rotation={[0.2, -0.4, 0.1]}>
                  <Laptop3D />
                </group>
              </Float>
            </group>
          )}
        </Suspense>

        {/* Subtle camera adjustment control, disabled zoom to keep the layout pixel-perfect */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 2 - 0.3}
          maxAzimuthAngle={0.25}
          minAzimuthAngle={-0.25}
        />
      </Canvas>
    </div>
  );
}
