"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function StarsField() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate star field vertices
  const [positions, sizes] = useMemo(() => {
    const count = 2500;
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Standard distribution in spherical coordinates for depth
      const radius = 10 + Math.random() * 80;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      // Varied star sizing
      sz[i] = Math.random() * 2.5 + 0.5;
    }
    return [pos, sz];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    // Slow rotational drift
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.005;

    // Slight parallax react to mouse coordinates
    const targetX = state.pointer.x * 1.5;
    const targetY = state.pointer.y * 1.5;
    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.05;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#ffffff"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function SpaceBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden bg-black">
      {/* Immersive CSS Nebula Background Gradients */}
      <div className="absolute inset-0 bg-radial-[circle_at_top_right] from-purple-900/15 via-black to-black pointer-events-none" />
      <div className="absolute inset-0 bg-radial-[circle_at_bottom_left] from-cyan-900/10 via-black to-black pointer-events-none opacity-80" />
      
      {/* Radial overlay to blend with absolute center dark colors */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000_100%)] pointer-events-none" />

      {/* WebGL Stars Canvas */}
      <div className="absolute inset-0 w-full h-full opacity-65">
        <Canvas camera={{ position: [0, 0, 30], fov: 60 }} gl={{ antialias: false }}>
          <StarsField />
        </Canvas>
      </div>
    </div>
  );
}
