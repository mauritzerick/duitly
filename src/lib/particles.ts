/** Deterministic particle positions for ParticleField (no Math.random in render). */
function seeded(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function buildParticleBuffers(count: number) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (seeded(i * 3) - 0.5) * 12;
    pos[i * 3 + 1] = (seeded(i * 3 + 1) - 0.5) * 8;
    pos[i * 3 + 2] = (seeded(i * 3 + 2) - 0.5) * 4 - 2;
    col[i * 3] = 0.84;
    col[i * 3 + 1] = 0.16;
    col[i * 3 + 2] = 0.16;
  }
  return { pos, col };
}
