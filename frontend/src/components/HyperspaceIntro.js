import { useEffect, useRef, useState } from 'react';

export default function HyperspaceIntro() {
  const canvasRef = useRef(null);
  const [done, setDone]   = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let frame = 0;
    let raf;
    const DURATION = 120; // frames

    const stars = Array.from({ length: 300 }, () => ({
      x: (Math.random() - 0.5) * W,
      y: (Math.random() - 0.5) * H,
      z: Math.random() * W,
    }));

    const draw = () => {
      ctx.fillStyle = 'rgba(2,4,9,0.25)';
      ctx.fillRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2;
      const speed = 20 + frame * 1.5;

      stars.forEach(s => {
        s.z -= speed;
        if (s.z <= 0) { s.x=(Math.random()-0.5)*W; s.y=(Math.random()-0.5)*H; s.z=W; }
        const sx = (s.x / s.z) * W + cx;
        const sy = (s.y / s.z) * H + cy;
        const r  = Math.max(0.3, (1 - s.z / W) * 3);
        const alpha = Math.min(1, (1 - s.z / W) * 2);

        const px = (s.x / (s.z + speed)) * W + cx;
        const py = (s.y / (s.z + speed)) * H + cy;

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = r;
        ctx.shadowColor = '#FFE81F';
        ctx.shadowBlur  = 3;
        ctx.stroke();
      });

      frame++;
      if (frame < DURATION) {
        raf = requestAnimationFrame(draw);
      } else {
        // fade out
        let a = 1;
        const fadeOut = () => {
          a -= 0.05;
          ctx.fillStyle = `rgba(2,4,9,${0.1})`;
          ctx.fillRect(0,0,W,H);
          if (a > 0) requestAnimationFrame(fadeOut);
          else setDone(true);
        };
        fadeOut();
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  if (done) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:'fixed', inset:0, zIndex:998,
        pointerEvents:'none',
      }}
    />
  );
}
