import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { SectionTitle } from './Skills';
import { playSaberHum, playImperialStab } from '../SoundEngine';

const PALETTES = [
  { color: '#FFE81F', rgb: '255,232,31' },
  { color: '#00cfff', rgb: '0,207,255' },
  { color: '#ff2d2d', rgb: '255,45,45' },
  { color: '#a855f7', rgb: '168,85,247' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const cardVar = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 65, damping: 18 } },
};

export default function Projects({ projects }) {
  const { t, palette } = useTheme();
  const paletteList = [
    palette.yellow,
    palette.cyan,
    palette.red,
    palette.purple,
  ];

  return (
    <section id="projects" style={{ padding: '5rem 1.5rem', position: 'relative' }}>
      <SectionTitle title={t.projects.title} sub={t.projects.sub} />
      <motion.div className="projects-grid"
        variants={container} initial="hidden"
        whileInView="visible" viewport={{ once: true, amount: 0.05 }}
        style={{ maxWidth: 1100, margin: '3rem auto 0' }}>
        {projects.map((proj, idx) => (
          <motion.div key={proj.id} variants={cardVar}>
            <ProjectCard proj={proj} pal={paletteList[idx % paletteList.length]} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function ProjectCard({ proj, pal }) {
  const { t, lang } = useTheme();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);

  const subtitle = proj.subtitle?.[lang] || proj.subtitle?.en || proj.subtitle || '';
  const highlights = proj.highlights?.[lang] || proj.highlights?.en || proj.highlights || [];

  const onMouseMove = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const trackAndOpen = () => {
    playImperialStab();
    fetch('/api/analytics/project-click', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: proj.id, projectName: proj.name }),
    }).catch(() => { });
    window.open(proj.github, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setTilt({ x: 0, y: 0 }); }}
      onMouseMove={onMouseMove}
      animate={{
        rotateY: tilt.x, rotateX: tilt.y,
        boxShadow: hov ? `0 24px 60px rgba(${pal.rgb},.18)` : '0 0 0 rgba(0,0,0,0)',
        borderColor: hov ? `rgba(${pal.rgb},.55)` : `rgba(${pal.rgb},.25)`,
      }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      style={{
        background: 'var(--panel)', padding: '1.8rem',
        border: `1px solid rgba(${pal.rgb},.25)`,
        clipPath: 'polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))',
        cursor: 'none', position: 'relative', overflow: 'hidden',
        backdropFilter: 'blur(12px)',
        perspective: 800, transformStyle: 'preserve-3d',
        height: '100%',
      }}
    >
      {/* Corner gradient */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: 60, height: 60, pointerEvents: 'none',
        background: `linear-gradient(225deg,rgba(${pal.rgb},.15),transparent)`
      }} />

      {/* Ghost number */}
      <span style={{
        position: 'absolute', top: '1rem', right: '1.2rem',
        fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: '2.8rem',
        color: `rgba(${pal.rgb},.12)`, userSelect: 'none', pointerEvents: 'none'
      }}>
        {String(proj.id).padStart(2, '0')}
      </span>

      {/* Mission badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        padding: '0.2rem 0.65rem', marginBottom: '0.7rem',
        background: `rgba(${pal.rgb},.12)`, border: `1px solid rgba(${pal.rgb},.35)`
      }}>
        <span style={{ width: 5, height: 5, background: pal.color, borderRadius: '50%', animation: 'flicker 2s infinite' }} />
        <span style={{
          fontFamily: 'Share Tech Mono,monospace', fontSize: '0.58rem', fontWeight: 600,
          color: pal.color, letterSpacing: '0.22em'
        }}>
          {t.projects.mission} {String(proj.id).padStart(2, '0')}
        </span>
      </div>

      <h3 style={{
        fontFamily: 'Orbitron,monospace', fontWeight: 700, fontSize: 'clamp(1rem,2vw,1.2rem)',
        color: pal.color, textShadow: `0 0 14px rgba(${pal.rgb},.35)`, marginBottom: '0.25rem'
      }}>
        {proj.name}
      </h3>
      <p style={{
        fontFamily: 'Rajdhani,sans-serif', fontSize: '0.88rem', fontWeight: 500,
        color: 'var(--text-dim)', marginBottom: '1rem', letterSpacing: '0.04em'
      }}>
        {subtitle}
      </p>

      {/* Highlights */}
      <ul style={{ listStyle: 'none', marginBottom: '1.2rem' }}>
        {highlights.map((h, i) => (
          <li key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'flex-start' }}>
            <span style={{ color: pal.color, fontSize: '0.72rem', flexShrink: 0, marginTop: '0.25rem' }}>▸</span>
            <span style={{
              fontFamily: 'Rajdhani,sans-serif', fontSize: 'clamp(0.82rem,1.4vw,0.88rem)', fontWeight: 500,
              color: 'var(--text-dim)', lineHeight: 1.55
            }}>{h}</span>
          </li>
        ))}
      </ul>

      {/* Stack */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '0.3rem',
        borderTop: `1px solid rgba(${pal.rgb},.18)`, paddingTop: '0.9rem', marginBottom: '1rem'
      }}>
        {proj.stack.map(tech => (
          <span key={tech} style={{
            fontFamily: 'Share Tech Mono,monospace', fontSize: '0.62rem', fontWeight: 600,
            padding: '0.18rem 0.45rem',
            color: pal.color,
            background: `rgba(${pal.rgb},.12)`,
            border: `1px solid rgba(${pal.rgb},.30)`
          }}>
            {tech}
          </span>
        ))}
      </div>

      {/* GitHub button */}
      <motion.button onClick={trackAndOpen} onMouseEnter={playSaberHum}
        whileHover={{ scale: 1.04, boxShadow: `0 0 22px rgba(${pal.rgb},.35)` }}
        whileTap={{ scale: 0.96 }}
        style={{
          fontFamily: 'Orbitron,monospace', fontWeight: 700, fontSize: '0.65rem',
          letterSpacing: '0.15em', padding: '0.5rem 1.2rem',
          color: pal.color, background: 'transparent',
          border: `1px solid rgba(${pal.rgb},.6)`,
          clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
          cursor: 'none'
        }}>
        ⬡ {t.projects.viewRepo} ↗
      </motion.button>

      {/* Hover scanline */}
      {hov && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `linear-gradient(180deg,transparent,rgba(${pal.rgb},.03),transparent)`,
          animation: 'scanHolo 1.8s linear infinite'
        }} />
      )}
    </motion.div>
  );
}

