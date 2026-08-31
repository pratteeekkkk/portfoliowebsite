export default function NebulaBg() {
  const blobs = [
    { color:'rgba(88,28,135,0.12)', size:600, x:'10%',  y:'15%',  dur:'18s' },
    { color:'rgba(0,80,150,0.10)',  size:500, x:'65%',  y:'5%',   dur:'22s' },
    { color:'rgba(120,10,60,0.10)', size:450, x:'80%',  y:'60%',  dur:'26s' },
    { color:'rgba(0,100,80,0.08)',  size:400, x:'20%',  y:'70%',  dur:'20s' },
    { color:'rgba(60,0,120,0.09)',  size:350, x:'50%',  y:'40%',  dur:'30s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position:'absolute',
            left: b.x, top: b.y,
            width: b.size, height: b.size,
            background: `radial-gradient(circle, ${b.color}, transparent 70%)`,
            borderRadius:'50%',
            transform:'translate(-50%,-50%)',
            animation:`nebulaFloat ${b.dur} ease-in-out infinite`,
            animationDelay:`${i*3}s`,
            filter:'blur(40px)',
          }}
        />
      ))}
    </div>
  );
}
