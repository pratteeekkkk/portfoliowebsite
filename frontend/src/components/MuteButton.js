import { useState } from 'react';
import { setMuted, isMuted } from '../SoundEngine';

export default function MuteButton() {
  const [muted, setMutedState] = useState(false);

  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  return (
    <button
      onClick={toggle}
      title={muted ? 'Unmute sounds' : 'Mute sounds'}
      style={{
        position: 'fixed', bottom: '1.5rem', left: '1.5rem', zIndex: 999,
        width: 42, height: 42, borderRadius: '50%',
        background: 'var(--panel)', border: '1px solid rgba(var(--accent-rgb,255,232,31),0.3)',
        color: 'var(--accent)', fontSize: '1.1rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'none', transition: 'all .3s',
        backdropFilter: 'blur(10px)',
        boxShadow: muted ? 'none' : '0 0 12px rgba(var(--accent-rgb,255,232,31),0.2)',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(var(--accent-rgb,255,232,31),0.7)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(var(--accent-rgb,255,232,31),0.3)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(var(--accent-rgb,255,232,31),0.3)'; e.currentTarget.style.boxShadow = muted ? 'none' : '0 0 12px rgba(var(--accent-rgb,255,232,31),0.2)'; }}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  );
}
