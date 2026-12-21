"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { TrackId } from "@/lib/tracks";
import { TRACK_MAP } from "@/lib/tracks";

function generateShapes(count: number) {
  const dev = new Float32Array(count * 3);
  const edit = new Float32Array(count * 3);
  const design = new Float32Array(count * 3);
  const marketing = new Float32Array(count * 3);

  const side = Math.ceil(Math.cbrt(count));
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // Dev: crisp 3D grid cube
    const gx = (i % side) / side - 0.5;
    const gy = (Math.floor(i / side) % side) / side - 0.5;
    const gz = Math.floor(i / (side * side)) / side - 0.5;
    dev[i3] = gx * 3.2;
    dev[i3 + 1] = gy * 3.2;
    dev[i3 + 2] = gz * 3.2;

    // Edit: wide timeline waveform / filmstrip ribbon
    const wx = (t - 0.5) * 5.6;
    const lane = ((i % 5) - 2) * 0.42;
    const wave = Math.sin(t * Math.PI * 10 + i * 0.05) * 0.55;
    edit[i3] = wx;
    edit[i3 + 1] = lane + wave * 0.55;
    edit[i3 + 2] = Math.cos(t * Math.PI * 8) * 0.45;

    // Design: sculpted torus knot / ring
    const angle = t * Math.PI * 2 * 6;
    const radius = 1.65 + 0.45 * Math.cos(angle * 0.5);
    design[i3] = radius * Math.cos(angle * 0.333);
    design[i3 + 1] = radius * Math.sin(angle * 0.333);
    design[i3 + 2] = 0.65 * Math.sin(angle * 1.5);

    // Growth / Marketing: ascending funnel cone
    const h = (t - 0.5) * 3.6; // bottom narrow -> top wide
    const r = 0.28 + Math.pow(t, 1.15) * 2.15;
    const theta = i * 2.39996; // golden angle
    marketing[i3] = Math.cos(theta) * r;
    marketing[i3 + 1] = h;
    marketing[i3 + 2] = Math.sin(theta) * r;
  }

  return { dev, edit, design, marketing };
}

function MorphParticles({
  activeTrack,
  count,
}: {
  activeTrack: TrackId;
  count: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const shapes = useMemo(() => generateShapes(count), [count]);
  const positions = useMemo(() => new Float32Array(shapes.dev), [shapes]);
  const targetColor = useMemo(() => new THREE.Color(TRACK_MAP.dev.color), []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const attr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const target = shapes[activeTrack];
    const speed = Math.min(1, delta * 3.8);

    for (let i = 0; i < arr.length; i++) {
      arr[i] += (target[i] - arr[i]) * speed;
    }
    attr.needsUpdate = true;

    const elapsed = state.clock.getElapsedTime();
    pts.rotation.y = elapsed * 0.14 + state.pointer.x * 0.28;
    pts.rotation.x = Math.sin(elapsed * 0.2) * 0.12 - state.pointer.y * 0.2;

    if (materialRef.current) {
      targetColor.set(TRACK_MAP[activeTrack].color);
      materialRef.current.color.lerp(targetColor, Math.min(1, delta * 4.5));
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        color={TRACK_MAP[activeTrack].color}
        size={0.042}
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function ParticleScene({
  activeTrack,
  isMobile = false,
}: {
  activeTrack: TrackId;
  isMobile?: boolean;
}) {
  const count = isMobile ? 550 : 1200;

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 48 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <MorphParticles activeTrack={activeTrack} count={count} />
      </Canvas>
    </div>
  );
}
