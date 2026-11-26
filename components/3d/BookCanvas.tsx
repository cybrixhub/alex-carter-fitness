"use client";

import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  DoubleSide,
  MathUtils,
  MeshStandardMaterial,
  type Group,
  type Material,
  type Texture,
} from "three";
import { loadFonts, makeBack, makeCover, makePages, makeSpine, readFonts } from "./bookTextures";

/* Book proportions (roughly a 6×9in hardcover). */
const BW = 1.5;
const BH = 2.2;
const T = 0.34;
const BOARD = 0.032;
const INSET = 0.045;

type Pointer = { x: number; y: number; last: number };

type Textures = {
  cover: Texture;
  coverRough: Texture;
  back: Texture;
  spine: Texture;
  pagesV: Texture;
  pagesH: Texture;
};

function useBookTextures() {
  const [tex, setTex] = useState<Textures | null>(null);
  useEffect(() => {
    let cancelled = false;
    let made: Textures | null = null;
    const fonts = readFonts();
    loadFonts(fonts).then(() => {
      if (cancelled) return;
      const cover = makeCover(fonts);
      const spine = makeSpine(fonts);
      spine.center.set(0.5, 0.5);
      spine.rotation = Math.PI / 2;
      made = {
        cover: cover.map,
        coverRough: cover.roughnessMap,
        back: makeBack(fonts),
        spine,
        pagesV: makePages(true),
        pagesH: makePages(false),
      };
      setTex(made);
    });
    return () => {
      cancelled = true;
      if (made) Object.values(made).forEach((t) => t.dispose());
    };
  }, []);
  return tex;
}

function Book({ tex, pointer, reduced }: { tex: Textures; pointer: RefObject<Pointer>; reduced: boolean }) {
  const group = useRef<Group>(null);
  const intro = useRef(reduced ? 1 : 0);

  const mats = useMemo(() => {
    const board = new MeshStandardMaterial({ color: "#0d0f0d", roughness: 0.82 });
    const front = new MeshStandardMaterial({
      map: tex.cover,
      roughness: 0.9,
      roughnessMap: tex.coverRough,
      metalness: 0.08,
    });
    const back = new MeshStandardMaterial({ map: tex.back, roughness: 0.88 });
    const spine = new MeshStandardMaterial({ map: tex.spine, roughness: 0.85, side: DoubleSide });
    const pagesV = new MeshStandardMaterial({ map: tex.pagesV, roughness: 0.95 });
    const pagesH = new MeshStandardMaterial({ map: tex.pagesH, roughness: 0.95 });
    const paper = new MeshStandardMaterial({ color: "#efebe0", roughness: 0.95 });
    return { board, front, back, spine, pagesV, pagesH, paper };
  }, [tex]);

  useEffect(() => () => Object.values(mats).forEach((m: Material) => m.dispose()), [mats]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    intro.current = Math.min(1, intro.current + dt * 0.55);
    const e = 1 - Math.pow(1 - intro.current, 3);

    const p = pointer.current;
    const idle = !p || performance.now() - p.last > 2500;
    const t = state.clock.elapsedTime;
    const px = idle ? Math.sin(t * 0.45) * 0.55 : p.x;
    const py = idle ? Math.sin(t * 0.3) * 0.25 : p.y;

    const targetY = -0.42 + px * 0.6 - (1 - e) * 2.2;
    const targetX = py * 0.2 + 0.04;
    const k = reduced ? 20 : 3.5;
    g.rotation.y = MathUtils.damp(g.rotation.y, targetY, k, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, targetX, k, dt);
    g.position.y = -(1 - e) * 0.9;
  });

  // BoxGeometry face order: +x, -x, +y, -y, +z, -z
  const frontMats = [mats.board, mats.board, mats.board, mats.board, mats.front, mats.board];
  const backMats = [mats.board, mats.board, mats.board, mats.board, mats.board, mats.back];
  const pageMats = [mats.pagesV, mats.paper, mats.pagesH, mats.pagesH, mats.paper, mats.paper];

  return (
    <group ref={group} rotation={[0.04, -2.6, 0]}>
      {/* Page block */}
      <mesh material={pageMats} position={[INSET / 2 - 0.012, 0, 0]}>
        <boxGeometry args={[BW - INSET, BH - INSET * 1.2, T - BOARD * 2]} />
      </mesh>
      {/* Front board */}
      <mesh material={frontMats} position={[0, 0, T / 2 - BOARD / 2]}>
        <boxGeometry args={[BW, BH, BOARD]} />
      </mesh>
      {/* Back board */}
      <mesh material={backMats} position={[0, 0, -(T / 2 - BOARD / 2)]}>
        <boxGeometry args={[BW, BH, BOARD]} />
      </mesh>
      {/* Rounded spine */}
      <mesh material={mats.spine} position={[-BW / 2, 0, 0]} scale={[0.32, 1, 1]}>
        <cylinderGeometry args={[T / 2, T / 2, BH, 32, 1, true, Math.PI, Math.PI]} />
      </mesh>
    </group>
  );
}

export default function BookCanvas({
  active,
  onReady,
}: {
  active: boolean;
  onReady: () => void;
}) {
  const tex = useBookTextures();
  const pointer = useRef<Pointer>({ x: 0, y: 0, last: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (tex) onReady();
  }, [tex, onReady]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      const x = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 0.8;
      const y = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 0.8;
      pointer.current = {
        x: MathUtils.clamp(x, -1, 1),
        y: MathUtils.clamp(y, -1, 1),
        last: performance.now(),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.05, 5.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.35} />
        <spotLight position={[-3.5, 4, 5]} angle={0.45} penumbra={0.8} intensity={60} color="#fffaf0" />
        <pointLight position={[3, -1, -2.5]} intensity={8} color="#d7ff35" />
        <directionalLight position={[2.5, 1.5, 3]} intensity={0.7} />

        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.4} position={[-3, 2, 3]} scale={[3, 5, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[3, 0, 4]} scale={[2, 4, 1]} />
          <Lightformer form="ring" intensity={1.5} color="#d7ff35" position={[2, 3, -3]} scale={2} />
        </Environment>

        {tex && (
          <Float speed={reduced ? 0 : 1.3} rotationIntensity={0.18} floatIntensity={0.55} floatingRange={[-0.06, 0.06]}>
            <Book tex={tex} pointer={pointer} reduced={reduced} />
          </Float>
        )}

        <ContactShadows position={[0, -1.55, 0]} opacity={0.65} scale={6} blur={2.6} far={2.4} resolution={256} color="#000000" />
      </Canvas>
    </div>
  );
}
