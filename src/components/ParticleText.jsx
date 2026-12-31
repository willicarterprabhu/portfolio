import React, { useEffect, useRef } from 'react';

const PAD = 90;

const ParticleText = ({
  text,
  fontStyle = 'italic',
  fontWeight = '900',
  fontFamily,
  color = '#9c0f30',
  intro = 'gather',
  trigger = 'mount',
  clickBurst = false,
  pointerRepel = 0,
  idleDrift = 0,
  particleSize = 3,
  density = 5,
  maxParticles = 12000,
  fadeOut = false,
  onGatherDone,
  onComplete,
  className = '',
}) => {
  const canvasRef = useRef(null);
  const colorRef = useRef(color);
  colorRef.current = color;

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) {
      onGatherDone?.();
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const textCanvas = document.createElement('canvas');
    const tCtx = textCanvas.getContext('2d');
    if (!tCtx) return;

    let rafId = null;
    let cancelled = false;
    let pts = [];
    let w = 0;
    let h = 0;
    let start = performance.now();
    let gatherNotified = false;
    let completed = false;

    const build = () => {
      const style = window.getComputedStyle(parent);
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const contentW = Math.max(1, Math.ceil(rect.width));
      const contentH = Math.max(1, Math.ceil(rect.height));
      w = contentW + PAD * 2;
      h = contentH + PAD * 2;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      textCanvas.width = w * dpr;
      textCanvas.height = h * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const resolvedFamily = fontFamily || style.fontFamily || 'Inter, sans-serif';
      const resolvedSize = style.fontSize || '120px';
      const resolvedWeight = fontWeight || style.fontWeight || '900';
      const resolvedStyle = fontStyle || style.fontStyle || 'italic';

      tCtx.clearRect(0, 0, w, h);
      tCtx.font = `${resolvedStyle} ${resolvedWeight} ${resolvedSize} ${resolvedFamily}`;
      tCtx.textAlign = 'left';
      tCtx.textBaseline = 'middle';
      tCtx.fillStyle = colorRef.current;

      const renderedText =
        style.textTransform === 'uppercase' ? text.toUpperCase() : text;
      const padLeft = parseFloat(style.paddingLeft) || 0;
      tCtx.fillText(renderedText, PAD + padLeft, h / 2);

      const imgData = tCtx.getImageData(0, 0, textCanvas.width, textCanvas.height).data;
      let gap = Math.max(2, Number(density) || 5);

      const collectPoints = (step) => {
        const list = [];
        for (let py = 0; py < h; py += step) {
          for (let px = 0; px < w; px += step) {
            const idx = (Math.floor(py * dpr) * textCanvas.width + Math.floor(px * dpr)) * 4 + 3;
            if (imgData[idx] < 128) continue;
            const angle = Math.random() * Math.PI * 2;
            const radius = 80 + Math.random() * 180;
            const sx = intro === 'gather' ? px + Math.cos(angle) * radius : px;
            const sy = intro === 'gather' ? py + Math.sin(angle) * radius : py;
            list.push({
              tx: px,
              ty: py,
              sx,
              sy,
              x: sx,
              y: sy,
              wait: Math.random() * 320,
              s: particleSize || step * 0.75,
            });
          }
        }
        return list;
      };

      pts = collectPoints(gap);
      while (pts.length > maxParticles && gap < 12) {
        gap += 1;
        pts = collectPoints(gap);
      }
    };

    const frame = (now) => {
      if (cancelled) return;
      const elapsed = now - start;

      // ~1.6s gather, then 0.4s crossfade into solid heading
      const fade = Math.min(1, Math.max(0, (elapsed - 1600) / 400));
      if (fade > 0 && !gatherNotified) {
        gatherNotified = true;
        onGatherDone?.();
      }

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colorRef.current;
      ctx.globalAlpha = 1 - fade;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const k = Math.min(1, Math.max(0, (elapsed - p.wait) / 1350));
        const e = 1 - (1 - k) ** 3;
        const gx = p.sx + (p.tx - p.sx) * e;
        const gy = p.sy + (p.ty - p.sy) * e;
        p.x += (gx - p.x) * 0.24;
        p.y += (gy - p.y) * 0.24;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }

      ctx.globalAlpha = 1;

      if (fade >= 1) {
        if (!completed) {
          completed = true;
          onComplete?.();
        }
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        build();
      }
    };

    const startIntro = () => {
      if (cancelled) return;
      build();
      start = performance.now();
      rafId = requestAnimationFrame(frame);
      window.addEventListener('resize', handleResize, { passive: true });
    };

    if (trigger === 'mount') {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(startIntro).catch(startIntro);
      } else {
        startIntro();
      }
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [text, fontStyle, fontWeight, fontFamily, intro, trigger, clickBurst, pointerRepel, idleDrift, particleSize, density, maxParticles]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`particle-text-canvas ${className}`.trim()}
      style={{
        position: 'absolute',
        top: `${-PAD}px`,
        left: `${-PAD}px`,
        minHeight: 0,
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
};

export default ParticleText;
