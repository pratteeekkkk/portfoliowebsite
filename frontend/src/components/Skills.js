import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { playSaberHum } from '../SoundEngine';

const CAT_CONFIG = [
  { key:'languages', icon:'⟨/⟩', paletteKey:'yellow' },
  { key:'frontend',  icon:'◈',   paletteKey:'cyan' },
  { key:'backend',   icon:'⬡',   paletteKey:'red' },
  { key:'databases', icon:'◉',   paletteKey:'purple' },
  { key:'ai',        icon:'✦',   paletteKey:'yellow', span:2 },
  { key:'tools',     icon:'⚙',   paletteKey:'cyan' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVar = {
  hidden:  { opacity:0, y:32 },
  visible: { opacity:1, y:0, transition:{ type:'spring', stiffness:70, damping:18 } },
};

export default function Skills({ skills }) {
  const { t, palette } = useTheme();

  const labels = t.skills?.labels || {};
  const labelMap = {
    languages: labels.languages || 'LANGUAGES', frontend: labels.frontend || 'FRONTEND', backend: labels.backend || 'BACKEND',
    databases: labels.databases || 'DATABASES', ai: labels.ai || 'AI / GEN AI', tools: labels.tools || 'TOOLS',
  };

  const cats = CAT_CONFIG.map(c => ({
    ...c,
    ...(palette[c.paletteKey] || { color: '#FFE81F', rgb: '255,232,31' })
  }));

  return (
    <section id="skills" className="grid-bg" style={{ padding:'5rem 1.5rem', position:'relative' }}>
      <SectionTitle title={t.skills.title} sub={t.skills.sub} />

      <motion.div
        className="skills-grid"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once:true, amount:0.1 }}
        style={{ maxWidth:1000, margin:'3rem auto 0' }}
      >
        {cats.map(cat => (
          <motion.div key={cat.key} variants={cardVar}
            style={{ gridColumn: cat.span ? `span ${cat.span}` : undefined }}>
            <SkillCard cat={cat} skills={skills} label={labelMap[cat.key]} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function SkillCard({ cat, skills, label }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      whileHover={{ scale:1.02 }}
      transition={{ type:'spring', stiffness:200, damping:20 }}
      style={{
        background:'var(--panel)', padding:'1.3rem',
        border:`1px solid rgba(${cat.rgb},${hov?0.5:0.25})`,
        clipPath:'polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))',
        backdropFilter:'blur(10px)',
        boxShadow: hov ? `0 0 30px rgba(${cat.rgb},.15)` : 'none',
        transition:'border-color .3s,box-shadow .3s',
        height:'100%',
      }}
    >
      <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'0.9rem' }}>
        <span style={{ color:cat.color, fontSize:'1.1rem' }}>{cat.icon}</span>
        <span style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.65rem',
          color:cat.color, letterSpacing:'0.22em' }}>{label}</span>
      </div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
        {(skills[cat.key]||[]).map(s => (
          <SkillTag key={s} label={s} color={cat.color} rgb={cat.rgb} />
        ))}
      </div>
    </motion.div>
  );
}

function SkillTag({ label, color, rgb }) {
  const { theme } = useTheme();
  const [hov, setHov] = useState(false);
  const isDark = theme === 'imperial';

  return (
    <motion.span
      onMouseEnter={() => { setHov(true); playSaberHum(); }}
      onMouseLeave={() => setHov(false)}
      whileHover={{ scale:1.08 }}
      whileTap={{ scale:0.95 }}
      style={{
        fontFamily:'Share Tech Mono,monospace', fontSize:'0.68rem', fontWeight: 600,
        padding:'0.22rem 0.55rem', cursor:'none', transition:'all .25s',
        color: hov ? (isDark ? '#020409' : '#ffffff') : color,
        background: hov ? color : `rgba(${rgb},${isDark ? '.08' : '.14'})`,
        border:`1px solid rgba(${rgb},${hov ? 1 : 0.35})`,
        boxShadow: hov ? `0 0 14px rgba(${rgb},.4)` : 'none',
      }}>
      {label}
    </motion.span>
  );
}

export function SectionTitle({ title, sub }) {
  return (
    <div style={{ textAlign:'center' }}>
      <motion.p
        initial={{ opacity:0 }} whileInView={{ opacity:1 }}
        viewport={{ once:true }} transition={{ duration:0.6 }}
        style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.65rem',
          color:'rgba(var(--accent-rgb,255,232,31),.75)', letterSpacing:'0.42em', marginBottom:'0.4rem' }}>
        {sub}
      </motion.p>
      <motion.h2
        initial={{ opacity:0, y:20, filter:'blur(6px)' }}
        whileInView={{ opacity:1, y:0, filter:'blur(0px)' }}
        viewport={{ once:true }} transition={{ duration:0.7, ease:'easeOut', delay:0.1 }}
        style={{ fontFamily:'Orbitron,monospace', fontWeight:900, color:'var(--accent)',
          fontSize:'clamp(1.4rem,3vw,2.2rem)', letterSpacing:'0.15em',
          textShadow:'0 0 20px rgba(var(--accent-rgb,255,232,31),.25)' }}>
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX:0 }} whileInView={{ scaleX:1 }}
        viewport={{ once:true }} transition={{ duration:0.6, delay:0.25 }}
        style={{ width:80, height:1, margin:'1rem auto 0',
          background:'linear-gradient(90deg,transparent,var(--accent),transparent)' }} />
    </div>
  );
}

