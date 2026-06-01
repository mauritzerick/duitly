"use client";

import { CanvasWrapper } from "@/components/three/CanvasWrapper";
import { ParticleField } from "@/components/three/ParticleField";
import { BatikMesh } from "@/components/three/BatikMesh";

export function WhyParticles() {
  return (
    <CanvasWrapper camera={{ position: [0, 0, 8], fov: 50 }}>
      <ParticleField />
      <BatikMesh />
    </CanvasWrapper>
  );
}
