"use client";

import { useEffect, useMemo } from "react";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";
import {
  createEarthTextures,
  disposeEarthTextures,
} from "@/lib/earth-texture";

export const EARTH_RADIUS = 1.05;

export function EarthGlobe() {
  const textures = useMemo(() => {
    if (typeof document === "undefined") return null;
    return createEarthTextures();
  }, []);

  useEffect(() => () => disposeEarthTextures(), []);

  if (!textures) return null;

  return (
    <group>
      <Sphere args={[EARTH_RADIUS, 64, 64]}>
        <meshPhongMaterial
          map={textures.map}
          specularMap={textures.specularMap}
          specular={new THREE.Color("#444444")}
          shininess={18}
        />
      </Sphere>
      <Sphere args={[EARTH_RADIUS * 1.012, 64, 64]}>
        <meshPhongMaterial
          map={textures.clouds}
          transparent
          opacity={0.35}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </Sphere>
    </group>
  );
}
