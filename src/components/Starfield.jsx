import { useEffect, useRef } from 'react';

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width;
    let height;
    let animationId;
    let scrollOffset = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const layers = [
      { count: 300, r: 0.5, speed: 0.015, a: 0.6 },
      { count: 150, r: 0.9, speed: 0.025, a: 0.8 },
      { count: 60, r: 1.4, speed: 0.04, a: 1 },
    ];

    const stars = [];
    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i += 1) {
        stars.push({
          x: Math.random() * 2000,
          y: Math.random() * 2000,
          r: layer.r,
          speed: layer.speed,
          a: layer.a * (Math.random() * 0.5 + 0.5),
          twinkle: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
        });
      }
    });

    let shootingStars = [];
    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * width * 0.7 + width * 0.15,
        y: -20,
        vx: (Math.random() * 2 + 3) * -1,
        vy: Math.random() * 2 + 4,
        life: 1,
        trail: [],
      });
    };
    const shootingInterval = setInterval(spawnShootingStar, 4500);

    const handleScroll = () => {
      scrollOffset = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(5,8,22,1)';
      ctx.fillRect(0, 0, width, height);

      stars.forEach((s) => {
        s.twinkle += s.twinkleSpeed;
        const twinkle = 0.6 + 0.4 * Math.sin(s.twinkle);
        const px = ((s.x % width) + width) % width;
        const py = ((s.y + scrollOffset * s.speed) % height + height) % height;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${(s.a * twinkle).toFixed(2)})`;
        ctx.fill();

        if (s.r > 1.1) {
          ctx.strokeStyle = `rgba(255,255,255,${(s.a * twinkle * 0.4).toFixed(2)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(px - 4, py);
          ctx.lineTo(px + 4, py);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(px, py - 4);
          ctx.lineTo(px, py + 4);
          ctx.stroke();
        }
      });

      shootingStars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.012;
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 14) s.trail.shift();

        s.trail.forEach((t, i) => {
          const alpha = (i / s.trail.length) * s.life;
          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
          ctx.fillRect(t.x, t.y, 1.5, 1.5);
        });
      });
      shootingStars = shootingStars.filter((s) => s.life > 0 && s.y < height + 50);

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(shootingInterval);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="star-canvas"
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
