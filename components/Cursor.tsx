"use client";
import { useEffect, useRef } from "react";
import { startCursor } from "@/lib/cursor";
export default function Cursor() {
  const r = useRef<HTMLCanvasElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!r.current || !marker.current || !window.matchMedia("(any-hover: hover)").matches) return;
    return startCursor(r.current, marker.current);
  }, []);
  return (
    <>
      <canvas ref={r} aria-hidden className="pointer-events-none fixed inset-0 z-[100] h-screen w-screen" />
      <div ref={marker} aria-hidden className="cursor-marker" data-hovered="false">
        <span className="cursor-ring"><i className="cursor-dot" /></span>
      </div>
    </>
  );
}
