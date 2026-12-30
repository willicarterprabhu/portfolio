import React, { useEffect, useRef } from 'react';

const SnowEffect = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Accessibility: skip if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId = null;
    let isRunning = false;
    let flakes = [];
    let width = 0;
    let height = 0;
    let mouse = { x: -1000, y: -1000 };
    const flakeCount = 320;
    const repelRadius = 140;

    let lastScrollY = window.scrollY;
    let scrollOffset = 0;
    let time = 0;

    const getFadeEnd = () => {
      const heroEl = document.getElementById('home');
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      return Math.max(150, heroHeight * 0.75);
    };

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      const fadeEnd = getFadeEnd();
      if (window.scrollY < fadeEnd) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const initFlakes = () => {
      flakes = [];
      for (let i = 0; i < flakeCount; i++) {
        flakes.push({
          y: Math.random() * height,
          radius: 1.4 + Math.random() * 3.4, // 1.4 to 4.8px
          opacity: 0.3 + Math.random() * 0.55, // 0.3 to 0.85
          speedY: 0.5 + Math.random() * 1.5,
          baseX: Math.random() * width,
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.005 + Math.random() * 0.015,
          swayAmount: 0.5 + Math.random() * 1.5,
        });
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const stopLoop = () => {
      if (isRunning) {
        isRunning = false;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
        if (ctx && width && height) {
          ctx.clearRect(0, 0, width, height);
        }
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      scrollOffset -= delta; // visually push upward

      const fadeEnd = getFadeEnd();
      if (currentScrollY < fadeEnd) {
        if (!isRunning) {
          startLoop();
        }
      } else {
        if (isRunning) {
          stopLoop();
        }
      }
    };

    const render = () => {
      if (!isRunning) return;

      const currentScrollY = window.scrollY;
      const fadeEnd = getFadeEnd();

      if (currentScrollY >= fadeEnd) {
        stopLoop();
        return;
      }

      // Smooth scroll-driven opacity strictly based on hero height (1 at top, 0 at fadeEnd)
      const progress = Math.min(1, Math.max(0, currentScrollY / fadeEnd));
      const smoothProgress = progress * progress * (3 - 2 * progress);
      const globalOpacity = 1 - smoothProgress;

      if (globalOpacity <= 0) {
        stopLoop();
        return;
      }

      time++;
      ctx.clearRect(0, 0, width, height);

      // Smoothly blend from red (138, 26, 43) to amber (255, 186, 70) across p 0.55 -> 0.60
      const dRaw = parseFloat(document.documentElement.style.getPropertyValue('--sunset-d'));
      const d = Number.isFinite(dRaw) ? dRaw : (document.documentElement.classList.contains('sunset-dark') ? 1 : 0);
      const r = Math.round(138 + (255 - 138) * d);
      const g = Math.round(26 + (186 - 26) * d);
      const b = Math.round(43 + (70 - 43) * d);
      const colorRGB = `${r}, ${g}, ${b}`;

      flakes.forEach((flake) => {
        // Normal fall
        flake.y += flake.speedY;

        // Keep internal y bounded to prevent precision loss over long running times
        if (flake.y > height * 2) {
          flake.y %= height;
        }

        // Calculate rendered position
        let drawY = (flake.y + scrollOffset) % height;
        if (drawY < 0) drawY += height;

        // Sine wave sway
        flake.x = flake.baseX + Math.sin(time * flake.swaySpeed + flake.swayOffset) * flake.swayAmount;

        // Wrap X
        if (flake.baseX > width + flake.radius) {
          flake.baseX = -flake.radius;
        } else if (flake.baseX < -flake.radius) {
          flake.baseX = width + flake.radius;
        }

        // Repel from cursor
        const dx = flake.x - mouse.x;
        const dy = drawY - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < repelRadius && distance > 0) {
          const force = ((repelRadius - distance) / repelRadius) ** 2;
          const displacement = force * 4; // Adjust push strength here

          flake.baseX += (dx / distance) * displacement;
          flake.y += (dy / distance) * displacement;
        }

        // Draw flake
        ctx.beginPath();
        ctx.arc(flake.x, drawY, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRGB}, ${flake.opacity * globalOpacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    updateSize();
    initFlakes();

    window.addEventListener('resize', updateSize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      stopLoop();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
};

export default SnowEffect;

