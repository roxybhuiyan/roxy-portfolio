"use client";

import { useEffect, useRef } from "react";

export function GravityDrops() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = layer.current;
    if (!container) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastDrop = -Infinity;

    function emit(event: PointerEvent) {
      if (event.pointerType !== "mouse" || motion.matches || event.timeStamp - lastDrop < 16) return;
      lastDrop = event.timeStamp;
      const drop = document.createElement("i");
      drop.style.left = event.clientX + "px";
      drop.style.top = event.clientY + "px";
      drop.style.setProperty("--drift", (Math.random() * 16 - 8) + "px");
      container!.append(drop);
      drop.addEventListener("animationend", () => drop.remove(), { once: true });
    }

    const clear = () => container.replaceChildren();
    window.addEventListener("pointermove", emit, { passive: true });
    motion.addEventListener("change", clear);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("pointermove", emit);
      motion.removeEventListener("change", clear);
      window.removeEventListener("blur", clear);
      clear();
    };
  }, []);

  return <div className="gravity-drops" ref={layer} aria-hidden="true" />;
}
