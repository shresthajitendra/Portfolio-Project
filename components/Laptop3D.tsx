"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Laptop3D() {
  const laptopRef = useRef<THREE.Group>(null);
  const [screenTexture, setScreenTexture] = useState<THREE.CanvasTexture | null>(null);

  // Setup offscreen canvas + CanvasTexture imperatively (client-side only)
  const codeCanvas = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 340;
    return canvas;
  }, []);

  useEffect(() => {
    if (!codeCanvas) return;
    const texture = new THREE.CanvasTexture(codeCanvas);
    setScreenTexture(texture);
    return () => texture.dispose();
  }, [codeCanvas]);

  const codeContext = useMemo(() => codeCanvas?.getContext("2d") ?? null, [codeCanvas]);

  // Initialize code rain lines
  const codeLines = useMemo(() => Array.from({ length: 18 }, () => ({
    text: "", x: 15, y: 0, speed: 1.5 + Math.random() * 2.5,
    color: Math.random() > 0.4 ? "#00f0ff" : "#8a2be2",
  })), []);

  const codeTemplates = useMemo(() => [
    "import { useState } from 'react';",
    "const aiCore = new NeuralNet();",
    "model.train(dataset, { epochs: 100 });",
    "const output = model.predict(input);",
    "ctx.shadowBlur = 15;",
    "git commit -m 'feat: neural-ui v4'",
    "npm run dev --host 0.0.0.0",
    "const gl = canvas.getContext('webgl2');",
    "gsap.to('.avatar', { duration: 1.5 });",
    "lenis.on('scroll', updateParallax);",
    "export default function Portfolio() {",
    "const [progress, setProgress] = useState(0);",
    "const space = createCosmosBackground();",
    "await agent.executePlan(plan);",
    "console.log('System: 100% Immersive');",
    "const jitendra = new CreativeDev();",
    "jitendra.location = 'Kathmandu, NP';",
    "const embed = vectorDb.query(prompt);",
  ], []);

  useFrame(() => {
    if (!codeCanvas || !codeContext || !screenTexture) return;

    // Trail fade
    codeContext.fillStyle = "rgba(10, 10, 12, 0.18)";
    codeContext.fillRect(0, 0, codeCanvas.width, codeCanvas.height);
    codeContext.font = "bold 12px 'Courier New', monospace";
    codeContext.shadowBlur = 6;

    codeLines.forEach((line) => {
      if (line.y > codeCanvas.height || line.text === "") {
        line.text = codeTemplates[Math.floor(Math.random() * codeTemplates.length)];
        line.y = -20;
        line.x = 12 + Math.random() * 30;
        line.speed = 1.0 + Math.random() * 2.0;
      }
      line.y += line.speed;
      codeContext.shadowColor = line.color;
      codeContext.fillStyle = line.color;
      codeContext.fillText(line.text, line.x, line.y);
    });

    screenTexture.needsUpdate = true;
  });

  return (
    <group ref={laptopRef}>
      {/* Base / Keyboard Part */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.7]} />
        <meshStandardMaterial color="#0f0f12" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.005, 0.6]}>
        <boxGeometry args={[0.6, 0.001, 0.35]} />
        <meshStandardMaterial color="#1b1b22" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Keyboard grid */}
      <mesh position={[0, 0.005, -0.15]}>
        <boxGeometry args={[2.0, 0.001, 0.8]} />
        <meshStandardMaterial color="#07070a" roughness={0.6} metalness={0.2} wireframe />
      </mesh>

      {/* Screen Hinge & Lid */}
      <group position={[0, 0.04, -0.82]} rotation={[1.8, 0, 0]}>
        {/* Back cover */}
        <mesh position={[0, 0.7, -0.02]}>
          <boxGeometry args={[2.4, 1.4, 0.05]} />
          <meshStandardMaterial color="#0f0f12" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Glowing border rim */}
        <mesh position={[0, 0.7, 0.005]}>
          <boxGeometry args={[2.42, 1.42, 0.01]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.15} />
        </mesh>

        {/* Screen face — live canvas texture */}
        <mesh position={[0, 0.7, 0.01]}>
          <boxGeometry args={[2.24, 1.28, 0.01]} />
          {screenTexture ? (
            <meshBasicMaterial map={screenTexture} />
          ) : (
            <meshBasicMaterial color="#000408" />
          )}
        </mesh>

        {/* Webcam dot */}
        <mesh position={[0, 1.34, 0.015]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
      </group>
    </group>
  );
}
