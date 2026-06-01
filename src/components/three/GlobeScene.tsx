"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import * as THREE from "three";
import { ArcLines } from "./ArcLines";
import { GlobeAtmosphere } from "./GlobeAtmosphere";
import { GlobeLandDots } from "./GlobeLandDots";
import { EarthGlobe, EARTH_RADIUS } from "./EarthGlobe";

function Globe() {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.001;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.05,
      0.04,
    );
    groupRef.current.rotation.y += pointer.current.x * 0.0002;
    pointer.current.x = THREE.MathUtils.lerp(
      pointer.current.x,
      state.pointer.x * 0.2,
      0.04,
    );
    pointer.current.y = THREE.MathUtils.lerp(
      pointer.current.y,
      state.pointer.y * 0.12,
      0.04,
    );
  });

  return (
    <group ref={groupRef} scale={0.92}>
      <Stars
        radius={50}
        depth={30}
        count={600}
        factor={2}
        saturation={0}
        fade
        speed={0.3}
      />
      <ambientLight intensity={0.35} />
      <directionalLight position={[8, 4, 6]} intensity={1.4} color="#ffffff" />
      <directionalLight position={[-5, -2, -4]} intensity={0.25} color="#bae6fd" />

      <EarthGlobe />
      <GlobeLandDots />
      <ArcLines />

      <GlobeAtmosphere radius={EARTH_RADIUS} intensity={0.32} />
      <GlobeAtmosphere
        radius={EARTH_RADIUS}
        color="#ffffff"
        intensity={0.08}
      />

      <Environment preset="sunset" environmentIntensity={0.2} />
    </group>
  );
}

export function GlobeScene() {
  return <Globe />;
}
