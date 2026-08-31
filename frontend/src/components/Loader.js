import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Loader() {
  const { theme, t } = useTheme();
  const [progress, setProgress] = useState(0);
  const [phase,    setPhase]    = useState(0);
  const phases = t.loader?.phases || [];

  useEffect(() => {
    const p = setInterval(() => setProgress(v => Math.min(v+1,100)), 28);
    const ph= setInterval(() => setPhase(v  => (v+1)%Math.max(phases.length, 1)), 700);
    return () => { clearInterval(p); clearInterval(ph); };
  }, [phases.length]);

  const accent = theme==='imperial' ? '#FFE81F' : '#d4500a';

  return (
    <div style={{
      position:'fixed',inset:0,zIndex:9999,
      background: theme==='imperial' ? '#020409' : '#e8f0f8',
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'2rem',
    }}>
      {/* Spinning rings */}
      <div style={{position:'relative',width:140,height:140}}>
        {[130,106,82].map((s,i)=>(
          <div key={i} style={{
            position:'absolute',top:'50%',left:'50%',
            width:s,height:s,
            border:`1px solid ${accent}${['22','44','66'][i]}`,
            borderRadius:'50%',
            animation:`loaderSpin ${6+i*3}s linear infinite${i%2?' reverse':''}`,
          }}>
            <div style={{
              position:'absolute',top:-4,left:'50%',transform:'translateX(-50%)',
              width:8,height:8,background:accent,borderRadius:'50%',
              boxShadow:`0 0 12px ${accent}`,
            }}/>
          </div>
        ))}
        <div style={{
          position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',
          width:14,height:14,background:accent,borderRadius:'50%',
          boxShadow:`0 0 20px ${accent},0 0 40px ${accent}44`,
        }}/>
      </div>

      <div style={{textAlign:'center'}}>
        <h1 style={{
          fontFamily:'Orbitron,monospace',fontSize:'1.8rem',fontWeight:900,
          color:accent,letterSpacing:'0.3em',
          textShadow:`0 0 25px ${accent}99`,
        }}>{t.app?.name || 'PRATEEK PARIHAR'}</h1>
        <p style={{fontFamily:'Share Tech Mono,monospace',fontSize:'0.65rem',
          color:`${accent}99`,letterSpacing:'0.35em',marginTop:'0.5rem'}}>
          {phases[phase]}
        </p>
      </div>

      <div style={{width:280,height:2,background:`${accent}22`,borderRadius:1,overflow:'hidden'}}>
        <div style={{
          height:'100%',width:`${progress}%`,borderRadius:1,
          background:`linear-gradient(90deg,${accent}88,${accent})`,
          boxShadow:`0 0 8px ${accent}`,
          transition:'width 0.05s linear',
        }}/>
      </div>
      <span style={{fontFamily:'Share Tech Mono',fontSize:'0.6rem',color:`${accent}55`,letterSpacing:'0.2em'}}>
        {Math.round(progress)}%
      </span>

      <style>{`@keyframes loaderSpin{to{transform:translate(-50%,-50%) rotate(360deg);}}`}</style>
    </div>
  );
}
