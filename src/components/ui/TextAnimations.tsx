"use client";

import React, { useEffect, useRef, useState } from "react";
import { Rive, RuntimeLoader } from "@rive-app/canvas";

if (typeof window !== "undefined") {
  RuntimeLoader.setWasmUrl("/rive/rive-canvas-2.38.5.wasm");
}

export function SplitRevealText({
  text,
  className = "",
  mutedColor = "#c7dde6",
  activeColor = "#199DC7",
  immediate = false,
}: {
  text: string;
  className?: string;
  mutedColor?: string;
  activeColor?: string;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(immediate ? 1 : 0);

  useEffect(() => {
    if (immediate) {
      setProgress(1);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.92;
      const end = vh * 0.38;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [immediate]);

  const chars = text.split("");
  const total = chars.length;

  return (
    <span ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wIdx, wordsArr) => {
          const offset = wordsArr.slice(0, wIdx).join(" ").length + (wIdx > 0 ? 1 : 0);
          return (
            <React.Fragment key={wIdx}>
              <span className="inline-block whitespace-nowrap">
                {word.split("").map((ch, cIdx) => {
                  const idx = offset + cIdx;
                  const threshold = idx / Math.max(1, total);
                  const active = progress >= threshold;
                  return (
                    <span
                      key={cIdx}
                      style={{
                        color: active ? activeColor : mutedColor,
                        transition: "color 220ms ease-out",
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
              {wIdx < wordsArr.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </span>
    </span>
  );
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export function ScrambleText({
  text,
  triggerOnHover = false,
  className = "",
}: {
  text: string;
  triggerOnHover?: boolean;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    let step = 0;
    const maxSteps = Math.max(8, text.length);
    timerRef.current = window.setInterval(() => {
      step += 1;
      const revealed = Math.floor((step / maxSteps) * text.length);
      const next = text
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < revealed) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");
      setDisplay(next);
      if (step >= maxSteps) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}
    >
      <span aria-hidden="true" style={{ visibility: "hidden" }}>
        {text}
      </span>
      <span style={{ position: "absolute", inset: 0, visibility: "visible" }}>
        {display}
      </span>
    </span>
  );
}

export function RiveCanvas({
  src,
  className = "size-full",
  autoplay = true,
}: {
  src: string;
  className?: string;
  autoplay?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let instance: Rive | null = null;
    try {
      instance = new Rive({
        src,
        canvas,
        autoplay,
        onLoad: () => {
          instance?.resizeDrawingSurfaceToCanvas();
        },
      });
    } catch {
      // Fallback silently
    }
    const onResize = () => instance?.resizeDrawingSurfaceToCanvas();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      instance?.cleanup();
    };
  }, [src, autoplay]);

  return <canvas ref={canvasRef} className={className} />;
}
