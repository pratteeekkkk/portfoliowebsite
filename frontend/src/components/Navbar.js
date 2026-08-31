import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { playToggleClick, playSaberHum } from '../SoundEngine';

export default function Navbar({ data }) {
  const { theme, toggleTheme, lang, toggleLang, t } = useTheme();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const isImperial = theme === 'imperial';
  const accent = isImperial ? '#FFE81F' : '#d4500a';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const goto = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleToggleTheme = () => { playToggleClick(); toggleTheme(); };
  const handleToggleLang  = () => { playToggleClick(); toggleLang();  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.2 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: scrolled ? '0.6rem 1.5rem' : '1rem 1.5rem',
          background: scrolled ? (isImperial ? 'rgba(2,4,9,0.96)' : 'rgba(220,235,250,0.96)') : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? `1px solid ${accent}33` : '1px solid transparent',
          transition: 'padding .4s,background .4s,border-color .4s',
        }}
      >
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onMouseEnter={() => playSaberHum()}
          style={{ fontFamily:'Orbitron,monospace', fontWeight:900, fontSize:'1.05rem',
            color:accent, letterSpacing:'0.2em', background:'none', border:'none', cursor:'none',
            textShadow:`0 0 15px ${accent}88` }}>
          ⬡ PP
        </button>

        {/* Desktop links */}
        <div className="hidden-mobile" style={{ display:'flex', gap:'2rem' }}>
          {Object.entries(t.nav).slice(0,5).map(([key,label]) => (
            <button key={key} onClick={() => goto(key)}
              onMouseEnter={() => playSaberHum()}
              style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:600, fontSize:'0.88rem',
                letterSpacing:'0.2em', textTransform:'uppercase', background:'none', border:'none',
                cursor:'none', color:'var(--text-dim)', transition:'color .3s' }}
              onMouseEnterCapture={e => e.target.style.color = accent}
              onMouseLeaveCapture={e => e.target.style.color = 'var(--text-dim)'}>
              {label}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
          <button onClick={handleToggleLang}
            style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.62rem',
              letterSpacing:'0.1em', color:accent, background:'transparent',
              border:`1px solid ${accent}44`, padding:'0.3rem 0.65rem', cursor:'none', transition:'all .3s' }}
            onMouseEnter={e => e.currentTarget.style.background=`${accent}22`}
            onMouseLeave={e => e.currentTarget.style.background='transparent'}>
            {lang==='en' ? `🇮🇳 ${t.lang.hi}` : `🇺🇸 ${t.lang.en}`}
          </button>

          <button onClick={handleToggleTheme}
            style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.6rem',
              letterSpacing:'0.1em', padding:'0.3rem 0.75rem', cursor:'none',
              border:`1px solid ${accent}44`, transition:'all .3s',
              background:isImperial?'transparent':`${accent}22`, color:accent }}
            onMouseEnter={e => e.currentTarget.style.background=`${accent}33`}
            onMouseLeave={e => e.currentTarget.style.background=isImperial?'transparent':`${accent}22`}>
            {isImperial ? `☀ ${t.theme.rebel}` : `🌑 ${t.theme.imperial}`}
          </button>

          <a href={`mailto:${data?.email||''}`}
            style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.65rem',
              letterSpacing:'0.13em', textTransform:'uppercase', textDecoration:'none',
              color:isImperial?'#020409':'#fff', background:accent,
              padding:'0.38rem 1rem',
              clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
              transition:'all .3s', boxShadow:`0 0 12px ${accent}55`,
              display:'none' }}
            className="show-desktop"
            onMouseEnter={e => e.currentTarget.style.boxShadow=`0 0 28px ${accent}99`}
            onMouseLeave={e => e.currentTarget.style.boxShadow=`0 0 12px ${accent}55`}>
            {t.nav.hire}
          </a>

          {/* Hamburger for mobile */}
          <button onClick={() => setMenuOpen(p => !p)}
            className="show-mobile"
            style={{ background:'none', border:`1px solid ${accent}44`, padding:'0.3rem 0.5rem',
              color:accent, cursor:'none', fontSize:'1rem', display:'none' }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity:0, y:-20 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-20 }}
            transition={{ type:'spring', stiffness:120, damping:18 }}
            style={{
              position:'fixed', top:60, left:0, right:0, zIndex:999,
              background: isImperial ? 'rgba(2,4,9,0.98)' : 'rgba(220,235,250,0.98)',
              borderBottom:`1px solid ${accent}33`,
              backdropFilter:'blur(20px)',
              padding:'1rem 1.5rem',
              display:'flex', flexDirection:'column', gap:'0.8rem',
            }}
          >
            {Object.entries(t.nav).slice(0,5).map(([key,label]) => (
              <button key={key} onClick={() => goto(key)}
                style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.8rem',
                  letterSpacing:'0.2em', textTransform:'uppercase', background:'none',
                  border:'none', cursor:'none', color:accent, textAlign:'left', padding:'0.5rem 0',
                  borderBottom:`1px solid ${accent}22` }}>
                {label}
              </button>
            ))}
            <a href={`mailto:${data?.email||''}`}
              style={{ fontFamily:'Orbitron,monospace', fontWeight:700, fontSize:'0.75rem',
                letterSpacing:'0.15em', color:isImperial?'#020409':'#fff', background:accent,
                padding:'0.65rem 1rem', textAlign:'center', textDecoration:'none',
                clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
                marginTop:'0.3rem' }}>
              {t.nav.hire}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
