import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { playSaberHum, playImperialStab } from '../SoundEngine';

export default function Hero({ data }) {
  const { t, theme, lang, palette } = useTheme();
  const [typed, setTyped] = useState('');
  const [ri, setRi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const [dlAnim, setDlAnim] = useState(false);
  const roles = t.hero.roles || [];

  const isImperial = theme === 'imperial';
  const accent = isImperial ? '#FFE81F' : '#c84b05';
  const saber = isImperial ? '#00cfff' : '#0055aa';
  const purpleAccent = palette?.purple?.color || '#a855f7';

  useEffect(() => {
    if (roles.length === 0) return;
    const cur = roles[ri]; const spd = del ? 40 : 80;
    const tm = setTimeout(() => {
      if (!del) {
        if (ci < cur.length) { setTyped(cur.slice(0, ci + 1)); setCi(c => c + 1); }
        else setTimeout(() => setDel(true), 1800);
      } else {
        if (ci > 0) { setTyped(cur.slice(0, ci - 1)); setCi(c => c - 1); }
        else { setDel(false); setRi(r => (r + 1) % roles.length); }
      }
    }, spd);
    return () => clearTimeout(tm);
  }, [ci, del, ri, roles]);

  const handleDownload = () => {
    playImperialStab();
    setDlAnim(true);
    setTimeout(() => setDlAnim(false), 1500);
    const a = document.createElement('a');
    a.href = '/api/resume';
    a.download = 'Prateek_Parihar_Resume.pdf';
    a.click();
  };

  const spring = { type: 'spring', stiffness: 60, damping: 18 };

  return (
    <section id="about" className="scanlines" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '0 1.5rem', paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
      {/* Left accent line */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
        style={{
          position: 'absolute', left: '5%', top: '15%', bottom: '15%', width: 1, transformOrigin: 'top',
          background: `linear-gradient(180deg,transparent,${accent}88,${accent}33,transparent)`
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }} className="hero-grid">
        {/* LEFT */}
        <div>
          {/* Badge */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ ...spring, delay: 0.1 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              border: `1px solid ${accent}66`, padding: '0.35rem 1rem', marginBottom: '1.2rem',
              background: 'var(--panel-subtle)',
              clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)'
            }}>
            <span style={{ width: 6, height: 6, background: accent, borderRadius: '50%', animation: 'flicker 2s infinite' }} />
            <span style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.62rem', fontWeight: 600, color: accent, letterSpacing: '0.35em' }}>{t.hero.badge}</span>
          </motion.div>

          {/* Name */}
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.2 }}
            style={{
              fontFamily: 'Orbitron,monospace', fontWeight: 900, lineHeight: 1.1,
              fontSize: 'clamp(1.8rem,4.5vw,3.2rem)', color: accent, letterSpacing: '0.05em',
              textShadow: `0 0 30px ${accent}55`, marginBottom: '0.6rem'
            }}>
            {data.name}
          </motion.h1>

          {/* Typewriter */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
            style={{
              fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
              fontSize: 'clamp(0.95rem,2vw,1.35rem)', color: saber,
              letterSpacing: '0.1em', textShadow: isImperial ? `0 0 15px ${saber}88` : 'none',
              marginBottom: '1.2rem', minHeight: '2rem'
            }}>
            {typed}<span style={{ color: accent, animation: 'flicker .8s infinite' }}>|</span>
          </motion.div>

          {/* Summary */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.4 }}
            style={{
              fontFamily: 'Rajdhani,sans-serif', fontSize: 'clamp(0.88rem,1.5vw,1rem)', fontWeight: 500,
              lineHeight: 1.85, color: 'var(--text-dim)', maxWidth: 480, marginBottom: '1.8rem'
            }}>
            {data.summary?.[lang] || data.summary?.en || data.summary}
          </motion.p>

          {/* Buttons */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.5 }}
            className="hero-btns" style={{ marginBottom: '2rem' }}>
            <HeroBtn label={t.hero.viewMissions} accent={accent} dark isImperial={isImperial}
              onMouseEnter={playSaberHum}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} />
            <HeroBtn label={t.hero.contact} accent={saber} outline isImperial={isImperial}
              onMouseEnter={playSaberHum}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} />
            <HeroBtn
              label={dlAnim ? `⬇ ${t.hero.downloading}` : `⬇ ${t.hero.downloadResume}`}
              accent={purpleAccent} outline isImperial={isImperial}
              onMouseEnter={playSaberHum}
              onClick={handleDownload}
            />
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
            className="stats-row">
            {(() => {
              const nums = (t.hero.numbers || ['4', '10+', '1+']);
              const labels = [t.hero.stats.projects, t.hero.stats.stacks, t.hero.stats.years];
              return labels.map((l, i) => (
                <div key={l}>
                  <div style={{ fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: 'clamp(1.3rem,2.5vw,1.7rem)', color: accent }}>{nums[i] || ''}</div>
                  <div style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.58rem', fontWeight: 600, color: 'var(--text-dim)', letterSpacing: '0.2em', marginTop: 2 }}>{l}</div>
                </div>
              ));
            })()}
          </motion.div>
        </div>

        {/* RIGHT — Hologram (hidden on mobile via CSS) */}
        <motion.div className="hero-orb"
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <HologramOrb accent={accent} saber={saber} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 1.8 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem'
        }}>
        <span style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.58rem', fontWeight: 600, color: accent, letterSpacing: '0.3em' }}>{t.hero.scroll}</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 36, background: `linear-gradient(180deg,${accent},transparent)` }} />
      </motion.div>
    </section>
  );
}

function HeroBtn({ label, accent, dark, outline, isImperial, onClick, onMouseEnter }) {
  const textColor = dark ? (isImperial ? '#020409' : '#ffffff') : accent;
  return (
    <motion.button onClick={onClick} onMouseEnter={onMouseEnter}
      whileHover={{ y: -3, boxShadow: `0 0 35px ${accent}88` }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      style={{
        fontFamily: 'Orbitron,monospace', fontWeight: 700,
        fontSize: 'clamp(0.62rem,1.2vw,0.72rem)', letterSpacing: '0.13em',
        textTransform: 'uppercase', cursor: 'none',
        padding: '0.8rem 1.5rem',
        clipPath: 'polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%)',
        color: textColor,
        background: dark ? accent : 'transparent',
        border: outline ? `1px solid ${accent}77` : 'none',
        boxShadow: `0 0 12px ${accent}44`
      }}>
      {label}
    </motion.button>
  );
}


function HologramOrb({ accent, saber }) {
  return (
    <div style={{ position: 'relative', width: 280, height: 280 }}>
      {[{ s: 260, dur: '8s', rev: false, c: accent }, { s: 220, dur: '12s', rev: true, c: saber }, { s: 180, dur: '7s', rev: false, c: `${accent}88` }].map(({ s, dur, rev, c }, i) => (
        <div key={i} style={{
          position: 'absolute', top: '50%', left: '50%', width: s, height: s,
          border: `1px solid ${c}33`, borderRadius: '50%',
          animation: `orbitalSpin${rev ? 'Rev' : ''} ${dur} linear infinite`
        }}>
          <div style={{
            position: 'absolute', top: -4, left: '50%', transform: 'translateX(-50%)',
            width: 8, height: 8, borderRadius: '50%', background: c, boxShadow: `0 0 12px ${c}`
          }} />
        </div>
      ))}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 120, height: 120, borderRadius: '50%', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `radial-gradient(circle at 38% 34%,${saber}33,${accent}22,transparent 70%)`,
        border: `2px solid ${accent}66`,
        boxShadow: `0 0 40px ${accent}22,inset 0 0 30px ${saber}11`,
        animation: 'flicker 3s ease-in-out infinite'
      }}>
        <div style={{
          position: 'absolute', left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg,transparent,${saber}cc,transparent)`,
          animation: 'scanHolo 2s linear infinite'
        }} />
        <span style={{
          fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: '2rem',
          color: accent, textShadow: `0 0 20px ${accent}cc`, zIndex: 1
        }}>PP</span>
      </div>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', width: 150, height: 150,
        animation: 'orbitalSpin 5s linear infinite'
      }}>
        <div style={{
          position: 'absolute', top: -5, left: '50%', transform: 'translateX(-50%)',
          width: 10, height: 10, borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 14px #a855f7'
        }} />
      </div>
    </div>
  );
}
