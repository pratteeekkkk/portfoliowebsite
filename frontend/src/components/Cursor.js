import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    let mx=0,my=0,rx=0,ry=0;

    const onMove = (e) => {
      mx=e.clientX; my=e.clientY;
      dot.style.left=mx+'px'; dot.style.top=my+'px';
    };
    const tick = () => {
      rx+=(mx-rx)*0.13; ry+=(my-ry)*0.13;
      ring.style.left=rx+'px'; ring.style.top=ry+'px';
      requestAnimationFrame(tick);
    };
    const big   = () => { dot.style.width='5px';  dot.style.height='5px';  ring.style.width='48px'; ring.style.height='48px'; };
    const small = () => { dot.style.width='10px'; dot.style.height='10px'; ring.style.width='34px'; ring.style.height='34px'; };

    document.addEventListener('mousemove', onMove);
    document.querySelectorAll('a,button,[data-hover]').forEach(el=>{
      el.addEventListener('mouseenter',big);
      el.addEventListener('mouseleave',small);
    });
    tick();
    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
