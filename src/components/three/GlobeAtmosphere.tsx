"use client";

import * as THREE from "three";

const vertexShader = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vNormal;
  uniform vec3 glowColor;
  uniform float intensity;
  void main() {
    float rim = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.4);
    gl_FragColor = vec4(glowColor, rim * intensity);
  }
`;

type GlobeAtmosphereProps = {
  radius?: number;
  color?: string;
  intensity?: number;
};

export function GlobeAtmosphere({
  radius = 1.05,
  color = "#D62828",
  intensity = 0.35,
}: GlobeAtmosphereProps) {
  return (
    <mesh scale={[1.06, 1.06, 1.06]}>
      <sphereGeometry args={[radius, 48, 48]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        side={THREE.BackSide}
        uniforms={{
          glowColor: { value: new THREE.Color(color) },
          intensity: { value: intensity },
        }}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}
