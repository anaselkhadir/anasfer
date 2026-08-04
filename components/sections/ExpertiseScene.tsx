"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import { easing } from "maath";
import * as THREE from "three";

/*
 * One lightweight canvas for the expertise section. Each service owns a
 * procedural object; the active one scales in, slow-rotates, and explodes
 * while the pointer rests on its row.
 */

interface MiniPart {
  geo: "box" | "cyl";
  args: number[];
  pos: [number, number, number];
  rot?: [number, number, number];
  dir: [number, number, number];
  mat?: "steel" | "dark" | "oxide";
}

const nrm = (v: [number, number, number]): [number, number, number] => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

function useMats() {
  return useMemo(
    () => ({
      steel: new THREE.MeshStandardMaterial({
        color: "#b3b9c2",
        metalness: 0.85,
        roughness: 0.32,
      }),
      dark: new THREE.MeshStandardMaterial({
        color: "#4b5058",
        metalness: 0.8,
        roughness: 0.45,
      }),
      oxide: new THREE.MeshStandardMaterial({
        color: "#b8410e",
        metalness: 0.35,
        roughness: 0.55,
      }),
    }),
    [],
  );
}

/* ---------- part sets per service ---------- */

function gateParts(): MiniPart[] {
  const p: MiniPart[] = [
    { geo: "box", args: [2.4, 0.09, 0.09], pos: [0, 0.85, 0], dir: [0, 1, 0] },
    { geo: "box", args: [2.4, 0.09, 0.09], pos: [0, -0.85, 0], dir: [0, -1, 0] },
    { geo: "box", args: [0.09, 1.8, 0.09], pos: [-1.16, 0, 0], dir: [-1, 0, 0] },
    { geo: "box", args: [0.09, 1.8, 0.09], pos: [1.16, 0, 0], dir: [1, 0, 0] },
    { geo: "box", args: [0.14, 0.3, 0.12], pos: [-1.28, 0.5, 0], dir: [-1, 0.4, 0], mat: "oxide" },
    { geo: "box", args: [0.14, 0.3, 0.12], pos: [-1.28, -0.5, 0], dir: [-1, -0.4, 0], mat: "oxide" },
  ];
  for (let i = 0; i < 6; i++) {
    const x = -0.85 + i * 0.34;
    p.push({
      geo: "cyl",
      args: [0.035, 0.035, 1.62, 10],
      pos: [x, 0, 0],
      dir: nrm([0, i % 2 ? 0.6 : -0.6, i % 2 ? 0.5 : -0.5]),
      mat: "dark",
    });
  }
  return p;
}

function stairParts(): MiniPart[] {
  const p: MiniPart[] = [
    { geo: "box", args: [0.08, 2.6, 0.16], pos: [0, 0, -0.45], rot: [0, 0, -0.95], dir: [0, 0, -1] },
    { geo: "box", args: [0.08, 2.6, 0.16], pos: [0, 0, 0.45], rot: [0, 0, -0.95], dir: [0, 0, 1] },
  ];
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    p.push({
      geo: "box",
      args: [0.42, 0.05, 0.86],
      pos: [-0.95 + t * 1.9, -0.72 + t * 1.44, 0],
      dir: nrm([0, 1, i % 2 ? 0.4 : -0.4]),
      mat: "dark",
    });
  }
  for (let i = 0; i < 3; i++) {
    const t = i / 2;
    p.push({
      geo: "cyl",
      args: [0.022, 0.022, 0.5, 8],
      pos: [-0.95 + t * 1.9, -0.45 + t * 1.44, -0.42],
      dir: [0, 1, -0.3],
    });
  }
  p.push({
    geo: "cyl",
    args: [0.03, 0.03, 2.4, 8],
    pos: [0, 0.27, -0.42],
    rot: [0, 0, -0.95],
    dir: [0, 1, -0.5],
    mat: "oxide",
  });
  return p;
}

function pergolaParts(): MiniPart[] {
  const p: MiniPart[] = [];
  [-1, 1].forEach((x) =>
    [-1, 1].forEach((z) =>
      p.push({
        geo: "box",
        args: [0.1, 1.5, 0.1],
        pos: [x * 1.05, -0.35, z * 0.65],
        dir: nrm([x, -0.4, z]),
      }),
    ),
  );
  [-1, 1].forEach((z) =>
    p.push({
      geo: "box",
      args: [2.5, 0.12, 0.08],
      pos: [0, 0.45, z * 0.65],
      dir: [0, 0.7, z],
      mat: "dark",
    }),
  );
  for (let i = 0; i < 7; i++) {
    p.push({
      geo: "box",
      args: [0.07, 0.16, 1.7],
      pos: [-1.05 + i * 0.35, 0.62, 0],
      rot: [0, 0, 0.5],
      dir: nrm([0, 1, i % 2 ? 0.35 : -0.35]),
      mat: i === 3 ? "oxide" : "steel",
    });
  }
  return p;
}

function roofParts(): MiniPart[] {
  const p: MiniPart[] = [];
  [-0.6, 0.6].forEach((z) => {
    p.push({ geo: "box", args: [2.6, 0.08, 0.08], pos: [0, -0.45, z], dir: [0, -1, z], mat: "dark" });
    p.push({
      geo: "box",
      args: [1.45, 0.08, 0.08],
      pos: [-0.65, -0.06, z],
      rot: [0, 0, 0.52],
      dir: [-0.6, 1, z],
    });
    p.push({
      geo: "box",
      args: [1.45, 0.08, 0.08],
      pos: [0.65, -0.06, z],
      rot: [0, 0, -0.52],
      dir: [0.6, 1, z],
    });
    [-0.75, 0, 0.75].forEach((x, i) =>
      p.push({
        geo: "cyl",
        args: [0.025, 0.025, i === 1 ? 0.75 : 0.45, 8],
        pos: [x, i === 1 ? -0.08 : -0.25, z],
        dir: [x * 0.4, 1, z],
        mat: "dark",
      }),
    );
  });
  [-0.9, 0, 0.9].forEach((x) =>
    p.push({
      geo: "box",
      args: [0.09, 0.12, 1.6],
      pos: [x, x === 0 ? 0.38 : 0.1, 0],
      dir: [x * 0.3, 1, 0],
      mat: x === 0 ? "oxide" : "steel",
    }),
  );
  return p;
}

function frameParts(): MiniPart[] {
  const p: MiniPart[] = [];
  [-1, 1].forEach((z) => {
    [-1, 1].forEach((x) =>
      p.push({
        geo: "box",
        args: [0.12, 1.5, 0.12],
        pos: [x * 1.05, -0.35, z * 0.6],
        dir: nrm([x, 0.1, z * 0.4]),
      }),
    );
    [-1, 1].forEach((x) =>
      p.push({
        geo: "box",
        args: [1.2, 0.12, 0.12],
        pos: [x * 0.53, 0.58, z * 0.6],
        rot: [0, 0, -x * 0.3],
        dir: nrm([x * 0.5, 1, z * 0.4]),
      }),
    );
    p.push({
      geo: "box",
      args: [0.3, 0.28, 0.05],
      pos: [0, 0.78, z * 0.6],
      dir: [0, 1, z * 0.5],
      mat: "oxide",
    });
  });
  p.push({ geo: "box", args: [0.1, 0.14, 1.5], pos: [0, 0.92, 0], dir: [0, 1, 0], mat: "dark" });
  return p;
}

const PART_SETS = [frameParts, stairParts, gateParts, pergolaParts, roofParts];

/* ---------- animated object ---------- */

function ServiceObject({
  parts,
  index,
  activeRef,
  explodeRef,
  mats,
}: {
  parts: MiniPart[];
  index: number;
  activeRef: MutableRefObject<number>;
  explodeRef: MutableRefObject<number>;
  mats: ReturnType<typeof useMats>;
}) {
  const group = useRef<THREE.Group>(null);
  const children = useRef<(THREE.Group | null)[]>([]);
  const explode = useRef(0);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const isActive = activeRef.current === index;
    easing.damp3(g.scale, isActive ? [1, 1, 1] : [0.001, 0.001, 0.001], 0.22, delta);
    g.visible = g.scale.x > 0.01;
    if (!g.visible) return;

    g.rotation.y += delta * 0.35;
    easing.damp(explode, "current", isActive ? explodeRef.current : 0, 0.28, delta);

    const e = explode.current;
    for (let i = 0; i < parts.length; i++) {
      const c = children.current[i];
      if (!c) continue;
      const d = parts[i];
      c.position.set(
        d.pos[0] + d.dir[0] * e * 0.75,
        d.pos[1] + d.dir[1] * e * 0.75,
        d.pos[2] + d.dir[2] * e * 0.75,
      );
    }
  });

  return (
    <group ref={group} scale={0.001}>
      {parts.map((d, i) => (
        <group
          key={i}
          ref={(el) => {
            children.current[i] = el;
          }}
          position={d.pos}
          rotation={d.rot ?? [0, 0, 0]}
        >
          <mesh material={mats[d.mat ?? "steel"]}>
            {d.geo === "box" ? (
              <boxGeometry args={d.args as [number, number, number]} />
            ) : (
              <cylinderGeometry args={d.args as [number, number, number, number]} />
            )}
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SceneInner({
  activeRef,
  explodeRef,
}: {
  activeRef: MutableRefObject<number>;
  explodeRef: MutableRefObject<number>;
}) {
  const mats = useMats();
  const sets = useMemo(() => PART_SETS.map((f) => f()), []);
  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight intensity={0.5} color="#b9c2d0" groundColor="#1a1a1e" />
      <directionalLight position={[4, 6, 3]} intensity={2.6} color="#e8ecf4" />
      <pointLight position={[-5, 1, -2]} intensity={16} color="#ff4d00" distance={20} decay={2} />
      {sets.map((parts, i) => (
        <ServiceObject
          key={i}
          parts={parts}
          index={i}
          activeRef={activeRef}
          explodeRef={explodeRef}
          mats={mats}
        />
      ))}
      <ContactShadows position={[0, -1.35, 0]} opacity={0.55} scale={8} blur={2.4} far={3} resolution={512} color="#000000" />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.8} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 2, 1]} color="#dde3ec" />
        <Lightformer intensity={1.6} position={[-4, 2, 4]} rotation-y={Math.PI / 3} scale={[5, 1.4, 1]} color="#bcc4d0" />
        <Lightformer intensity={1.0} position={[5, 1, -3]} rotation-y={-Math.PI / 3} scale={[4, 1, 1]} color="#ff6a2a" />
      </Environment>
    </>
  );
}

export default function ExpertiseScene({
  activeRef,
  explodeRef,
}: {
  activeRef: MutableRefObject<number>;
  explodeRef: MutableRefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ fov: 34, position: [0, 0.4, 5.4] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <SceneInner activeRef={activeRef} explodeRef={explodeRef} />
    </Canvas>
  );
}
