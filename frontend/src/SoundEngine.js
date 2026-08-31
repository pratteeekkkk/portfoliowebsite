// SoundEngine.js — all sounds synthesized via Web Audio API (no files needed)
let ctx = null;
let muted = false;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}

export function setMuted(val) { muted = val; }
export function isMuted()     { return muted; }

/* ── Lightsaber hum (short buzz on hover) ── */
export function playSaberHum() {
  if (muted) return;
  try {
    const ac  = getCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const filter = ac.createBiquadFilter();

    filter.type = 'bandpass';
    filter.frequency.value = 120;
    filter.Q.value = 8;

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, ac.currentTime);
    osc.frequency.linearRampToValueAtTime(95, ac.currentTime + 0.08);

    gain.gain.setValueAtTime(0, ac.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, ac.currentTime + 0.02);
    gain.gain.linearRampToValueAtTime(0.05, ac.currentTime + 0.1);
    gain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.25);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + 0.26);
  } catch {}
}

/* ── R2D2 beep on form submit ── */
export function playR2Beep() {
  if (muted) return;
  try {
    const ac = getCtx();
    // Two-tone chirp like R2D2
    [[880, 0], [1320, 0.12], [660, 0.22], [1100, 0.32]].forEach(([freq, when]) => {
      const osc  = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ac.currentTime + when);
      gain.gain.linearRampToValueAtTime(0.18, ac.currentTime + when + 0.01);
      gain.gain.linearRampToValueAtTime(0, ac.currentTime + when + 0.09);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(ac.currentTime + when);
      osc.stop(ac.currentTime + when + 0.1);
    });
  } catch {}
}

/* ── Imperial march stab (project card click) ── */
export function playImperialStab() {
  if (muted) return;
  try {
    const ac = getCtx();
    const osc  = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(220, ac.currentTime);
    osc.frequency.setValueAtTime(196, ac.currentTime + 0.12);
    gain.gain.setValueAtTime(0.12, ac.currentTime);
    gain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + 0.31);
  } catch {}
}

/* ── Hyperspace whoosh (page load) ── */
export function playHyperspace() {
  if (muted) return;
  try {
    const ac   = getCtx();
    const buf  = ac.createBuffer(1, ac.sampleRate * 1.2, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src    = ac.createBufferSource();
    const filter = ac.createBiquadFilter();
    const gain   = ac.createGain();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(200, ac.currentTime);
    filter.frequency.exponentialRampToValueAtTime(4000, ac.currentTime + 0.8);
    filter.frequency.exponentialRampToValueAtTime(200,  ac.currentTime + 1.2);
    filter.Q.value = 3;
    gain.gain.setValueAtTime(0.3, ac.currentTime);
    gain.gain.linearRampToValueAtTime(0, ac.currentTime + 1.2);
    src.buffer = buf;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start(ac.currentTime);
  } catch {}
}

/* ── Theme toggle click ── */
export function playToggleClick() {
  if (muted) return;
  try {
    const ac   = getCtx();
    const osc  = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ac.currentTime);
    osc.frequency.linearRampToValueAtTime(900, ac.currentTime + 0.06);
    gain.gain.setValueAtTime(0.1, ac.currentTime);
    gain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + 0.11);
  } catch {}
}
