import { BufferGeometry, Color, Float32BufferAttribute } from "three";

const turn = Math.PI * 2;
const titanium = new Color("#415D79");
const silver = new Color("#ABC4D8");
const edge = new Color("#D4E9FA");
const recess = new Color("#0C2035");
const steel = new Color("#6987A2");

// Revolve short profiles around +Z. All the fittings on a rotor share one
// indexed metal mesh, and the luminous inlays share a second draw call.
class ArcBatch {
  private positions: number[] = [];
  private normals: number[] = [];
  private colors: number[] = [];
  private indices: number[] = [];

  strip(
    start: number, end: number, r0: number, z0: number, r1: number, z1: number,
    color: Color, diffuser = false,
  ) {
    const steps = Math.max(1, Math.ceil((end - start) * 24));
    const length = Math.hypot(z1 - z0, r1 - r0);
    const radial = (z1 - z0) / length;
    const axial = (r0 - r1) / length;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = start + (end - start) * t;
      const x = Math.cos(a), y = Math.sin(a);
      const base = this.positions.length / 3;
      this.positions.push(r0 * x, r0 * y, z0, r1 * x, r1 * y, z1);
      for (let side = 0; side < 2; side++) {
        this.normals.push(x * radial, y * radial, axial);
        // Light strips encode the local distance across the diffuser in green.
        this.colors.push(color.r, diffuser ? side * 2 - 1 : color.g, color.b);
      }
      if (i < steps) this.indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
  }

  arc(
    inner: number, outer: number, top: number, depth: number, color: Color,
    start = 0, end = turn, bevel = 0.024,
  ) {
    const cut = Math.min(bevel, (outer - inner) / 3, depth / 2);
    const bottom = top - depth;
    this.strip(start, end, inner, bottom, outer, bottom, recess);
    this.strip(start, end, outer, bottom, outer, top - cut, titanium);
    this.strip(start, end, outer, top - cut, outer - cut, top, color);
    this.strip(start, end, outer - cut, top, inner + cut, top, color);
    this.strip(start, end, inner + cut, top, inner, top - cut, color);
    this.strip(start, end, inner, top - cut, inner, bottom, recess);
    if (end - start >= turn) return;

    // Solid end faces in the gaps between adjacent machined segments.
    for (const a of [start, end]) {
      const sign = a === start ? -1 : 1;
      const x = Math.cos(a), y = Math.sin(a);
      const base = this.positions.length / 3;
      for (const [r, z] of [[inner, bottom], [outer, bottom], [outer, top - cut],
        [outer - cut, top], [inner + cut, top], [inner, top - cut]]) {
        this.positions.push(r * x, r * y, z);
        this.normals.push(-y * sign, x * sign, 0);
        this.colors.push(titanium.r, titanium.g, titanium.b);
      }
      for (let i = 1; i < 5; i++) {
        const p = base + i;
        this.indices.push(base, sign < 0 ? p : p + 1, sign < 0 ? p + 1 : p);
      }
    }
  }

  light(
    radius: number, z: number, width: number, start = 0, end = turn,
    orange = false, upright = false,
  ) {
    const spread = width * 3.6;
    const dr = upright ? 0 : spread;
    const dz = upright ? spread : 0;
    // R selects the LED colour. B distinguishes continuous rails from short lamps.
    this.strip(start, end, radius + dr, z - dz, radius - dr, z + dz,
      new Color(orange ? 1 : 0, 0, end - start >= turn ? 1 : 0), true);
  }

  geometry() {
    const result = new BufferGeometry();
    result.setIndex(this.indices);
    result.setAttribute("position", new Float32BufferAttribute(this.positions, 3));
    result.setAttribute("normal", new Float32BufferAttribute(this.normals, 3));
    result.setAttribute("color", new Float32BufferAttribute(this.colors, 3));
    return result;
  }
}

function outer(metal: ArcBatch, lights: ArcBatch) {
  metal.arc(3.34, 3.66, -0.08, 0.13, recess);
  metal.arc(3.61, 3.65, -0.035, 0.06, steel);
  for (let i = 0; i < 8; i++) {
    const a = i * turn / 8;
    metal.arc(3.38, 3.67, 0.07, 0.18, i % 2 ? steel : silver, a, a + 0.63, 0.04);
    metal.arc(3.59, 3.62, 0.078, 0.018, edge, a + 0.028, a + 0.49);
    metal.arc(3.43, 3.54, 0.078, 0.013, recess, a + 0.036, a + 0.52);
    lights.light(3.485, 0.085, 0.065, a + 0.05, a + 0.51);
    metal.arc(3.40, 3.61, 0.018, 0.12, titanium, a + 0.65, a + 0.767);
    for (let j = 0; j < 3; j++) {
      const at = a + 0.668 + j * 0.031;
      metal.arc(3.43, 3.58, 0.036, 0.025, steel, at, at + 0.014);
    }
    metal.arc(3.46, 3.58, 0.08, 0.018, recess, a + 0.55, a + 0.592);
    lights.light(3.52, 0.088, 0.075, a + 0.556, a + 0.586, true);
  }
}

function middle(metal: ArcBatch, lights: ArcBatch) {
  metal.arc(3.05, 3.32, -0.035, 0.18, titanium);
  metal.arc(3.25, 3.3, 0.022, 0.07, silver);
  for (let i = 0; i < 12; i++) {
    const a = i * turn / 12;
    metal.arc(3.07, 3.21, 0.09, 0.085, titanium, a, a + 0.40);
    lights.light(3.14, 0.095, 0.096, a + 0.006, a + 0.394);
    metal.arc(3.06, 3.22, 0.041, 0.09, recess, a + 0.412, a + 0.505);
    metal.arc(3.09, 3.19, 0.052, 0.03, edge, a + 0.448, a + 0.467);
  }
}

function inner(metal: ArcBatch, lights: ArcBatch) {
  metal.arc(2.79, 3.02, -0.055, 0.15, recess);
  for (let i = 0; i < 6; i++) {
    const a = i * turn / 6;
    metal.arc(2.81, 2.98, 0.07, 0.16, silver, a, a + 0.81, 0.033);
    metal.arc(2.83, 2.96, 0.03, 0.1, titanium, a + 0.83, a + 1.02);
    for (let j = 0; j < 5; j++) {
      const at = a + 0.06 + j * 0.032;
      metal.arc(2.85, 2.94, 0.076, 0.012, titanium, at, at + 0.013);
    }
    for (let j = 0; j < 3; j++) {
      const at = a + 0.864 + j * 0.045;
      lights.light(2.895, 0.04, 0.08, at, at + 0.026, i % 2 === 0);
    }
    lights.light(2.777, 0.01, 0.036, a, a + 1.018);
  }
}

function platform(metal: ArcBatch, lights: ArcBatch) {
  metal.arc(0.01, 1.91, -0.108, 0.061, titanium);
  metal.arc(1.63, 1.985, -0.073, 0.04, recess);
  lights.light(1.989, -0.093, 0.043, 0, turn, false, true);
  metal.arc(1.46, 2.01, -0.012, 0.064, silver, 0, turn, 0.025);
  metal.arc(1.35, 1.55, 0.003, 0.05, titanium);
  lights.light(1.48, 0.009, 0.036);
  for (let i = 0; i < 12; i++) {
    const a = i * turn / 12;
    metal.arc(1.55, 1.91, 0.016, 0.04, i % 2 ? steel : titanium, a, a + 0.504);
    metal.arc(1.67, 1.81, 0.02, 0.014, recess, a + 0.065, a + 0.44);
    lights.light(1.74, 0.024, 0.065, a + 0.085, a + 0.419, i % 3 === 0);
  }
}

export type Layer = "outer" | "middle" | "inner" | "platform";

export function buildLayer(layer: Layer) {
  const metal = new ArcBatch();
  const lights = new ArcBatch();
  const build = { outer, middle, inner, platform };
  build[layer](metal, lights);
  return { housing: metal.geometry(), leds: lights.geometry() };
}
