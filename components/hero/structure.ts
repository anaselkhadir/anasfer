/*
 * Procedural definition of a steel portal-frame structure.
 * Every part carries its assembled transform plus an explosion vector,
 * a stagger class and (for bolts) a spin axis, so the scene can play a
 * deterministic engineering-style disassembly.
 */

export type PartClass = "bolt" | "plate" | "connector" | "beam";
export type PartKind = "ibeam" | "box" | "rod" | "bolt";

export interface PartDef {
  key: string;
  kind: PartKind;
  /** ibeam/rod: length. box: [w,h,d]. bolt: unused */
  size: number | [number, number, number];
  /** ibeam/rod orientation axis in assembled space */
  axis?: "x" | "y" | "z";
  position: [number, number, number];
  rotation: [number, number, number];
  dir: [number, number, number];
  dist: number;
  cls: PartClass;
  spinAxis?: "x" | "y" | "z";
  material: "steel" | "dark" | "plate" | "bolt" | "oxide";
}

/* Deterministic jitter so the explosion feels organic but replays identically */
const jitter = (i: number, scale = 1) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return (s - Math.floor(s) - 0.5) * 2 * scale;
};

const norm = (v: [number, number, number]): [number, number, number] => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

export const SPAN = 4; // half-span, columns at x = ±SPAN
export const COL_H = 3;
export const APEX_RISE = 1.3;
export const FRAME_Z = [-2.7, 0, 2.7];
export const RAFTER_ANGLE = Math.atan2(APEX_RISE, SPAN);

export function buildStructure(): PartDef[] {
  const parts: PartDef[] = [];
  let n = 0;

  const boltCluster = (
    cx: number,
    cy: number,
    cz: number,
    offsets: [number, number, number][],
    dir: [number, number, number],
    spinAxis: "x" | "y" | "z",
  ) => {
    offsets.forEach((o) => {
      n++;
      parts.push({
        key: `bolt-${n}`,
        kind: "bolt",
        size: 0.1,
        position: [cx + o[0], cy + o[1], cz + o[2]],
        rotation: spinAxis === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0],
        dir: norm([
          dir[0] + jitter(n, 0.18),
          dir[1] + jitter(n + 50, 0.18),
          dir[2] + jitter(n + 90, 0.18),
        ]),
        dist: 1.1 + jitter(n + 130, 0.25),
        cls: "bolt",
        spinAxis,
        material: "bolt",
      });
    });
  };

  FRAME_Z.forEach((z, fi) => {
    const zn = z / 4; // small outward-z bias per frame

    // Columns
    [-1, 1].forEach((sx) => {
      n++;
      parts.push({
        key: `col-${fi}-${sx}`,
        kind: "ibeam",
        size: COL_H,
        axis: "y",
        position: [sx * SPAN, COL_H / 2, z],
        rotation: [0, 0, 0],
        dir: norm([sx * 1, 0.12, zn * 0.6]),
        dist: 2.4 + jitter(n, 0.3),
        cls: "beam",
        material: "steel",
      });
    });

    // Rafters (column top to apex)
    [-1, 1].forEach((sx) => {
      n++;
      const len = Math.hypot(SPAN, APEX_RISE) + 0.15;
      parts.push({
        key: `raf-${fi}-${sx}`,
        kind: "ibeam",
        size: len,
        axis: "x",
        position: [(sx * SPAN) / 2, COL_H + APEX_RISE / 2 + 0.18, z],
        rotation: [0, 0, -sx * RAFTER_ANGLE],
        dir: norm([sx * 0.55, 1, zn * 0.5]),
        dist: 2.7 + jitter(n, 0.35),
        cls: "beam",
        material: "steel",
      });
    });

    // Knee plates
    [-1, 1].forEach((sx) => {
      n++;
      parts.push({
        key: `knee-${fi}-${sx}`,
        kind: "box",
        size: [0.06, 0.85, 0.55],
        position: [sx * (SPAN - 0.03), COL_H + 0.12, z],
        rotation: [0, 0, 0],
        dir: norm([sx * 1, 0.55, zn * 0.4]),
        dist: 1.7 + jitter(n, 0.2),
        cls: "plate",
        material: "plate",
      });
    });

    // Apex plate
    n++;
    parts.push({
      key: `apex-${fi}`,
      kind: "box",
      size: [0.5, 0.62, 0.06],
      position: [0, COL_H + APEX_RISE + 0.16, z],
      rotation: [0, Math.PI / 2, 0],
      dir: norm([0, 1, zn * 0.5]),
      dist: 1.9,
      cls: "plate",
      material: "oxide",
    });

    // Base plates
    [-1, 1].forEach((sx) => {
      n++;
      parts.push({
        key: `base-${fi}-${sx}`,
        kind: "box",
        size: [0.62, 0.05, 0.62],
        position: [sx * SPAN, 0.03, z],
        rotation: [0, 0, 0],
        dir: norm([sx * 0.7, -0.65, zn * 0.4]),
        dist: 1.15,
        cls: "plate",
        material: "oxide",
      });
    });

    // Bolts: base plate corners (vertical axis)
    [-1, 1].forEach((sx) => {
      boltCluster(
        sx * SPAN,
        0.08,
        z,
        [
          [-0.22, 0, -0.22],
          [0.22, 0, -0.22],
          [-0.22, 0, 0.22],
          [0.22, 0, 0.22],
        ],
        [sx * 0.3, 1, 0],
        "y",
      );
    });

    // Bolts: knee joints (horizontal axis)
    [-1, 1].forEach((sx) => {
      boltCluster(
        sx * (SPAN - 0.12),
        COL_H + 0.12,
        z,
        [
          [0, 0.22, -0.14],
          [0, 0.22, 0.14],
          [0, -0.22, -0.14],
          [0, -0.22, 0.14],
        ],
        [sx * 1, 0.2, 0],
        "z",
      );
    });

    // Bolts: apex
    boltCluster(
      0,
      COL_H + APEX_RISE + 0.16,
      z,
      [
        [-0.14, 0.18, 0],
        [0.14, 0.18, 0],
        [-0.14, -0.18, 0],
        [0.14, -0.18, 0],
      ],
      [0, 1, 0],
      "z",
    );
  });

  // Ridge beam
  n++;
  parts.push({
    key: "ridge",
    kind: "box",
    size: [0.16, 0.22, 6.2],
    position: [0, COL_H + APEX_RISE + 0.42, 0],
    rotation: [0, 0, 0],
    dir: [0, 1, 0],
    dist: 2.3,
    cls: "connector",
    material: "dark",
  });

  // Eave beams
  [-1, 1].forEach((sx) => {
    n++;
    parts.push({
      key: `eave-${sx}`,
      kind: "box",
      size: [0.14, 0.2, 6.2],
      position: [sx * SPAN, COL_H + 0.35, 0],
      rotation: [0, 0, 0],
      dir: norm([sx * 0.8, 0.5, 0]),
      dist: 2.0,
      cls: "connector",
      material: "dark",
    });
  });

  // Purlins along each rafter slope
  [-1, 1].forEach((sx) => {
    [0.3, 0.62, 0.94].forEach((t, ti) => {
      n++;
      const x = sx * SPAN * (1 - t);
      const y = COL_H + APEX_RISE * t + 0.42;
      parts.push({
        key: `purlin-${sx}-${ti}`,
        kind: "box",
        size: [0.11, 0.16, 6.2],
        position: [x, y, 0],
        rotation: [0, 0, -sx * RAFTER_ANGLE],
        dir: norm([sx * 0.25, 1, jitter(n, 0.4)]),
        dist: 1.9 + jitter(n + 7, 0.3),
        cls: "connector",
        material: "dark",
      });
    });
  });

  // Cross bracing on both side walls (X pattern between end frames)
  [-1, 1].forEach((sx) => {
    [1, -1].forEach((d) => {
      n++;
      const z0 = FRAME_Z[0];
      const z1 = FRAME_Z[1];
      const len = Math.hypot(z1 - z0, COL_H - 0.5);
      parts.push({
        key: `brace-${sx}-${d}`,
        kind: "rod",
        size: len,
        axis: "y",
        position: [sx * SPAN, COL_H / 2 + 0.1, (z0 + z1) / 2],
        rotation: [d * Math.atan2(z1 - z0, COL_H - 0.5), 0, 0],
        dir: norm([sx * 1, 0.1, -0.4]),
        dist: 1.6,
        cls: "connector",
        material: "dark",
      });
    });
  });

  return parts;
}

/* Stagger windows inside the master explode progress [0..1] */
const STAGE: Record<PartClass, { delay: number; dur: number }> = {
  bolt: { delay: 0, dur: 0.34 },
  plate: { delay: 0.12, dur: 0.4 },
  connector: { delay: 0.28, dur: 0.46 },
  beam: { delay: 0.44, dur: 0.56 },
};

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function partProgress(cls: PartClass, explode: number): number {
  const { delay, dur } = STAGE[cls];
  const t = Math.min(1, Math.max(0, (explode - delay) / dur));
  return easeInOutCubic(t);
}

/*
 * Master timeline: maps pinned-scroll progress [0..1] to
 * explode amount, camera orbit and light emphasis.
 */
export function timeline(t: number) {
  let explode: number;
  if (t < 0.36) explode = t / 0.36;
  else if (t < 0.62) explode = 1;
  else if (t < 0.96) explode = 1 - (t - 0.62) / 0.34;
  else explode = 0;

  // Bell curve peaking while exploded
  const mid = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.08) / 0.84)));

  return {
    explode,
    mid,
    azimuth: 0.5 + easeInOutCubic(t) * 2.1,
    radius: 14.4 - 1.4 * mid,
    height: 3.0 + 2.6 * mid,
    lookY: 2.1 + 0.9 * mid,
  };
}
