"use client";

import { useRef, useLayoutEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { latLngToVector3 } from "@/lib/geo";
import { HUB_CITIES } from "@/lib/globe-land";
import { EARTH_RADIUS } from "./EarthGlobe";

const MARKER_RADIUS = EARTH_RADIUS + 0.015;

function HubMarker({
  lat,
  lng,
  primary = false,
}: {
  lat: number;
  lng: number;
  primary?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pos = latLngToVector3(lat, lng, MARKER_RADIUS);

  useLayoutEffect(() => {
    if (!groupRef.current) return;
    const normal = latLngToVector3(lat, lng, 1).normalize();
    groupRef.current.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal,
    );
  }, [lat, lng]);

  useFrame((state) => {
    if (!ringRef.current) return;
    const scale = primary
      ? 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2
      : 1 + Math.sin(state.clock.elapsedTime * 2.5 + lat) * 0.1;
    ringRef.current.scale.setScalar(scale);
  });

  return (
    <group ref={groupRef} position={pos}>
      <mesh>
        <sphereGeometry args={[primary ? 0.04 : 0.025, 12, 12]} />
        <meshStandardMaterial
          color={primary ? "#D62828" : "#ffffff"}
          emissive="#D62828"
          emissiveIntensity={primary ? 1.4 : 0.5}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
      {primary && (
        <mesh ref={ringRef} position={[0, 0, 0.01]}>
          <ringGeometry args={[0.05, 0.075, 32]} />
          <meshBasicMaterial
            color="#D62828"
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

export function GlobeLandDots() {
  return (
    <group>
      {HUB_CITIES.map((hub) => (
        <HubMarker
          key={`${hub.lat}-${hub.lng}`}
          lat={hub.lat}
          lng={hub.lng}
          primary={hub.primary}
        />
      ))}
    </group>
  );
}
