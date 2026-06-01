"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";

type CanvasWrapperProps = {
  children: React.ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
};

export function CanvasWrapper({
  children,
  className,
  camera = { position: [0, 0, 5], fov: 45 },
}: CanvasWrapperProps) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      <Suspense
        fallback={
          <div className="absolute inset-0 animate-pulse rounded-3xl bg-brand-soft/30" />
        }
      >
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          camera={{
            position: camera.position,
            fov: camera.fov ?? 45,
          }}
          style={{ background: "transparent" }}
        >
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}
