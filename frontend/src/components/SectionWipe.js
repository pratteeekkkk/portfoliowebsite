import { useEffect } from 'react';

export default function SectionWipe() {
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Create wipe overlay
          const wipe = document.createElement('div');
          wipe.style.cssText = `
            position:fixed; inset:0; pointer-events:none; z-index:500;
            background:linear-gradient(90deg,var(--accent,#FFE81F),transparent);
            opacity:0.07;
            animation:wipeRight 0.6s ease forwards;
          `;
          document.body.appendChild(wipe);
          setTimeout(() => wipe.remove(), 700);
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return null;
}
