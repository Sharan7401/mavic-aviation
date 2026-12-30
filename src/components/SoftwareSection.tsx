"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { ScrambleText, SplitRevealText } from "./ui/TextAnimations";

interface Hotspot {
  id: string;
  num: string;
  title: string;
  desc: string;
  domain: string;
  riskBars: number;
  accuracyLabel: string;
  status: string;
  left: string;
  top: string;
  loadBars: number[];
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "01",
    num: "01",
    title: "Aerial Mapping & Inspections",
    desc: "Aerial mapping and inspections combine cutting-edge technology with advanced data analysis to provide accurate and efficient solutions.",
    domain: "Air",
    riskBars: 3,
    accuracyLabel: "Millimeter-level",
    status: "Active Service",
    left: "8.4%",
    top: "calc(13.2% + 26px)",
    loadBars: [45, 58, 66, 74, 82, 78, 88, 85, 79, 90, 94, 92],
  },
  {
    id: "02",
    num: "02",
    title: "High-Resolution Hydrographic Surveys",
    desc: "Our high-resolution hydrographic surveys deliver precise and comprehensive insights into underwater and coastal environments.",
    domain: "Surface",
    riskBars: 2,
    accuracyLabel: "High-Resolution",
    status: "Active Service",
    left: "30%",
    top: "calc(73% + 26px)",
    loadBars: [35, 44, 52, 60, 68, 72, 76, 71, 69, 78, 82, 80],
  },
  {
    id: "03",
    num: "03",
    title: "Underwater Visual Inspection",
    desc: "Our underwater visual inspection services offer unparalleled expertise and precision for assessing submerged structures and environments.",
    domain: "Subsea",
    riskBars: 2,
    accuracyLabel: "HD Visual",
    status: "Active Service",
    left: "22%",
    top: "calc(42% + 26px)",
    loadBars: [40, 48, 56, 65, 72, 70, 77, 81, 75, 83, 86, 84],
  },
];

function TerrainMesh() {
  const { scene } = useGLTF("/software/NewTerreain_006.glb", "/draco/");
  const scanRef = useRef<THREE.Mesh>(null);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const texLoader = new THREE.TextureLoader();
    const tex = texLoader.load("/software/PXGwhite.jpg");
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          map: tex,
          color: new THREE.Color("#e4f2f7"),
          roughness: 0.78,
          metalness: 0.08,
          wireframe: false,
        });
      }
    });
    return clone;
  }, [scene]);

  useFrame(({ clock }) => {
    if (scanRef.current) {
      const t = clock.getElapsedTime();
      scanRef.current.position.z = ((t * 1.4) % 10) - 5;
    }
  });

  return (
    <group position={[0, -0.6, 0]} rotation={[0.18, -0.35, 0]} scale={1.15}>
      <primitive object={clonedScene} />
      <mesh ref={scanRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.25, 0]}>
        <planeGeometry args={[18, 0.14]} />
        <meshBasicMaterial color="#199DC7" transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function SoftwareSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const selectedHotspot = HOTSPOTS.find((h) => h.id === selectedId) || null;

  return (
    <section
      ref={sectionRef}
      id="software"
      className="relative flex flex-col items-center bg-[#FFFFFF] px-2 md:px-4 dsk:px-6"
    >
      <div className="flex w-full flex-col items-end gap-6 border-t border-[#199DC7]/24 pt-8 pb-4 dsk:flex-row dsk:items-start dsk:justify-between dsk:gap-0 dsk:pt-30 dsk:pb-20">
        <h2
          id="software-title"
          className="order-last w-full font-light text-[80px] leading-[80px] tracking-[-4px] md:text-[120px] md:leading-[120px] md:tracking-[-8px] dsk:order-0 dsk:w-auto dsk:max-w-[1600px] dsk:whitespace-nowrap dsk:tracking-[-13px] dsk:text-[240px] dsk:leading-[220px]"
        >
          <SplitRevealText text="Platform" />
        </h2>
        <div className="order-first flex h-8 shrink-0 items-center justify-center rounded-3xl border border-[#E24C4A]/40 px-4 dsk:order-0">
          <span className="text-center font-mono text-[#E24C4A] text-ui leading-6">6</span>
        </div>
      </div>

      <div className="flex w-full flex-col items-start dsk:flex-row">
        <div className="flex w-full items-center pb-6 dsk:flex-1 dsk:pb-40">
          <div className="flex items-center gap-2">
            <div className="size-1.5 shrink-0 bg-[#E24C4A]" />
            <span className="whitespace-nowrap font-mono text-[#199DC7] text-xs uppercase leading-6 tracking-wide">
              <ScrambleText text="DATA & ANALYTICS" triggerOnHover />
            </span>
          </div>
        </div>

        <div className="grid w-full grid-cols-6 pb-10 text-[#1A252C] dsk:flex-1 dsk:pb-40">
          <span className="inline col-span-6 font-light font-sans text-paragraph leading-10 tracking-sm max-lg:text-xl max-lg:leading-7 max-lg:tracking-[-0.2px]">
            <SplitRevealText
              text="From surface to water and air, Mavic Aviation integrates drone hardware, intelligent software, and visual data processing for actionable insights."
              activeColor="#199DC7"
            />
          </span>
        </div>
      </div>

      <div className="w-[calc(100%+1rem)] md:w-[calc(100%+2rem)] dsk:w-full">
        <div
          className={`relative grid aspect-390/360 w-full transition-[grid-template-columns] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:aspect-1152/992 dsk:aspect-video dsk:h-[min(992px,calc(100vh-76px))] border border-[#199DC7]/20 ${
            selectedHotspot ? "grid-cols-[1fr_0px] dsk:grid-cols-[1fr_420px]" : "grid-cols-[1fr_0px]"
          }`}
        >
          {/* 3D Terrain Canvas */}
          <div className="relative h-full overflow-hidden bg-[#f4fafc]">
            <div
              className="absolute inset-0 transition-opacity duration-1000"
              style={{ opacity: visible ? 1 : 0 }}
            >
              <Canvas camera={{ position: [0, 3.2, 5.2], fov: 40 }} dpr={[1, 2]}>
                <ambientLight intensity={1.1} />
                <directionalLight position={[5, 8, 5]} intensity={1.4} />
                <directionalLight position={[-4, 3, -3]} intensity={0.6} color="#199DC7" />
                <Suspense fallback={null}>
                  <TerrainMesh />
                </Suspense>
              </Canvas>
            </div>

            {/* Hotspots */}
            {HOTSPOTS.map((spot) => {
              const isSelected = selectedId === spot.id;
              return (
                <div
                  key={spot.id}
                  data-topography-ui="true"
                  className="-translate-x-1/2 absolute z-10 hover:z-20 pointer-events-auto"
                  style={{ left: spot.left, top: spot.top }}
                >
                  <div
                    className={`group -translate-y-full relative flex flex-col items-center ease-out transition-[opacity,scale] ${
                      visible ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    }`}
                    style={{ transitionDuration: "400ms" }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(isSelected ? null : spot.id)}
                      aria-label={`Show point ${spot.num}: ${spot.title}`}
                      className={`relative flex size-13 shrink-0 cursor-pointer select-none items-center justify-center rounded-full transition duration-300 max-md:size-11 hover:scale-110 active:scale-95 ${
                        isSelected ? "bg-[#E24C4A] ring-4 ring-[#199DC7]/40" : "bg-[#199DC7]"
                      }`}
                    >
                      <img
                        alt=""
                        draggable={false}
                        width={20}
                        height={20}
                        className={`max-md:size-4.25 transition-transform duration-300 ${
                          isSelected ? "rotate-45" : ""
                        }`}
                        src="/software/plus-small.svg"
                      />
                    </button>

                    {/* Desktop Hover Card */}
                    <div className="bg-[#199DC7] text-left text-[#FFFFFF] absolute top-0 z-30 hidden w-76 transition-[opacity,translate] duration-300 ease-out dsk:block left-18 pointer-events-none translate-y-2 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 shadow-lg">
                      <div className="flex items-center justify-between border-[#FFFFFF]/24 border-b px-4 py-2">
                        <span className="font-mono text-sm leading-6">{spot.num}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedId(null)}
                          aria-label={`Close point ${spot.num} details`}
                          className="cursor-pointer"
                        >
                          <img alt="" width={20} height={20} src="/software/cross-small.svg" />
                        </button>
                      </div>
                      <div className="flex flex-col gap-1 px-4 pt-5 pb-6">
                        <span className="inline text-xl leading-8 tracking-[-0.2px] text-[#FFFFFF]">
                          {spot.title}
                        </span>
                        <p className="text-sm leading-6 text-[#FFFFFF]/90">{spot.desc}</p>
                      </div>
                      <div className="flex items-center justify-between border-[#FFFFFF]/24 border-t px-4 py-2">
                        <span className="font-mono text-sm leading-6">domain:</span>
                        <span className="font-mono text-sm leading-6 uppercase">
                          {spot.domain}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Mobile Bottom Sheet */}
            {selectedHotspot && (
              <div
                className="bg-[#199DC7] text-left text-[#FFFFFF] absolute inset-x-0 bottom-0 z-30 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dsk:hidden"
                data-topography-ui="true"
              >
                <div className="flex items-center justify-between border-[#FFFFFF]/24 border-b px-4 py-2 max-md:px-3 max-md:py-1.5">
                  <span className="font-mono text-sm leading-6 max-md:text-xs max-md:leading-5">
                    {selectedHotspot.num}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label={`Close point ${selectedHotspot.num} details`}
                    className="cursor-pointer"
                  >
                    <img alt="" width={20} height={20} src="/software/cross-small.svg" />
                  </button>
                </div>
                <div className="flex flex-col gap-1 px-4 pt-5 pb-6 max-md:gap-0.5 max-md:px-3 max-md:pt-3 max-md:pb-4">
                  <span className="inline text-base leading-6 tracking-[-0.2px] text-[#FFFFFF]">
                    {selectedHotspot.title}
                  </span>
                  <p className="text-sm leading-6 text-[#FFFFFF]/90 max-md:text-xs max-md:leading-4.5">
                    {selectedHotspot.desc}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Telemetry Aside Panel */}
          <aside className="relative z-10 hidden h-full overflow-hidden bg-[#199DC7] text-[#FFFFFF] dsk:flex dsk:flex-col dsk:justify-between border-l border-[#FFFFFF]/24">
            {selectedHotspot && (
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/24 pb-4">
                    <span className="font-mono text-xs uppercase tracking-wide text-[#FFFFFF]">
                      SERVICE {selectedHotspot.num} // MAVIC AVIATION
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="cursor-pointer p-1 hover:opacity-70"
                      aria-label="Close telemetry panel"
                    >
                      <img alt="" width={20} height={20} src="/software/cross-small.svg" />
                    </button>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-2xl font-light tracking-[-0.4px] text-[#FFFFFF]">
                      {selectedHotspot.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#FFFFFF]/85">
                      {selectedHotspot.desc}
                    </p>
                  </div>

                  <div className="mt-8 bg-[#FFFFFF]/15 p-4">
                    <div className="flex items-center justify-between font-mono text-xs uppercase">
                      <span className="text-[#FFFFFF]/80">PRECISION</span>
                      <span className="text-[#FFFFFF] font-semibold">
                        {selectedHotspot.accuracyLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 bg-[#FFFFFF]/15 p-4">
                    <div className="flex items-center justify-between font-mono text-xs uppercase text-[#FFFFFF]/80">
                      <span>TELEMETRY PROFILE</span>
                      <span>{selectedHotspot.domain}</span>
                    </div>
                    <div className="mt-4 flex h-20 items-end gap-1.5">
                      {selectedHotspot.loadBars.map((val, i) => (
                        <div key={i} className="flex-1 flex flex-col justify-end h-full bg-[#FFFFFF]/20">
                          <div
                            className="w-full bg-[#E24C4A] transition-all duration-500"
                            style={{ height: `${val}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#FFFFFF]/24 pt-4 flex flex-col gap-3 font-mono text-xs uppercase">
                  <div className="flex items-center justify-between">
                    <span className="text-[#FFFFFF]/80">DOMAIN</span>
                    <span className="text-[#FFFFFF]">{selectedHotspot.domain}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#FFFFFF]/80">STATUS</span>
                    <span className="text-[#FFFFFF]">{selectedHotspot.status}</span>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
