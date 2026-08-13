import { useEffect, useRef } from "react";
import "./CustomCursor.css";

/**
 * CustomCursor
 * A premium two-element custom cursor: a fast-following glowing dot
 * and a slower, lagging hollow ring. No particles, no trails.
 *
 * Usage: render <CustomCursor /> once near the root of your app
 * (e.g. in App.jsx, outside your page content but inside a
 * position-relative-friendly ancestor — it uses position: fixed
 * so placement in the tree doesn't matter).
 *
 * Mark any element as a hover target either by using a natural
 * interactive tag (a, button, input, textarea, select,
 * [role="button"]) or by adding data-cursor="interactive" to it.
 */

const DOT_EASE = 0.35; // higher = snappier / closer to the real cursor
const RING_EASE = 0.12; // lower = more lag / inertia

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rafId = useRef(null);

  const mouse = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hasMoved = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouch =
      window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    if (isTouch) return; // don't mount any listeners on touch devices

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dot = dotRef.current;
    const ring = ringRef.current;

    document.body.classList.add("custom-cursor-active");

    const applyTransforms = () => {
      if (dot) {
        dot.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      if (!hasMoved.current) {
        // snap both elements to the cursor on the very first move
        // so they don't glide in from the top-left corner
        dotPos.current = { x: e.clientX, y: e.clientY };
        ringPos.current = { x: e.clientX, y: e.clientY };
        applyTransforms();
        dot?.classList.add("cc-visible");
        ring?.classList.add("cc-visible");
        hasMoved.current = true;
      }

      if (prefersReduced) {
        // skip smoothing entirely for reduced-motion users
        dotPos.current = { x: e.clientX, y: e.clientY };
        ringPos.current = { x: e.clientX, y: e.clientY };
        applyTransforms();
      }
    };

    const isInteractive = (el) => !!(el && el.closest && el.closest(INTERACTIVE_SELECTOR));

    const handleOver = (e) => {
      if (isInteractive(e.target)) {
        dot?.classList.add("cc-dot--active");
        ring?.classList.add("cc-ring--active");
      }
    };

    const handleOut = (e) => {
      if (isInteractive(e.target) && !isInteractive(e.relatedTarget)) {
        dot?.classList.remove("cc-dot--active");
        ring?.classList.remove("cc-ring--active");
      }
    };

    const handleDown = () => {
      dot?.classList.add("cc-dot--down");
      ring?.classList.add("cc-ring--down");
    };
    const handleUp = () => {
      dot?.classList.remove("cc-dot--down");
      ring?.classList.remove("cc-ring--down");
    };

    const handleLeaveWindow = () => {
      dot?.classList.remove("cc-visible");
      ring?.classList.remove("cc-visible");
    };
    const handleEnterWindow = () => {
      dot?.classList.add("cc-visible");
      ring?.classList.add("cc-visible");
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("mouseout", handleOut, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    window.addEventListener("mouseup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow);
    document.addEventListener("mouseenter", handleEnterWindow);

    if (!prefersReduced) {
      const loop = () => {
        dotPos.current.x += (mouse.current.x - dotPos.current.x) * DOT_EASE;
        dotPos.current.y += (mouse.current.y - dotPos.current.y) * DOT_EASE;
        ringPos.current.x += (mouse.current.x - ringPos.current.x) * RING_EASE;
        ringPos.current.y += (mouse.current.y - ringPos.current.y) * RING_EASE;
        applyTransforms();
        rafId.current = requestAnimationFrame(loop);
      };
      rafId.current = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseout", handleOut);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeaveWindow);
      document.removeEventListener("mouseenter", handleEnterWindow);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  // Don't render on the server, and don't render on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <div ref={ringRef} className="cc-ring" aria-hidden="true" />
      <div ref={dotRef} className="cc-dot" aria-hidden="true" />
    </>
  );
}
