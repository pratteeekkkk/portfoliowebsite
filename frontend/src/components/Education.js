import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { SectionTitle } from './Skills';

const spring = { type:'spring', stiffness:70, damping:18 };

export default function Education({ education, certifications, activities }) {
  const { t, palette } = useTheme();

  const statSkills = [
    { label:'JavaScript', pct:92, ...palette.yellow },
    { label:'TypeScript', pct:88, ...palette.cyan },
    { label:'React.js',   pct:90, ...palette.red },
    { label:'NestJS',     pct:85, ...palette.purple },
    { label:'LangChain',  pct:87, ...palette.yellow },
    { label:'LangGraph',  pct:83, ...palette.cyan },
    { label:'Python',     pct:78, ...palette.red },
    { label:'Java',       pct:70, ...palette.purple },
  ];

  return (
    <section id="education" className="grid-bg" style={{ padding:'5rem 1.5rem', position:'relative' }}>
      <SectionTitle title={t.education.title} sub={t.education.sub} />

      <div className="edu-grid" style={{ maxWidth:1100, margin:'3rem auto 0' }}>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, amount:0.1 }} transition={{ ...spring, delay:0.1 }}>
          <ColHeader label={t.education.education} color="var(--accent)" rgb="var(--accent-rgb,255,232,31)" />
          <div style={{ position:'relative', paddingLeft:'1.4rem' }}>
            <div style={{ position:'absolute', left:0, top:8, bottom:8, width:1,
              background:'linear-gradient(180deg,var(--accent),rgba(var(--accent-rgb,255,232,31),.05))' }} />
            {education.map((edu, i) => (
              <EduCard key={i} edu={edu} delay={0.2 + i * 0.12} />
            ))}
          </div>
        </motion.div>

        {/* Certs + Activities */}
        <motion.div
          initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:0.1 }} transition={{ ...spring, delay:0.2 }}>
          <ColHeader label={t.education.certifications} color="var(--saber)" rgb="var(--saber-rgb,0,207,255)" />
          <div style={{ marginBottom:'2rem' }}>
            {certifications.map((c, i) => <CertCard key={i} text={c} delay={0.2+i*0.1} />)}
          </div>
          <ColHeader label={t.education.activities} color={palette.purple.color} rgb={palette.purple.rgb} />
          <ul style={{ listStyle:'none' }}>
            {activities.map((a, i) => (
              <motion.li key={i}
                initial={{ opacity:0, x:-15 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }} transition={{ ...spring, delay:0.35+i*0.07 }}
                style={{ display:'flex', gap:'0.6rem', alignItems:'flex-start', marginBottom:'0.7rem' }}>
                <span style={{ color:palette.purple.color, flexShrink:0 }}>✦</span>
                <span style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.9rem', fontWeight: 500,
                  color:'var(--text-dim)', lineHeight:1.5 }}>{a}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Skill bars */}
        <motion.div
          initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, amount:0.1 }} transition={{ ...spring, delay:0.3 }}>
          <ColHeader label={t.education.proficiency} color={palette.red.color} rgb={palette.red.rgb} />
          {statSkills.map((s, i) => <StatBar key={s.label} {...s} delay={0.4 + i*0.07} />)}
        </motion.div>
      </div>
    </section>
  );
}

function ColHeader({ label, color, rgb }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'0.6rem', marginBottom:'1.2rem' }}>
      <span style={{ fontFamily:'Orbitron,monospace', fontWeight:700,
        fontSize:'0.65rem', letterSpacing:'0.25em', color }}>◈ {label}</span>
      <div style={{ flex:1, height:1,
        background:`linear-gradient(90deg,rgba(${rgb||'255,232,31'},.4),transparent)` }} />
    </div>
  );
}

function EduCard({ edu, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{ opacity:0, x:-18 }} whileInView={{ opacity:1, x:0 }}
      viewport={{ once:true }} transition={{ type:'spring', stiffness:70, damping:18, delay }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ position:'relative', marginBottom:'1.2rem', paddingLeft:'0.8rem', cursor:'none' }}>
      <motion.div animate={{ scale: hov ? 1.6 : 1 }} transition={{ type:'spring', stiffness:200, damping:14 }}
        style={{ position:'absolute', left:'-1.05rem', top:8,
          width:10, height:10, borderRadius:'50%', background:'var(--accent)',
          boxShadow:'0 0 8px rgba(var(--accent-rgb,255,232,31),.6)' }} />
      <div style={{ padding:'0.8rem', transition:'all .3s',
        background: hov ? 'var(--panel)' : 'var(--panel-subtle)',
        border:`1px solid rgba(var(--accent-rgb,255,232,31),${hov?.45:.2})` }}>
        <div style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.75rem',
          color:'var(--accent)', marginBottom:'0.3rem' }}>{edu.score}</div>
        <div style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:600, fontSize:'0.9rem',
          color:'var(--text)', marginBottom:'0.2rem', lineHeight:1.3 }}>{edu.degree}</div>
        <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.8rem', fontWeight: 500,
          color:'var(--text-dim)' }}>{edu.institution}</div>
        <div style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.6rem', fontWeight: 600,
          color:'var(--accent)', opacity: 0.8, marginTop:'0.3rem',
          letterSpacing:'0.15em' }}>{edu.year}</div>
      </div>
    </motion.div>
  );
}

function CertCard({ text, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }} transition={{ type:'spring', stiffness:70, damping:18, delay }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display:'flex', gap:'0.6rem', alignItems:'flex-start',
        padding:'0.7rem', marginBottom:'0.6rem', cursor:'none',
        background: hov ? 'var(--panel)' : 'var(--panel-subtle)',
        border:`1px solid rgba(var(--saber-rgb,0,207,255),${hov?.5:.2})`,
        transition:'all .3s' }}>
      <span style={{ color:'var(--saber)', flexShrink:0, marginTop:2 }}>⭐</span>
      <span style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.88rem', fontWeight: 500,
        color:'var(--text-dim)', lineHeight:1.4 }}>{text}</span>
    </motion.div>
  );
}

function StatBar({ label, pct, color, rgb, delay }) {
  return (
    <div style={{ marginBottom:'0.9rem' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.3rem' }}>
        <span style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.7rem', fontWeight: 600,
          color:'var(--text-dim)' }}>{label}</span>
        <span style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.68rem', fontWeight: 700, color }}>{pct}%</span>
      </div>
      <div style={{ height:5, borderRadius:2, background:'rgba(0,0,0,.15)', overflow:'hidden' }}>
        <motion.div
          initial={{ width:0 }} whileInView={{ width:`${pct}%` }}
          viewport={{ once:true }} transition={{ duration:1, ease:'easeOut', delay }}
          style={{ height:'100%', borderRadius:2,
            background:`linear-gradient(90deg,rgba(${rgb},.55),${color})`,
            boxShadow:`0 0 8px rgba(${rgb},.55)` }} />
      </div>
    </div>
  );
}

