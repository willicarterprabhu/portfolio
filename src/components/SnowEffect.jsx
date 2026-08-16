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

    let animationFrameId;
    let flakes = [];
    let width = 0;
    let height = 0;
    let mouse = { x: -1000, y: -1000 };
    const flakeCount = 320;
    const repelRadius = 140;

    let lastScrollY = window.scrollY;
    let scrollOffset = 0;

    const heroEl = document.getElementById('home');
    let heroBottom = window.innerHeight;

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      if (heroEl) {
        heroBottom = heroEl.offsetHeight || window.innerHeight;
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

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      scrollOffset -= delta; // visually push upward
    };

    updateSize();
    initFlakes();
    window.addEventListener('resize', updateSize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let time = 0;

    const render = () => {
      time++;
      const currentScrollY = window.scrollY;
      
      // Calculate opacity based on scroll past hero bottom
      let globalOpacity = 1;
      const fadeStart = Math.max(0, heroBottom - 200);
      if (currentScrollY > fadeStart) {
        globalOpacity = Math.max(0, 1 - (currentScrollY - fadeStart) / 400);
      }

      // Pause loop if fully faded out
      if (globalOpacity <= 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      
      // rgba(138, 26, 43) is the dark maroon color for light background
      const colorRGB = '138, 26, 43';

      flakes.forEach(flake => {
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

    render();

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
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
