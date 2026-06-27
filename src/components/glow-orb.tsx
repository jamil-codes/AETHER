"use client";

import { useEffect, useRef, useCallback } from "react";

/*
 * Production-grade custom cursor system:
 *   1. cursorDot  — small precise dot, snaps to pointer (zero lag)
 *   2. cursorRing — larger ring with spring physics, trails behind
 *   3. cursorGlow — soft ambient glow that follows the ring
 *
 * All three layers use transform3d() on absolutely-positioned fixed elements
 * so there is zero layout cost and GPU compositing handles everything.
 */

/* ---- tuning ---- */
const DOT_SIZE = 8;          // px — the precise center dot
const RING_SIZE = 40;        // px — visible ring diameter
const GLOW_SIZE = 260;       // px — soft ambient glow diameter
const RING_SPRING = 0.18;    // 0‑1  (lower = more lag, higher = snappier)
const GLOW_SPRING = 0.06;    // glow trails further behind the ring
const VELOCITY_INFLUENCE = 0.25; // how much speed stretches the ring

export function GlowOrb() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  /* we keep mutable state in refs so the RAF loop never restarts */
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const glowPos = useRef({ x: -100, y: -100 });
  const velocity = useRef({ x: 0, y: 0 });
  const prevRing = useRef({ x: -100, y: -100 });
  const rafId = useRef(0);
  const hasMoved = useRef(false);
  const isHovering = useRef(false);
  const isClicking = useRef(false);
  const hoverLabel = useRef("");

  /* ------ event listeners ------ */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      hasMoved.current = true;
    };

    const onDown = () => { isClicking.current = true; };
    const onUp = () => { isClicking.current = false; };
    const onLeave = () => { hasMoved.current = false; };
    const onEnter = () => { hasMoved.current = true; };

    /* detect hover on interactive elements */
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor-hover], [data-cursor-label]'
      );
      if (interactive) {
        isHovering.current = true;
        hoverLabel.current = interactive.getAttribute("data-cursor-label") || "";
        document.documentElement.classList.add("cursor-active");
      }
    };
    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor-hover], [data-cursor-label]'
      );
      if (interactive) {
        isHovering.current = false;
        hoverLabel.current = "";
        document.documentElement.classList.remove("cursor-active");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("mouseenter", onEnter, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  /* ------ animation loop ------ */
  const tick = useCallback(() => {
    const { x: mx, y: my } = mouse.current;

    /* dot — instant snap */
    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${mx - DOT_SIZE / 2}px, ${my - DOT_SIZE / 2}px, 0)`;
    }

    /* ring — spring toward mouse */
    const ringX = ringPos.current.x + (mx - ringPos.current.x) * RING_SPRING;
    const ringY = ringPos.current.y + (my - ringPos.current.y) * RING_SPRING;
    velocity.current.x = ringX - prevRing.current.x;
    velocity.current.y = ringY - prevRing.current.y;
    prevRing.current.x = ringX;
    prevRing.current.y = ringY;
    ringPos.current.x = ringX;
    ringPos.current.y = ringY;

    const speed = Math.sqrt(velocity.current.x ** 2 + velocity.current.y ** 2);
    const stretch = Math.min(speed * VELOCITY_INFLUENCE, 14); // max 14 px stretch
    const angle = Math.atan2(velocity.current.y, velocity.current.x);
    const scaleX = 1 + stretch * 0.04;
    const scaleY = 1 - stretch * 0.025;

    if (ringRef.current) {
      const scale = isHovering.current ? 1.55 : 1;
      const clickScale = isClicking.current ? 0.82 : 1;
      ringRef.current.style.transform =
        `translate3d(${ringX - RING_SIZE / 2}px, ${ringY - RING_SIZE / 2}px, 0) ` +
        `rotate(${angle}rad) scale(${scaleX * scale * clickScale}, ${scaleY * scale * clickScale})`;
    }

    /* glow — slow spring toward ring */
    const gx = glowPos.current.x + (ringX - glowPos.current.x) * GLOW_SPRING;
    const gy = glowPos.current.y + (ringY - glowPos.current.y) * GLOW_SPRING;
    glowPos.current.x = gx;
    glowPos.current.y = gy;

    if (glowRef.current) {
      const glowScale = isHovering.current ? 1.4 : 1;
      const clickGlow = isClicking.current ? 0.7 : 1;
      glowRef.current.style.transform =
        `translate3d(${gx - GLOW_SIZE / 2}px, ${gy - GLOW_SIZE / 2}px, 0) scale(${glowScale * clickGlow})`;
    }

    /* label */
    if (labelRef.current) {
      if (hoverLabel.current) {
        labelRef.current.style.opacity = "1";
        labelRef.current.style.transform =
          `translate3d(${mx + 18}px, ${my - 10}px, 0)`;
        labelRef.current.textContent = hoverLabel.current;
      } else {
        labelRef.current.style.opacity = "0";
      }
    }

    rafId.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, [tick]);

  return (
    <>
      {/* ambient glow — softest, slowest */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: GLOW_SIZE,
          height: GLOW_SIZE,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          background: "radial-gradient(circle, var(--accent-glow-strong) 0%, transparent 70%)",
          willChange: "transform",
          opacity: 0.45,
          transform: "translate3d(-130px, -130px, 0)",
        }}
      />

      {/* ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: RING_SIZE,
          height: RING_SIZE,
          borderRadius: "50%",
          border: "1.5px solid var(--accent)",
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform, opacity",
          opacity: 0.7,
          transform: `translate3d(${-RING_SIZE / 2}px, ${-RING_SIZE / 2}px, 0)`,
        }}
      />

      {/* dot — precise center */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: "50%",
          background: "var(--accent)",
          pointerEvents: "none",
          zIndex: 10000,
          willChange: "transform",
          boxShadow: "0 0 6px var(--accent-glow-strong)",
          transform: `translate3d(${-DOT_SIZE / 2}px, ${-DOT_SIZE / 2}px, 0)`,
        }}
      />

      {/* hover label */}
      <div
        ref={labelRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 10001,
          fontFamily: "var(--font-mono)",
          fontSize: "0.6875rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--accent)",
          background: "var(--bg-glass)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          padding: "0.25rem 0.625rem",
          borderRadius: "100px",
          border: "1px solid var(--border-strong)",
          whiteSpace: "nowrap",
          opacity: 0,
          transition: "opacity 0.2s ease",
          willChange: "transform, opacity",
          transform: "translate3d(0, 0, 0)",
        }}
      />
    </>
  );
}
