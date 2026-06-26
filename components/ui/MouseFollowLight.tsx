"use client";
import { useEffect, useRef } from "react";

export default function MouseFollowLight() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!lightRef.current) return;
      lightRef.current.style.left = `${e.clientX}px`;
      lightRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={lightRef}
      className="pointer-events-none fixed z-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(99,102,241,0.06) 0%, rgba(139,92,246,0.04) 40%, transparent 70%)",
        transition: "left 0.1s ease, top 0.1s ease",
      }}
    />
  );
}