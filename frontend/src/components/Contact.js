import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { SectionTitle } from './Skills';
import { playR2Beep, playSaberHum } from '../SoundEngine';

const spring = { type:'spring', stiffness:70, damping:18 };

export default function Contact({ data }) {
  const { t, theme } = useTheme();
  const isImperial = theme === 'imperial';
  const [form,   setForm]   = useState({ name:'', email:'', message:'' });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    fetch('/api/analytics/section-view', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ section:'contact' }),
    }).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res  = await fetch('/api/contact', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (json.ok) {
        setStatus('sent');
        playR2Beep();
        setForm({ name:'', email:'', message:'' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const LINKS = [
    { icon:'📡', label:t.contact.email,    value:data.email,              href:`mailto:${data.email}` },
    { icon:'📍', label:t.contact.sector,   value:data.location,           href:null },
    { icon:'⬡',  label:t.contact.github,   value:'github.com/pratteeekkkk',   href:data.github },
    { icon:'◈',  label:t.contact.linkedin, value:'https://shorturl.at/wQ55M',     href:data.linkedin },
  ];

  return (
    <section id="contact" style={{ padding:'5rem 1.5rem 4rem', position:'relative' }}>
      <SectionTitle title={t.contact.title} sub={t.contact.sub} />

      <div className="contact-grid" style={{ maxWidth:1000, margin:'3rem auto 0' }}>

        {/* LEFT */}
        <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, amount:0.1 }} transition={{ ...spring, delay:0.1 }}>
          <p style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'clamp(.88rem,1.5vw,1rem)', fontWeight: 500,
            lineHeight:1.85, color:'var(--text-dim)', marginBottom:'1.8rem' }}>
            {t.contact.intro}
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.7rem', marginBottom:'1.8rem' }}>
            {LINKS.map(l => <InfoRow key={l.label} {...l} />)}
          </div>
          <div style={{ display:'flex', gap:'0.7rem', flexWrap:'wrap' }}>
            <SocialBtn href={data.github}   label={t.contact.github}   color="var(--accent)" />
            <SocialBtn href={data.linkedin} label={t.contact.linkedin} color="var(--saber)"  />
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, amount:0.1 }} transition={{ ...spring, delay:0.2 }}>
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div key="success"
                initial={{ opacity:0, scale:.92 }} animate={{ opacity:1, scale:1 }}
                exit={{ opacity:0, scale:.92 }} transition={spring}
                style={{ minHeight:320, display:'flex', flexDirection:'column',
                  alignItems:'center', justifyContent:'center', gap:'1rem',
                  border:'1px solid rgba(var(--accent-rgb,255,232,31),.3)',
                  background:'var(--panel)', padding:'2.5rem', textAlign:'center' }}>
                <motion.div animate={{ rotate:[0,15,-15,0], scale:[1,1.2,1] }}
                  transition={{ duration:0.6, delay:0.2 }}
                  style={{ fontSize:'2.5rem', color:'var(--accent)' }}>✦</motion.div>
                <h3 style={{ fontFamily:'Orbitron,monospace', fontWeight:900, fontSize:'1.05rem',
                  color:'var(--accent)', letterSpacing:'0.2em',
                  textShadow:'0 0 15px rgba(var(--accent-rgb,255,232,31),.5)' }}>
                  {t.contact.successTitle}
                </h3>
                <p style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.95rem',
                  color:'var(--text-dim)', lineHeight:1.7 }}>
                  {t.contact.successMsg}
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit}
                initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
                {['name','email'].map(f => (
                  <Field key={f} label={t.contact[f]}
                    type={f==='email'?'email':'text'}
                    value={form[f]} onChange={v => setForm(p => ({...p,[f]:v}))} />
                ))}
                <div>
                  <label style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.65rem', fontWeight: 600,
                    color:'var(--accent)', letterSpacing:'0.3em',
                    display:'block', marginBottom:'0.5rem' }}>{t.contact.message}</label>
                  <textarea required rows={5} value={form.message}
                    onChange={e => setForm(p => ({...p, message:e.target.value}))}
                    style={{ width:'100%', background:'var(--panel)', color:'var(--text)',
                      fontFamily:'Rajdhani,sans-serif', fontSize:'1rem', fontWeight: 500,
                      padding:'0.75rem 1rem', outline:'none', resize:'vertical', cursor:'none',
                      border:'1px solid rgba(var(--accent-rgb,255,232,31),.3)',
                      transition:'border-color .3s' }}
                    onFocus={e => e.target.style.borderColor='var(--accent)'}
                    onBlur={e  => e.target.style.borderColor='rgba(var(--accent-rgb,255,232,31),.3)'} />
                </div>
                {status === 'error' && (
                  <motion.p initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
                    style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.7rem',
                      color:'#ff2d2d', letterSpacing:'0.1em' }}>
                    ⚠ {t.contact.error}
                  </motion.p>
                )}
                <motion.button type="submit" disabled={status==='sending'}
                  onMouseEnter={playSaberHum}
                  whileHover={{ y:-2, boxShadow:'0 0 40px rgba(var(--accent-rgb,255,232,31),.65)' }}
                  whileTap={{ scale:.97 }}
                  style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.75rem',
                    letterSpacing:'0.2em', textTransform:'uppercase',
                    color: isImperial ? '#020409' : '#ffffff', background:'var(--accent)',
                    padding:'0.9rem 2rem', border:'none', cursor:'none',
                    clipPath:'polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%)',
                    opacity: status==='sending' ? .7 : 1,
                    boxShadow:'0 0 20px rgba(var(--accent-rgb,255,232,31),.35)' }}>
                  {status==='sending' ? t.contact.sending : t.contact.send}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }}
        viewport={{ once:true }} transition={{ delay:0.3 }}
        style={{ maxWidth:1000, margin:'4rem auto 0', paddingTop:'1.5rem',
          borderTop:'1px solid rgba(var(--accent-rgb,255,232,31),.15)',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          flexWrap:'wrap', gap:'1rem' }}>
        <span style={{ fontFamily:'Orbitron,monospace', fontSize:'0.78rem', fontWeight: 700,
          color:'var(--accent)', letterSpacing:'0.15em' }}>
          ⬡ {t.app?.name || 'PRATEEK PARIHAR'}
        </span>
        <span style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.62rem', fontWeight: 500,
          color:'var(--text-dim)', letterSpacing:'0.2em' }}>
          {t.contact.footer} © {new Date().getFullYear()}
        </span>
      </motion.div>
    </section>
  );
}

function InfoRow({ icon, label, value, href }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      whileHover={{ x:4 }} transition={{ type:'spring', stiffness:200, damping:20 }}
      style={{ display:'flex', gap:'0.8rem', alignItems:'flex-start', padding:'0.7rem',
        background: hov ? 'var(--panel)' : 'var(--panel-subtle)',
        border:`1px solid rgba(var(--accent-rgb,255,232,31),${hov?.4:.2})`,
        transition:'background .3s,border-color .3s', cursor:'none' }}>
      <span style={{ fontSize:'1.1rem', flexShrink:0, marginTop:2 }}>{icon}</span>
      <div>
        <div style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.6rem', fontWeight: 600,
          color:'var(--accent)', letterSpacing:'0.3em', marginBottom:'0.2rem' }}>{label}</div>
        {href
          ? <a href={href} target="_blank" rel="noreferrer"
              style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.92rem', fontWeight: 600,
                color:'var(--saber)', textDecoration:'none' }}>{value}</a>
          : <span style={{ fontFamily:'Rajdhani,sans-serif', fontSize:'0.92rem', fontWeight: 600,
              color:'var(--text)' }}>{value}</span>
        }
      </div>
    </motion.div>
  );
}

function SocialBtn({ href, label, color }) {
  return (
    <motion.a href={href} target="_blank" rel="noreferrer"
      onMouseEnter={playSaberHum}
      whileHover={{ y:-2, boxShadow:`0 0 20px ${color}44` }}
      whileTap={{ scale:.96 }}
      style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.65rem',
        letterSpacing:'0.15em', padding:'0.5rem 1.1rem', textDecoration:'none',
        color, border:`1px solid ${color}66`,
        clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
        cursor:'none' }}>
      {label}
    </motion.a>
  );
}

function Field({ label, type, value, onChange }) {
  return (
    <div>
      <label style={{ fontFamily:'Share Tech Mono,monospace', fontSize:'0.65rem', fontWeight: 600,
        color:'var(--accent)', letterSpacing:'0.3em',
        display:'block', marginBottom:'0.5rem' }}>{label}</label>
      <input type={type} required value={value} onChange={e => onChange(e.target.value)}
        style={{ width:'100%', background:'var(--panel)', color:'var(--text)',
          fontFamily:'Rajdhani,sans-serif', fontSize:'1rem', fontWeight: 500,
          padding:'0.75rem 1rem', outline:'none', cursor:'none',
          border:'1px solid rgba(var(--accent-rgb,255,232,31),.3)',
          transition:'border-color .3s' }}
        onFocus={e => e.target.style.borderColor='var(--accent)'}
        onBlur={e  => e.target.style.borderColor='rgba(var(--accent-rgb,255,232,31),.3)'} />
    </div>
  );
}

