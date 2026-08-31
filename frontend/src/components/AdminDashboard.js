import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function AdminDashboard({ onClose }) {
  const { t } = useTheme();
  const [authed,  setAuthed]  = useState(false);
  const [password,setPassword]= useState('');
  const [error,   setError]   = useState('');
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    const res  = await fetch('/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const json = await res.json();
    if (json.ok) { setAuthed(true); loadStats(); }
    else         { setError(t.admin.wrong); setTimeout(() => setError(''), 2500); }
  };

  const loadStats = async () => {
    setLoading(true);
    try {
      const res  = await fetch('/api/admin/stats', { headers: { 'x-admin-token': 'admin-authenticated' } });
      const json = await res.json();
      if (json.ok) setStats(json.stats);
    } finally { setLoading(false); }
  };

  const formatUptime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${h}h ${m}m`;
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#020409', color: '#c8d8f0',
      fontFamily: 'Rajdhani,sans-serif', padding: '2rem',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', borderBottom: '1px solid rgba(255,232,31,0.15)', paddingBottom: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: '1.4rem', color: '#FFE81F', letterSpacing: '0.2em', textShadow: '0 0 15px rgba(255,232,31,0.4)' }}>
            ⬡ {t.admin.title}
          </h1>
          <p style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.62rem', color: 'rgba(255,232,31,0.4)', letterSpacing: '0.3em', marginTop: '0.3rem' }}>
            {t.admin.closeHint}
          </p>
        </div>
        <button onClick={onClose}
          style={{ fontFamily: 'Orbitron,monospace', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', color: '#ff2d2d', background: 'transparent', border: '1px solid rgba(255,45,45,0.4)', padding: '0.5rem 1rem', cursor: 'none', transition: 'all .3s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,45,45,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          ✕ {t.admin.close}
        </button>
      </div>

      {/* Login */}
      {!authed ? (
        <div style={{ maxWidth: 420, margin: '6rem auto', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1.5rem', animation: 'flicker 2s infinite' }}>🔐</div>
          <h2 style={{ fontFamily: 'Orbitron,monospace', color: '#FFE81F', letterSpacing: '0.2em', marginBottom: '2rem', fontSize: '1rem' }}>
            {t.admin.secureAccess}
          </h2>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.62rem', color: 'rgba(255,232,31,0.5)', letterSpacing: '0.3em', display: 'block', marginBottom: '0.5rem' }}>
              {t.admin.password}
            </label>
            <input
              type="password" value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && login()}
              style={{ width: '100%', background: 'rgba(10,22,40,0.8)', color: '#c8d8f0', border: '1px solid rgba(255,232,31,0.3)', padding: '0.75rem 1rem', fontFamily: 'Share Tech Mono,monospace', fontSize: '1rem', outline: 'none', cursor: 'none', textAlign: 'center', letterSpacing: '0.3em' }}
              onFocus={e => e.target.style.borderColor = 'rgba(255,232,31,0.7)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(255,232,31,0.3)'}
            />
          </div>
          {error && <p style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.68rem', color: '#ff2d2d', marginBottom: '1rem', letterSpacing: '0.1em' }}>⚠ {error}</p>}
          <button onClick={login}
            style={{ fontFamily: 'Orbitron,monospace', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.2em', color: '#020409', background: '#FFE81F', padding: '0.8rem 2.5rem', border: 'none', cursor: 'none', clipPath: 'polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%)', boxShadow: '0 0 20px rgba(255,232,31,0.4)', transition: 'all .3s' }}>
            {t.admin.login}
          </button>
          <p style={{ marginTop: '1.5rem', fontFamily: 'Share Tech Mono,monospace', fontSize: '0.6rem', color: 'rgba(255,232,31,0.25)', letterSpacing: '0.15em' }}>
            {t.admin.defaultPassword}
          </p>
        </div>
      ) : loading ? (
        <div style={{ textAlign: 'center', padding: '5rem', fontFamily: 'Orbitron,monospace', color: '#FFE81F', letterSpacing: '0.2em', animation: 'flicker 1s infinite' }}>
          {t.admin.loadingIntel}
        </div>
      ) : stats ? (
        <Dashboard stats={stats} t={t} formatUptime={formatUptime} onRefresh={loadStats} />
      ) : null}

      <style>{`@keyframes flicker{0%,100%{opacity:1}50%{opacity:.7}}`}</style>
    </div>
  );
}

function Dashboard({ stats, t, formatUptime, onRefresh }) {
  const KPI_CARDS = [
    { label: t.admin.pageViews,       value: stats.pageViews,          color: '#FFE81F', icon: '👁' },
    { label: t.admin.uniqueVisitors,  value: stats.uniqueVisitors,     color: '#00cfff', icon: '👤' },
    { label: t.admin.contactForms,    value: stats.contactFormSubmits, color: '#a855f7', icon: '📩' },
    { label: t.admin.projectClicks,   value: stats.totalProjectClicks, color: '#ff2d2d', icon: '🖱' },
  ];

  const maxViews = Math.max(...stats.last7Days.map(d => d.views), 1);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      {/* Refresh */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={onRefresh}
          style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.65rem', letterSpacing: '0.15em', color: '#FFE81F', background: 'transparent', border: '1px solid rgba(255,232,31,0.3)', padding: '0.4rem 1rem', cursor: 'none', transition: 'all .3s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,232,31,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          ↻ {t.admin.refresh}
        </button>
      </div>

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.2rem', marginBottom: '2rem' }}>
        {KPI_CARDS.map(({ label, value, color, icon }) => (
          <div key={label} style={{
            background: 'rgba(10,22,40,0.8)', border: `1px solid ${color}33`,
            padding: '1.5rem', clipPath: 'polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))',
            transition: 'all .3s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor=`${color}66`; e.currentTarget.style.boxShadow=`0 0 20px ${color}22`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=`${color}33`; e.currentTarget.style.boxShadow='none'; }}>
            <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{icon}</div>
            <div style={{ fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: '2rem', color, marginBottom: '0.3rem' }}>{value}</div>
            <div style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.6rem', color: 'rgba(200,216,240,0.45)', letterSpacing: '0.15em' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Last 7 days chart */}
        <div style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(255,232,31,0.15)', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Orbitron,monospace', fontSize: '0.7rem', color: '#FFE81F', letterSpacing: '0.2em', marginBottom: '1.5rem' }}>
            📅 {t.admin.last7}
          </h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: 120 }}>
            {stats.last7Days.map(({ date, views }) => (
              <div key={date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.55rem', color: '#FFE81F', opacity: 0.7 }}>{views}</div>
                <div style={{
                  width: '100%', borderRadius: 2,
                  height: `${Math.max(4, (views / maxViews) * 90)}px`,
                  background: 'linear-gradient(180deg,#FFE81F,rgba(255,232,31,0.3))',
                  boxShadow: views > 0 ? '0 0 8px rgba(255,232,31,0.4)' : 'none',
                  transition: 'height .6s ease',
                }} />
                <div style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.5rem', color: 'rgba(200,216,240,0.4)', textAlign: 'center' }}>
                  {date.slice(5)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project clicks */}
        <div style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(0,207,255,0.15)', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Orbitron,monospace', fontSize: '0.7rem', color: '#00cfff', letterSpacing: '0.2em', marginBottom: '1.2rem' }}>
            🖱 {t.admin.topProjects}
          </h3>
          {Object.keys(stats.projectClicks).length === 0 ? (
            <p style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.65rem', color: 'rgba(200,216,240,0.3)', letterSpacing: '0.1em' }}>{t.admin.noClicksYet}</p>
          ) : (
            Object.entries(stats.projectClicks)
              .sort((a,b) => b[1]-a[1])
              .map(([key, count]) => {
                const name = key.split('-').slice(1).join('-');
                const maxC = Math.max(...Object.values(stats.projectClicks));
                return (
                  <div key={key} style={{ marginBottom: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                      <span style={{ fontFamily: 'Rajdhani,sans-serif', fontSize: '0.85rem', color: 'rgba(200,216,240,0.7)' }}>{name}</span>
                      <span style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.7rem', color: '#00cfff' }}>{count}</span>
                    </div>
                    <div style={{ height: 3, background: 'rgba(0,207,255,0.1)', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${(count/maxC)*100}%`, background: '#00cfff', borderRadius: 2, boxShadow: '0 0 6px rgba(0,207,255,0.5)' }} />
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </div>

      {/* Section views + server info */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(168,85,247,0.15)', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Orbitron,monospace', fontSize: '0.7rem', color: '#a855f7', letterSpacing: '0.2em', marginBottom: '1.2rem' }}>
            👁 {t.admin.sectionViews}
          </h3>
          {Object.keys(stats.sectionViews).length === 0 ? (
            <p style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.65rem', color: 'rgba(200,216,240,0.3)' }}>{t.admin.noSectionViewsYet}</p>
          ) : (
            Object.entries(stats.sectionViews).map(([section, count]) => (
              <div key={section} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid rgba(168,85,247,0.08)' }}>
                <span style={{ fontFamily: 'Rajdhani,sans-serif', fontSize: '0.9rem', color: 'rgba(200,216,240,0.7)', textTransform: 'capitalize' }}>{section}</span>
                <span style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.7rem', color: '#a855f7' }}>{count}</span>
              </div>
            ))
          )}
        </div>

        <div style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(255,45,45,0.15)', padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Orbitron,monospace', fontSize: '0.7rem', color: '#ff2d2d', letterSpacing: '0.2em', marginBottom: '1.2rem' }}>
            🖥 {t.admin.serverStatus}
          </h3>
          {[
            [t.admin.uptime,         formatUptime(stats.uptime)],
            [t.admin.started,        new Date(stats.serverStarted).toLocaleString()],
            [t.admin.pageViews,      stats.pageViews],
            [t.admin.uniqueVisitors, stats.uniqueVisitors],
          ].map(([k,v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid rgba(255,45,45,0.08)' }}>
              <span style={{ fontFamily: 'Share Tech Mono,monospace', fontSize: '0.65rem', color: 'rgba(200,216,240,0.5)', letterSpacing: '0.1em' }}>{k}</span>
              <span style={{ fontFamily: 'Rajdhani,sans-serif', fontSize: '0.88rem', color: '#ff2d2d' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
