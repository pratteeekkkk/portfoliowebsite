import React, { createContext, useContext, useState, useEffect } from 'react';
import translations from '../i18n/translations';

const ThemeContext = createContext();

export const THEME_PALETTES = {
  imperial: {
    yellow: { color: '#FFE81F', rgb: '255,232,31' },
    cyan:   { color: '#00cfff', rgb: '0,207,255' },
    red:    { color: '#ff2d2d', rgb: '255,45,45' },
    purple: { color: '#a855f7', rgb: '168,85,247' },
  },
  rebel: {
    yellow: { color: '#b85d00', rgb: '184,93,0' },
    cyan:   { color: '#0066b2', rgb: '0,102,178' },
    red:    { color: '#c5221f', rgb: '197,34,31' },
    purple: { color: '#7e22ce', rgb: '126,34,206' },
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('imperial'); // 'imperial' | 'rebel'
  const [lang,  setLang]  = useState('en');       // 'en' | 'hi'

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'imperial') {
      root.classList.add('dark');
      root.style.setProperty('--bg',           '#020409');
      root.style.setProperty('--bg2',          '#050d1a');
      root.style.setProperty('--bg3',          '#0a1628');
      root.style.setProperty('--text',         '#c8d8f0');
      root.style.setProperty('--text-dim',     'rgba(200,216,240,0.65)');
      root.style.setProperty('--accent',       '#FFE81F');
      root.style.setProperty('--accent-rgb',   '255,232,31');
      root.style.setProperty('--saber',        '#00cfff');
      root.style.setProperty('--saber-rgb',    '0,207,255');
      root.style.setProperty('--panel',        'rgba(10,22,40,0.80)');
      root.style.setProperty('--panel-subtle', 'rgba(10,22,40,0.40)');
      root.style.setProperty('--border',       'rgba(255,232,31,0.18)');
      root.style.setProperty('--star-color',   'white');
    } else {
      root.classList.remove('dark');
      root.style.setProperty('--bg',           '#b0ceec');
      root.style.setProperty('--bg2',          '#43566c');
      root.style.setProperty('--bg3',          '#2b3d51');
      root.style.setProperty('--text',         '#0a1628');
      root.style.setProperty('--text-dim',     '#1e293b');
      root.style.setProperty('--accent',       '#c84b05');  // Rebel orange
      root.style.setProperty('--accent-rgb',   '200,75,5');
      root.style.setProperty('--saber',        '#0055aa');
      root.style.setProperty('--saber-rgb',    '0,85,170');
      root.style.setProperty('--panel',        'rgba(255,255,255,0.75)');
      root.style.setProperty('--panel-subtle', 'rgba(255,255,255,0.45)');
      root.style.setProperty('--border',       'rgba(200,75,5,0.28)');
      root.style.setProperty('--star-color',   '#0a1628');
    }
  }, [theme]);

  const t = translations[lang];
  const palette = THEME_PALETTES[theme];

  const toggleTheme = () => setTheme(p => p === 'imperial' ? 'rebel' : 'imperial');
  const toggleLang  = () => setLang(p  => p  === 'en'       ? 'hi'    : 'en');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, lang, toggleLang, t, palette }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

