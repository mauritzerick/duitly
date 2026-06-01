"use client";

import { useMemo } from "react";
import { Line } from "@react-three/drei";
import { createArcPoints } from "@/lib/geo";
import { TRANSFER_ARCS } from "@/lib/constants";
import { EARTH_RADIUS } from "./EarthGlobe";

function SingleArc({
  from,
  to,
  opacity = 0.55,
}: {
  from: [number, number];
  to: [number, number];
  opacity?: number;
}) {
  const points = useMemo(
    () => createArcPoints(from, to, EARTH_RADIUS + 0.02),
    [from, to],
  );

  return (
    <group>
      <Line
        points={points}
        color="#D62828"
        transparent
        opacity={opacity * 0.25}
        lineWidth={3}
      />
      <Line
        points={points}
        color="#ff8a8a"
        transparent
        opacity={opacity}
        lineWidth={1.5}
      />
    </group>
  );
}

export function ArcLines() {
  return (
    <group>
      {TRANSFER_ARCS.map((arc, i) => (
        <SingleArc
          key={`${arc.from.join()}-${arc.to.join()}`}
          from={arc.from as [number, number]}
          to={arc.to as [number, number]}
          opacity={0.5 + (i % 3) * 0.12}
        />
      ))}
    </group>
  );
}
