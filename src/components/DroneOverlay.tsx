"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const PROPELLER_NAMES = [
  "FL_Propeller",
  "FL_Propeller_2",
  "FR_Propeller_1",
  "FR_Propeller_3",
  "RL_Propeller",
  "RL_Propeller_2",
  "RR_Propeller",
  "RR_Propeller_2",
];

function AnimatedDroneModel({
  onVisibilityChange,
}: {
  onVisibilityChange: (visible: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetTimeRef = useRef(3.8);
  const currentTimeRef = useRef(0.2);
  const visibleRef = useRef(true);

  const scrollStateRef = useRef({
    posX: 0,
    posY: 0.14,
    rotX: 0.2,
    rotY: -0.35,
    rotZ: 0.04,
    scale: 1.0,
    visible: 1,
  });

  const { scene, animations } = useGLTF("/drone/drone.glb", "/draco/");

  const { mixer, action, propellers, gimbalYaw, gimbalPitch, baseScale, centerOffset, maxTime } =
    useMemo(() => {
      const m = new THREE.AnimationMixer(scene);
      const clip = animations[0];
      const duration = clip ? clip.duration : 34.58;
      let act: THREE.AnimationAction | null = null;
      if (clip) {
        act = m.clipAction(clip);
        act.play();
        act.paused = true;
        act.time = 3.8;
      }

      // Evaluate at t=3.8s (unfolded pose) to measure bounding box accurately
      m.update(0);
      scene.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(scene);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);

      const props: THREE.Object3D[] = [];
      let yaw: THREE.Object3D | null = null;
      let pitch: THREE.Object3D | null = null;

      scene.traverse((obj) => {
        if (PROPELLER_NAMES.includes(obj.name)) props.push(obj);
        if (obj.name === "Camera_leftRight") yaw = obj;
        if (obj.name === "Camera_ UPDOWN") pitch = obj;
      });

      return {
        mixer: m,
        action: act,
        propellers: props,
        gimbalYaw: yaw as THREE.Object3D | null,
        gimbalPitch: pitch as THREE.Object3D | null,
        baseScale: 2.0 / maxDim,
        centerOffset: center.negate(),
        maxTime: duration,
      };
    }, [scene, animations]);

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
      let nextTime = 3.8;

      if (heroEl && y < heroEl.offsetHeight * 0.85) {
        const p = Math.min(1, y / Math.max(1, heroEl.offsetHeight));
        s.posX = THREE.MathUtils.lerp(0, 0.35, p);
        s.posY = THREE.MathUtils.lerp(0.14, 0.04, p);
        s.rotX = THREE.MathUtils.lerp(0.2, 0.28, p);
        s.rotY = THREE.MathUtils.lerp(-0.35, 0.35, p);
        s.scale = THREE.MathUtils.lerp(1.0, 0.92, p);
        s.visible = 1;
        nextTime = THREE.MathUtils.lerp(3.8, 7.5, p);
      } else if (introEl && y < introEl.offsetTop + introEl.offsetHeight * 0.9) {
        const p = Math.max(
          0,
          Math.min(1, (y - introEl.offsetTop) / Math.max(1, introEl.offsetHeight))
        );
        s.posX = 0.62;
        s.posY = 0.0;
        s.rotX = 0.25;
        s.rotY = THREE.MathUtils.lerp(0.45, 0.9, p);
        s.scale = 0.95;
        s.visible = 1;
        nextTime = THREE.MathUtils.lerp(7.5, 13.0, p);
      } else if (gearEl && y < gearEl.offsetTop + gearEl.offsetHeight * 0.9) {
        const p = Math.max(
          0,
          Math.min(1, (y - gearEl.offsetTop) / Math.max(1, gearEl.offsetHeight))
        );
        s.posX = -0.65;
        s.posY = 0.05;
        s.rotX = 0.16;
        s.rotY = THREE.MathUtils.lerp(0.3, 0.8, p);
        s.scale = 0.9;
        s.visible = 1;
        nextTime = THREE.MathUtils.lerp(13.0, 18.5, p);
      } else if (lockEl && y < lockEl.offsetTop + lockEl.offsetHeight - vh * 0.25) {
        const p = Math.max(
          0,
          Math.min(1, (y - lockEl.offsetTop) / Math.max(1, lockEl.offsetHeight - vh * 0.25))
        );
        s.posX = 0;
        s.posY = 0.34;
        s.rotX = 0.18;
        s.rotY = p * Math.PI * 1.5;
        s.scale = 0.85;
        s.visible = 1;
        nextTime = THREE.MathUtils.lerp(18.5, 28.0, p);
      } else if (
        landingEl &&
        y + vh > landingEl.offsetTop + 100 &&
        y + vh < landingEl.offsetTop + landingEl.offsetHeight + 140
      ) {
        const p = Math.max(
          0,
          Math.min(1, (y + vh - landingEl.offsetTop) / Math.max(1, landingEl.offsetHeight))
        );
        s.posX = 0;
        s.posY = THREE.MathUtils.lerp(0.6, 0.04, p);
        s.rotX = 0.16;
        s.rotY = THREE.MathUtils.lerp(-0.35, 0.15, p);
        s.scale = 0.95;
        s.visible = 1;
        nextTime = THREE.MathUtils.lerp(28.0, maxTime - 0.1, p);
      } else {
        s.visible = 0;
      }

      targetTimeRef.current = Math.max(0, Math.min(maxTime - 0.05, nextTime));
      const nextVis = s.visible === 1;
      if (visibleRef.current !== nextVis) {
        visibleRef.current = nextVis;
        onVisibilityChange(nextVis);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [maxTime, onVisibilityChange]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    currentTimeRef.current = THREE.MathUtils.lerp(
      currentTimeRef.current,
      targetTimeRef.current,
      0.08
    );
    if (action) {
      action.time = currentTimeRef.current;
    }
    mixer.update(0);

    // Spin propellers continuously
    for (const p of propellers) {
      p.rotation.y += delta * 28;
    }

    // Subtle mouse-reactive gimbal
    if (gimbalYaw) {
      gimbalYaw.rotation.y = mouseRef.current.x * 0.28;
    }
    if (gimbalPitch) {
      gimbalPitch.rotation.x = mouseRef.current.y * 0.2;
    }

    const g = groupRef.current;
    if (!g) return;
    const s = scrollStateRef.current;
    const targetScale = s.visible ? s.scale * baseScale : 0.00001;

    g.position.x = THREE.MathUtils.lerp(g.position.x, s.posX + mouseRef.current.x * 0.08, 0.08);
    g.position.y = THREE.MathUtils.lerp(
      g.position.y,
      s.posY + Math.sin(t * 1.8) * 0.03 - mouseRef.current.y * 0.05,
      0.08
    );
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, s.rotX + mouseRef.current.y * 0.08, 0.08);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, s.rotY + mouseRef.current.x * 0.16, 0.08);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, s.rotZ - mouseRef.current.x * 0.04, 0.08);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 0.12));
  });

  return (
    <group ref={groupRef} scale={baseScale}>
      <group position={[centerOffset.x, centerOffset.y, centerOffset.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export function DroneOverlay() {
  const [visible, setVisible] = useState(true);

  return (
    <div
      className="drone-overlay-clip fixed inset-0 z-20 pointer-events-none h-svh w-full transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0.35, 3.8], fov: 36 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 4]} intensity={1.8} />
        <directionalLight position={[-4, 2, -2]} intensity={0.7} />
        <Suspense fallback={null}>
          <Environment files="/drone/drone-env.jpg" />
          <AnimatedDroneModel onVisibilityChange={setVisible} />
        </Suspense>
      </Canvas>
    </div>
  );
}
