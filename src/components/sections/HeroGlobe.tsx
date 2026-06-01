"use client";

import { CanvasWrapper } from "@/components/three/CanvasWrapper";
import { GlobeScene } from "@/components/three/GlobeScene";

export function HeroGlobe() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <div className="aspect-square h-[min(100%,520px)] w-[min(100%,520px)] max-w-full">
        <CanvasWrapper
          className="h-full w-full"
          camera={{ position: [0, 0, 3.35], fov: 36 }}
        >
          <GlobeScene />
        </CanvasWrapper>
      </div>
    </div>
  );
}
