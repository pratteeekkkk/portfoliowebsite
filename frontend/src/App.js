import React, { useState, useEffect } from 'react';
import Cursor            from './components/Cursor';
import SaberTrail        from './components/SaberTrail';
import StarsBg           from './components/StarsBg';
import NebulaBg          from './components/NebulaBg';
import HyperspaceIntro   from './components/HyperspaceIntro';
import ScrollProgress    from './components/ScrollProgress';
import SectionWipe       from './components/SectionWipe';
import Loader            from './components/Loader';
import Navbar            from './components/Navbar';
import Hero              from './components/Hero';
import Skills            from './components/Skills';
import Projects          from './components/Projects';
import Education         from './components/Education';
import Contact           from './components/Contact';
import AdminDashboard    from './components/AdminDashboard';
import MuteButton        from './components/MuteButton';
import { playHyperspace } from './SoundEngine';
import { useTheme } from './context/ThemeContext';
import { defaultPortfolioData } from './data/portfolioData';

function getVisitorId() {
  let id = localStorage.getItem('sw_vid');
  if (!id) { id = Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem('sw_vid',id); }
  return id;
}

export default function App() {
  const { t } = useTheme();
  const [data,      setData]      = useState(defaultPortfolioData);
  const [loading,   setLoading]   = useState(true);
  const [ready,     setReady]     = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    // Register PWA service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }

    fetch('/api/portfolio')
      .then(r => {
        if (!r.ok) throw new Error('API response not ok');
        return r.json();
      })
      .then(d => {
        if (d && typeof d === 'object') setData(d);
        fetch('/api/analytics/visit', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ visitorId: getVisitorId() }),
        }).catch(() => {});
      })
      .catch((err) => {
        console.warn('Backend API unavailable, using default portfolio data:', err.message);
        setData(defaultPortfolioData);
      })
      .finally(() => {
        setTimeout(() => setLoading(false), 3200);
        setTimeout(() => { setReady(true); playHyperspace(); }, 3700);
      });

    const onKey = (e) => { if (e.ctrlKey && e.shiftKey && e.key === 'A') setShowAdmin(p => !p); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (showAdmin) return <AdminDashboard onClose={() => setShowAdmin(false)} />;

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh', transition: 'background .5s,color .5s' }}>
      <Cursor />
      <SaberTrail />
      <StarsBg />
      <NebulaBg />
      {loading && <Loader />}
      {ready && data && (
        <>
          <HyperspaceIntro />
          <ScrollProgress />
          <SectionWipe />
          <Navbar   data={data} />
          <Hero     data={data} />
          <Skills   skills={data.skills} />
          <Projects projects={data.projects} />
          <Education
            education={data.education}
            certifications={data.certifications}
            activities={data.activities}
          />
          <Contact  data={data} />
          <MuteButton />
          <div style={{ position: 'fixed', bottom: '1rem', right: '1rem', fontSize: '0.52rem',
            fontFamily: 'Share Tech Mono', color: 'rgba(128,128,128,0.22)', zIndex: 10, userSelect: 'none' }}>
            {t.app.adminHint}
          </div>
        </>
      )}
    </div>
  );
}
