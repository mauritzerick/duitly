import * as THREE from "three";

const WIDTH = 1024;
const HEIGHT = 512;

/** Equirectangular: lat/lng → canvas x/y */
function project(lat: number, lng: number): [number, number] {
  return [((lng + 180) / 360) * WIDTH, ((90 - lat) / 180) * HEIGHT];
}

/** Simplified continent outlines [lat, lng] — recognizable at globe scale */
const LAND: [number, number][][] = [
  // North America
  [
    [72, -170], [70, -140], [60, -140], [55, -130], [49, -125], [48, -88],
    [30, -95], [25, -80], [18, -88], [10, -85], [8, -77], [9, -62],
    [15, -72], [25, -82], [45, -65], [50, -55], [58, -62], [65, -75],
    [72, -95], [75, -140],
  ],
  // Greenland
  [[72, -45], [68, -25], [72, -15], [78, -20], [82, -35], [78, -55]],
  // South America
  [
    [12, -72], [5, -52], [-5, -35], [-15, -40], [-35, -58], [-55, -68],
    [-55, -75], [-40, -73], [-20, -70], [-5, -80], [5, -77], [12, -72],
  ],
  // Europe
  [
    [71, -10], [65, 5], [55, 12], [50, 30], [45, 38], [40, 28], [36, -6],
    [43, -9], [50, -5], [58, 5], [62, 15], [68, 18], [71, 28], [70, 5],
  ],
  // Africa
  [
    [37, -6], [30, 32], [12, 44], [0, 42], [-15, 40], [-35, 25], [-35, 18],
    [-30, 17], [-5, 8], [5, -5], [15, -17], [25, -17], [32, -8], [37, -6],
  ],
  // Asia
  [
    [70, 30], [65, 60], [55, 85], [45, 95], [25, 105], [10, 105], [5, 100],
    [1, 104], [15, 80], [25, 68], [30, 50], [35, 45], [40, 28], [45, 38],
    [50, 55], [55, 75], [60, 90], [65, 100], [70, 140], [72, 170], [70, 30],
  ],
  // India subcontinent
  [[35, 68], [22, 68], [8, 77], [8, 80], [22, 92], [30, 88], [35, 75]],
  // Southeast Asia & Indonesia
  [
    [28, 95], [20, 100], [10, 105], [5, 115], [-2, 118], [-8, 115], [-8, 125],
    [0, 130], [5, 135], [12, 125], [20, 110], [25, 105], [28, 95],
  ],
  // Australia
  [[-12, 115], [-18, 122], [-35, 118], [-39, 145], [-28, 153], [-12, 132]],
  // Japan
  [[45, 130], [38, 139], [33, 132], [35, 128]],
  // UK & Ireland
  [[58, -8], [54, -6], [50, -5], [50, 0], [55, 2], [58, -3]],
  // New Zealand
  [[-34, 172], [-47, 168], [-46, 175], [-38, 178]],
  // Madagascar
  [[-12, 44], [-25, 44], [-25, 48], [-15, 50]],
  // Antarctica (subtle southern ice)
  [[-60, -180], [-65, -120], [-70, -60], [-72, 0], [-70, 60], [-65, 120], [-60, 180], [-60, -180]],
];

function landColor(lat: number): string {
  if (lat > 55) return "#e8ebe4";
  if (lat > 35) return "#5c9e6a";
  if (lat > 15) return "#3d8b5f";
  if (lat > -15) return "#4a934a";
  if (lat > -35) return "#6b8f4e";
  return "#c5d4c8";
}

function drawLand(
  ctx: CanvasRenderingContext2D,
  specCtx: CanvasRenderingContext2D,
) {
  for (const ring of LAND) {
    if (ring.length < 3) continue;
    const avgLat = ring.reduce((s, p) => s + p[0], 0) / ring.length;

    ctx.beginPath();
    ring.forEach(([lat, lng], i) => {
      const [x, y] = project(lat, lng);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = landColor(avgLat);
    ctx.fill();

    specCtx.beginPath();
    ring.forEach(([lat, lng], i) => {
      const [x, y] = project(lat, lng);
      if (i === 0) specCtx.moveTo(x, y);
      else specCtx.lineTo(x, y);
    });
    specCtx.closePath();
    specCtx.fillStyle = "#111111";
    specCtx.fill();
  }
}

function drawOcean(ctx: CanvasRenderingContext2D) {
  const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  grad.addColorStop(0, "#0c4a6e");
  grad.addColorStop(0.35, "#0e7490");
  grad.addColorStop(0.5, "#0891b2");
  grad.addColorStop(0.65, "#0e7490");
  grad.addColorStop(1, "#0c4a6e");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle ocean depth variation
  ctx.globalAlpha = 0.15;
  for (let i = 0; i < 40; i++) {
    const x = (i * 137) % WIDTH;
    const y = (i * 89) % HEIGHT;
    const r = 30 + (i % 20) * 3;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "#164e63");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.globalAlpha = 1;
}

function drawCoastShading(ctx: CanvasRenderingContext2D) {
  ctx.globalCompositeOperation = "source-atop";
  for (const ring of LAND) {
    ctx.beginPath();
    ring.forEach(([lat, lng], i) => {
      const [x, y] = project(lat, lng);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(20, 50, 40, 0.35)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
}

function drawClouds(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "rgba(255,255,255,0)";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  for (let i = 0; i < 55; i++) {
    const x = ((i * 211) % WIDTH) + ((i * 17) % 40);
    const y = ((i * 127) % HEIGHT);
    const w = 40 + (i % 5) * 25;
    const h = 12 + (i % 3) * 6;
    const g = ctx.createRadialGradient(x, y, 0, x, y, w);
    g.addColorStop(0, "rgba(255,255,255,0.22)");
    g.addColorStop(0.5, "rgba(255,255,255,0.08)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, (i * 0.4) % Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
}

export type EarthTextures = {
  map: THREE.CanvasTexture;
  specularMap: THREE.CanvasTexture;
  clouds: THREE.CanvasTexture;
};

let cache: EarthTextures | null = null;

export function createEarthTextures(): EarthTextures {
  if (cache) return cache;

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d")!;

  const specCanvas = document.createElement("canvas");
  specCanvas.width = WIDTH;
  specCanvas.height = HEIGHT;
  const specCtx = specCanvas.getContext("2d")!;
  specCtx.fillStyle = "#ffffff";
  specCtx.fillRect(0, 0, WIDTH, HEIGHT);

  const cloudCanvas = document.createElement("canvas");
  cloudCanvas.width = WIDTH;
  cloudCanvas.height = HEIGHT;
  const cloudCtx = cloudCanvas.getContext("2d")!;

  drawOcean(ctx);
  drawLand(ctx, specCtx);
  drawCoastShading(ctx);

  drawClouds(cloudCtx);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const specularMap = new THREE.CanvasTexture(specCanvas);
  const clouds = new THREE.CanvasTexture(cloudCanvas);
  clouds.colorSpace = THREE.SRGBColorSpace;

  cache = { map, specularMap, clouds };
  return cache;
}

export function disposeEarthTextures() {
  if (!cache) return;
  cache.map.dispose();
  cache.specularMap.dispose();
  cache.clouds.dispose();
  cache = null;
}
