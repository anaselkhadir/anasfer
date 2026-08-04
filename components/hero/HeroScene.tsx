"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Grid } from "@react-three/drei";
import { easing } from "maath";
import * as THREE from "three";
import {
  buildStructure,
  partProgress,
  timeline,
  type PartDef,
} from "./structure";

type ProgressRef = MutableRefObject<number>;

/* ---------- geometry helpers ---------- */

const I_W = 0.3;
const I_H = 0.42;
const I_TF = 0.05;
const I_TW = 0.035;

function makeIBeam(length: number, axis: "x" | "y" | "z"): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  const w = I_W / 2;
  const h = I_H / 2;
  s.moveTo(-w, h);
  s.lineTo(w, h);
  s.lineTo(w, h - I_TF);
  s.lineTo(I_TW / 2, h - I_TF);
  s.lineTo(I_TW / 2, -h + I_TF);
  s.lineTo(w, -h + I_TF);
  s.lineTo(w, -h);
  s.lineTo(-w, -h);
  s.lineTo(-w, -h + I_TF);
  s.lineTo(-I_TW / 2, -h + I_TF);
  s.lineTo(-I_TW / 2, h - I_TF);
  s.lineTo(-w, h - I_TF);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -length / 2);
  if (axis === "y") geo.rotateX(-Math.PI / 2);
  if (axis === "x") geo.rotateY(Math.PI / 2);
  return geo;
}

function usePartGeometry(def: PartDef): THREE.BufferGeometry {
  return useMemo(() => {
    switch (def.kind) {
      case "ibeam":
        return makeIBeam(def.size as number, def.axis ?? "z");
      case "box": {
        const [w, h, d] = def.size as [number, number, number];
        return new THREE.BoxGeometry(w, h, d);
      }
      case "rod": {
        const g = new THREE.CylinderGeometry(0.035, 0.035, def.size as number, 10);
        return g;
      }
      case "bolt":
        return new THREE.CylinderGeometry(0.055, 0.055, 0.09, 6);
    }
  }, [def]);
}

/* ---------- materials ---------- */

function useMaterials() {
  return useMemo(() => {
    const steel = new THREE.MeshStandardMaterial({
      color: "#aeb4bd",
      metalness: 0.88,
      roughness: 0.34,
    });
    const dark = new THREE.MeshStandardMaterial({
      color: "#565b64",
      metalness: 0.8,
      roughness: 0.46,
    });
    const plate = new THREE.MeshStandardMaterial({
      color: "#3a3e45",
      metalness: 0.82,
      roughness: 0.5,
    });
    const bolt = new THREE.MeshStandardMaterial({
      color: "#d9dde3",
      metalness: 0.92,
      roughness: 0.22,
    });
    /* red-oxide shop primer on plates: the brand accent, in the steel itself */
    const oxide = new THREE.MeshStandardMaterial({
      color: "#b8410e",
      metalness: 0.35,
      roughness: 0.55,
    });
    return { steel, dark, plate, bolt, oxide };
  }, []);
}

/* ---------- structure ---------- */

function Structure({ progressRef }: { progressRef: ProgressRef }) {
  const defs = useMemo(() => buildStructure(), []);
  const materials = useMaterials();
  const wrappers = useRef<(THREE.Group | null)[]>([]);
  const inners = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const t = progressRef.current;
    const tl = timeline(t);

    for (let i = 0; i < defs.length; i++) {
      const d = defs[i];
      const g = wrappers.current[i];
      if (!g) continue;
      const p = partProgress(d.cls, tl.explode);
      g.position.set(
        d.position[0] + d.dir[0] * d.dist * p,
        d.position[1] + d.dir[1] * d.dist * p,
        d.position[2] + d.dir[2] * d.dist * p,
      );
      if (d.cls === "bolt") {
        const m = inners.current[i];
        if (m) m.rotation.y = p * Math.PI * 6; // unscrew
      }
    }

    /* camera rig: orbit driven by scroll, softened by damping */
    const idle = Math.sin(state.clock.elapsedTime * 0.16) * 0.035;
    const az = tl.azimuth + idle + state.pointer.x * 0.06;
    const px = Math.sin(az) * tl.radius;
    const pz = Math.cos(az) * tl.radius;
    const py = tl.height + state.pointer.y * 0.5;
    easing.damp3(state.camera.position, [px, py, pz], 0.28, delta);
    state.camera.lookAt(0, tl.lookY, 0);
  });

  return (
    <group>
      {defs.map((d, i) => (
        <group
          key={d.key}
          ref={(el) => {
            wrappers.current[i] = el;
          }}
          position={d.position}
          rotation={d.rotation}
        >
          <PartMesh
            def={d}
            material={materials[d.material]}
            innerRef={(el) => {
              inners.current[i] = el;
            }}
          />
        </group>
      ))}
    </group>
  );
}

function PartMesh({
  def,
  material,
  innerRef,
}: {
  def: PartDef;
  material: THREE.Material;
  innerRef: (el: THREE.Mesh | null) => void;
}) {
  const geometry = usePartGeometry(def);
  return (
    <mesh
      ref={innerRef}
      geometry={geometry}
      material={material}
      castShadow
      receiveShadow
    />
  );
}

/* ---------- lights that respond to the timeline ---------- */

function Rig({ progressRef }: { progressRef: ProgressRef }) {
  const ember = useRef<THREE.PointLight>(null);
  useFrame(() => {
    const tl = timeline(progressRef.current);
    if (ember.current) ember.current.intensity = 14 + 60 * tl.mid;
  });
  return (
    <>
      <ambientLight intensity={0.32} />
      <hemisphereLight intensity={0.35} color="#b9c2d0" groundColor="#1a1a1e" />
      <directionalLight
        position={[7, 11, 5]}
        intensity={3.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-bias={-0.0004}
        color="#e8ecf4"
      />
      <directionalLight position={[-8, 4, -6]} intensity={0.5} color="#7d8aa0" />
      <pointLight
        ref={ember}
        position={[-7.5, 1.4, -3]}
        color="#ff4d00"
        distance={34}
        decay={2}
      />
    </>
  );
}

function Ground() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[60, 48]} />
        <meshStandardMaterial color="#0e0e10" metalness={0.1} roughness={0.94} />
      </mesh>
      <Grid
        position={[0, 0.02, 0]}
        infiniteGrid
        cellSize={0.6}
        sectionSize={3}
        cellThickness={0.5}
        sectionThickness={1}
        cellColor="#17171b"
        sectionColor="#26262c"
        fadeDistance={32}
        fadeStrength={2.6}
      />
    </>
  );
}

export default function HeroScene({
  progressRef,
}: {
  progressRef: ProgressRef;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ fov: 38, position: [8.6, 3.1, 11.1], near: 0.5, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#0b0b0c"]} />
      <fog attach="fog" args={["#0b0b0c", 20, 48]} />
      <Rig progressRef={progressRef} />
      <Structure progressRef={progressRef} />
      <Ground />
      <Environment resolution={256} frames={1}>
        <Lightformer
          intensity={3.2}
          position={[0, 7, 0]}
          rotation-x={Math.PI / 2}
          scale={[13, 2.4, 1]}
          color="#dde3ec"
        />
        <Lightformer
          intensity={1.8}
          position={[-6, 3, 4]}
          rotation-y={Math.PI / 3}
          scale={[6, 1.6, 1]}
          color="#bcc4d0"
        />
        <Lightformer
          intensity={1.4}
          position={[6, 3.5, 5]}
          rotation-y={-Math.PI / 4}
          scale={[6, 1.4, 1]}
          color="#c8ccd4"
        />
        <Lightformer
          intensity={1.1}
          position={[7, 2, -4]}
          rotation-y={-Math.PI / 3}
          scale={[5, 1.2, 1]}
          color="#ff6a2a"
        />
      </Environment>
    </Canvas>
  );
}
