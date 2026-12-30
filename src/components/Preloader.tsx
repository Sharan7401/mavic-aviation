"use client";

import React, { useEffect, useState } from "react";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let val = 0;
    const interval = window.setInterval(() => {
      val = Math.min(100, val + Math.floor(Math.random() * 22 + 12));
      setProgress(val);
      if (val >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setDone(true), 220);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <output
      aria-label="Loading"
      aria-busy={!done}
      className="fixed inset-0 z-120 block pointer-events-auto transition-opacity duration-500"
      style={{ opacity: progress >= 100 ? 0 : 1 }}
    >
      <div className="absolute inset-0 bg-[#FFFFFF]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2">
        <div className="flex items-center justify-center font-mono text-[13px] text-[#199DC7] leading-5">
          <span className="inline-block">{progress}</span>
        </div>
      </div>
    </output>
  );
}
