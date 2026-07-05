"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Avatar3D() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  // Generate particle coordinate arrays for the holographic core
  const [positions, colors] = useMemo(() => {
    const count = 1200;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const colorCyan = new THREE.Color("#00f0ff");
    const colorPurple = new THREE.Color("#8a2be2");

    for (let i = 0; i < count; i++) {
      // Shape particles into a stylized human torso + head cloud
      const isHead = Math.random() > 0.4;
      
      if (isHead) {
        // Spherical distribution at the top (head)
        const radius = 0.5 + Math.random() * 0.15;
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        
        pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = 0.8 + radius * Math.sin(phi) * Math.sin(theta); // Shifted up
        pos[i * 3 + 2] = radius * Math.cos(phi);
      } else {
        // Conical/elliptical distribution below (torso)
        const height = Math.random() * 1.5 - 1.0; // from -1.0 to 0.5
        const width = 0.6 * (1.0 - (height + 1.0) / 2.0) + 0.1; // wider at bottom
        const angle = Math.random() * Math.PI * 2;
        
        pos[i * 3] = Math.cos(angle) * width * Math.random();
        pos[i * 3 + 1] = height;
        pos[i * 3 + 2] = Math.sin(angle) * width * Math.random();
      }

      // Interpolate colors between cyan and purple based on height
      const mixRatio = (pos[i * 3 + 1] + 1) / 2.3; // range 0 to 1
      const mixedColor = new THREE.Color().lerpColors(colorPurple, colorCyan, mixRatio);
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }

    return [pos, cols];
  }, []);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    // 1. Soft breathing animation (modulate scale of group)
    if (groupRef.current) {
      const breathing = Math.sin(elapsed * 1.8) * 0.03 + 1.0;
      groupRef.current.scale.set(breathing, breathing, breathing);

      // Slow overall rotation
      groupRef.current.rotation.y = elapsed * 0.15;

      // Mouse interactive tilt
      const targetX = state.pointer.x * 0.25;
      const targetY = state.pointer.y * 0.2;
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
    }

    // 2. Rotate core mesh inside particles
    if (coreRef.current) {
      coreRef.current.rotation.y = -elapsed * 0.4;
      coreRef.current.rotation.z = elapsed * 0.2;
    }

    // 3. Counter-rotate the outer holographic rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = elapsed * 0.5;
      ring1Ref.current.rotation.y = elapsed * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -elapsed * 0.6;
      ring2Ref.current.rotation.z = elapsed * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -elapsed * 0.2;
      ring3Ref.current.rotation.z = -elapsed * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Holographic Particle Cloud */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* 2. Abstract Glowing Core Mesh (Gold Octahedron inside head area) */}
      <mesh ref={coreRef} position={[0, 0.8, 0]}>
        <octahedronGeometry args={[0.25, 0]} />
        <meshBasicMaterial
          color="#d4af37"
          wireframe
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 3. Orbiting Hologram Telemetry Rings (Cyan & Gold) */}
      {/* Horizontal Gold Ring */}
      <mesh ref={ring1Ref} position={[0, -0.1, 0]}>
        <torusGeometry args={[1.3, 0.015, 8, 64]} />
        <meshBasicMaterial
          color="#d4af37"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Tilted Cyan Ring */}
      <mesh ref={ring2Ref} position={[0, 0.1, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.5, 0.01, 8, 64]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Diagonal Outer Purple/Cyan Ring */}
      <mesh ref={ring3Ref} position={[0, 0, 0]} rotation={[-Math.PI / 6, Math.PI / 3, 0]}>
        <torusGeometry args={[1.7, 0.008, 6, 48]} />
        <meshBasicMaterial
          color="#8a2be2"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Extra floating particle nodes for background density */}
      <mesh position={[0, 0, 0]}>
        <dodecahedronGeometry args={[2.0, 1]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
