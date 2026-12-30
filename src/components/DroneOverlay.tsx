"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function DroneModel() {
  const groupRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollStateRef = useRef({
    posX: 0,
    posY: 0.18,
    posZ: 0,
    rotX: 0.18,
    rotY: -0.35,
    rotZ: 0.04,
    scale: 1.0,
    visible: 1,
  });

  const { scene } = useGLTF("/drone/drone.glb", "/draco/");

  const { normalizedScene, baseScale } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    clone.position.sub(center);
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    return {
      normalizedScene: clone,
      baseScale: 1.65 / maxDim,
    };
  }, [scene]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const heroEl = document.getElementById("hero");
      const introEl = document.getElementById("intro-section");
      const gearEl = document.getElementById("gear");
      const lockEl = document.getElementById("drone-lock");
      const landingEl = document.getElementById("landing-section");

      const s = scrollStateRef.current;

      if (heroEl && y < heroEl.offsetHeight * 0.85) {
        const p = Math.min(1, y / Math.max(1, heroEl.offsetHeight));
        s.posX = THREE.MathUtils.lerp(0, 0.35, p);
        s.posY = THREE.MathUtils.lerp(0.18, 0.05, p);
        s.rotX = THREE.MathUtils.lerp(0.18, 0.25, p);
        s.rotY = THREE.MathUtils.lerp(-0.35, 0.4, p);
        s.scale = THREE.MathUtils.lerp(1.0, 0.9, p);
        s.visible = 1;
      } else if (introEl && y < introEl.offsetTop + introEl.offsetHeight * 0.9) {
        s.posX = 0.65;
        s.posY = 0.0;
        s.rotX = 0.22;
        s.rotY = 0.55;
        s.scale = 0.95;
        s.visible = 1;
      } else if (gearEl && y < gearEl.offsetTop + gearEl.offsetHeight * 0.9) {
        s.posX = 0.72;
        s.posY = 0.05;
        s.rotX = 0.14;
        s.rotY = -0.65;
        s.scale = 0.9;
        s.visible = 1;
      } else if (lockEl && y < lockEl.offsetTop + lockEl.offsetHeight - vh * 0.3) {
        const p = Math.max(
          0,
          Math.min(1, (y - lockEl.offsetTop) / Math.max(1, lockEl.offsetHeight - vh))
        );
        s.posX = 0;
        s.posY = 0.36;
        s.rotX = 0.16;
        s.rotY = p * Math.PI * 1.4;
        s.scale = 0.82;
        s.visible = 1;
      } else if (
        landingEl &&
        y + vh > landingEl.offsetTop + 120 &&
        y + vh < landingEl.offsetTop + landingEl.offsetHeight + 120
      ) {
        const p = Math.max(
          0,
          Math.min(1, (y + vh - landingEl.offsetTop) / Math.max(1, landingEl.offsetHeight))
        );
        s.posX = 0;
        s.posY = THREE.MathUtils.lerp(0.65, 0.05, p);
        s.rotX = 0.14;
        s.rotY = THREE.MathUtils.lerp(-0.4, 0.15, p);
        s.scale = 0.95;
        s.visible = 1;
      } else {
        s.visible = 0;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const s = scrollStateRef.current;

    const targetScale = s.visible ? s.scale * baseScale : 0.00001;
    g.position.x = THREE.MathUtils.lerp(g.position.x, s.posX + mouseRef.current.x * 0.08, 0.08);
    g.position.y = THREE.MathUtils.lerp(
      g.position.y,
      s.posY + Math.sin(t * 1.6) * 0.03 - mouseRef.current.y * 0.05,
      0.08
    );
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, s.rotX + mouseRef.current.y * 0.08, 0.08);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, s.rotY + mouseRef.current.x * 0.14, 0.08);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, s.rotZ - mouseRef.current.x * 0.04, 0.08);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 0.12));
  });

  return (
    <group ref={groupRef} scale={baseScale}>
      <primitive object={normalizedScene} />
    </group>
  );
}

export function DroneOverlay() {
  return (
    <div
      className="drone-overlay-clip fixed inset-0 z-20 pointer-events-none h-svh w-full"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0.35, 3.8], fov: 36 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 4]} intensity={1.8} />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} />
        <Suspense fallback={null}>
          <Environment files="/drone/drone-env.jpg" />
          <DroneModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
