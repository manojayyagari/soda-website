"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Environment, ContactShadows } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

type Props = { color?: string; title?: string; scale?: number; compact?: boolean };

function CanModel({ color = "#d8f05a", title = "CITRUS BLOOM", scale = 1 }: Props) {
  const labelTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return new THREE.CanvasTexture(canvas);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 512, 1024);
    ctx.fillStyle = "#15251d";
    ctx.textAlign = "center";
    ctx.font = "900 64px Arial";
    const lines = title.split(" ");
    lines.forEach((line, i) => ctx.fillText(line, 256, 460 + i * 75));
    ctx.font = "700 24px Arial";
    ctx.fillText("BOTANICAL SPARKLING", 256, 560 + lines.length * 72);
    ctx.font = "600 20px Arial";
    ctx.fillText("NATURAL FLAVOUR  /  250 ML", 256, 950);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, [color, title]);

  return (
    <group scale={scale}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.72, 2.35, 96, 1, true]} />
        <meshStandardMaterial map={labelTexture} metalness={0.25} roughness={0.32} />
      </mesh>
      <mesh position={[0, 1.19, 0]} castShadow>
        <cylinderGeometry args={[0.67, 0.7, 0.12, 96]} />
        <meshStandardMaterial color="#c6c8c3" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.19, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.67, 0.1, 96]} />
        <meshStandardMaterial color="#aeb2ac" metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh position={[0, 1.255, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.035, 12, 48]} />
        <meshStandardMaterial color="#777d78" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function ProductCan({ color, title, scale = 1, compact = false }: Props) {
  return (
    <div className={compact ? "can-canvas can-canvas--compact" : "can-canvas"}>
      <Canvas camera={{ position: [0, 0, 5.2], fov: 34 }} dpr={[1, 1.6]}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.6} />
          <spotLight position={[4, 6, 5]} intensity={65} angle={0.36} penumbra={0.8} />
          <pointLight position={[-4, 1, -2]} intensity={15} color="#fff3dc" />
          <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.52}>
            <CanModel color={color} title={title} scale={scale} />
          </Float>
          <Environment preset="studio" />
          <ContactShadows position={[0, -1.45, 0]} opacity={0.34} scale={4} blur={2.8} far={3} />
        </Suspense>
      </Canvas>
    </div>
  );
}
