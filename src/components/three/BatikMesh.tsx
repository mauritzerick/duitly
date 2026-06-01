"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function BatikMesh() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.03;
  });

  return (
    <mesh ref={ref} position={[4, -2, -4]} rotation={[0.4, 0.2, 0]}>
      <torusGeometry args={[2.5, 0.02, 8, 64]} />
      <meshBasicMaterial color="#D62828" transparent opacity={0.08} />
    </mesh>
  );
}
