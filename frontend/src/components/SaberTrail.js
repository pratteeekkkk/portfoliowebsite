import { useEffect, useRef } from 'react';

export default function SaberTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    const points = [];
    const MAX    = 28;

    const onResize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      points.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (points.length > MAX) points.shift();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // get accent color from CSS var
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent').trim() || '#FFE81F';

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const alpha = (i / points.length) * 0.6;
        const width = (i / points.length) * 4;

        // Outer glow
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = accent.includes('#') ? hexToRgba(accent, alpha * 0.4) : `rgba(255,232,31,${alpha*0.4})`;
        ctx.lineWidth   = width * 3;
        ctx.lineCap     = 'round';
        ctx.shadowColor = accent;
        ctx.shadowBlur  = 12;
        ctx.stroke();

        // Core line
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth   = width * 0.6;
        ctx.shadowBlur  = 4;
        ctx.stroke();
      }

      // age & prune
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age++;
        if (points[i].age > 20) points.splice(i, 1);
      }
      requestAnimationFrame(draw);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove);
    draw();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="saber-trail"
      style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:9997 }}
    />
  );
}

function hexToRgba(hex, alpha) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!r) return `rgba(255,232,31,${alpha})`;
  return `rgba(${parseInt(r[1],16)},${parseInt(r[2],16)},${parseInt(r[3],16)},${alpha})`;
}
