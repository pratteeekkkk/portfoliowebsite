import { useEffect, useRef } from 'react';

export default function StarsBg() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    for (let i = 0; i < 200; i++) {
      const s = document.createElement('div');
      const size = Math.random() * 2.5 + 0.5;
      s.style.cssText = `
        position:absolute;
        width:${size}px;height:${size}px;
        background:var(--star-color,white);
        border-radius:50%;
        left:${Math.random()*100}%;
        top:${Math.random()*100}%;
        opacity:${0.1+Math.random()*0.8};
        animation:twinkle ${2+Math.random()*4}s ease-in-out infinite alternate;
        animation-delay:${Math.random()*5}s;
      `;
      el.appendChild(s);
    }
  }, []);
  return <div ref={ref} className="fixed inset-0 pointer-events-none z-0" />;
}
