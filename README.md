# ⚡ Prateek Parihar — Star Wars Portfolio v4 (FINAL)

## 🚀 All Features

| Feature | Status |
|---|---|
| 🌑 Imperial / ☀ Rebel theme toggle | ✅ |
| 🇮🇳 Hindi / 🇺🇸 English i18n | ✅ |
| 📧 Real email via Nodemailer | ✅ |
| 📊 Admin analytics dashboard (Ctrl+Shift+A) | ✅ |
| ⬡ GitHub links on project cards | ✅ |
| 🌠 Hyperspace intro + whoosh sound | ✅ |
| ✨ Lightsaber cursor trail (canvas) | ✅ |
| 🌌 Animated nebula background | ✅ |
| 🃏 3D tilt project cards (Framer Motion) | ✅ |
| 📜 Section wipe transitions | ✅ |
| 📏 Gold scroll progress bar | ✅ |
| ⬇ Download Holocron (resume PDF) | ✅ |
| 🎞 Spring animations (Framer Motion) | ✅ |
| 📱 Fully mobile responsive | ✅ |
| 🔊 Sound effects + 🔇 Mute button | ✅ |
| 🔍 SEO + Open Graph tags | ✅ |
| 📲 PWA installable | ✅ |
| 🤖 Structured data (Google Rich Results) | ✅ |

---

## 📁 Structure

```
portfolio_v4/
├── backend/
│   ├── index.js          ← Express API (port 5000)
│   ├── resume.pdf        ← ⚠ REPLACE with your real resume PDF
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   ├── index.html    ← SEO + OG + PWA meta tags
    │   ├── manifest.json ← PWA manifest
    │   ├── sw.js         ← Service Worker
    │   └── favicon.svg
    ├── src/
    │   ├── App.js
    │   ├── SoundEngine.js          ← Web Audio API sounds
    │   ├── context/ThemeContext.js ← Theme + i18n
    │   ├── i18n/translations.js   ← EN + HI strings
    │   ├── hooks/useScrollAnim.js
    │   └── components/
    │       ├── Animated.js         ← Framer Motion wrappers
    │       ├── MuteButton.js       ← 🔊/🔇 toggle
    │       ├── Cursor.js
    │       ├── SaberTrail.js
    │       ├── StarsBg.js
    │       ├── NebulaBg.js
    │       ├── HyperspaceIntro.js
    │       ├── ScrollProgress.js
    │       ├── SectionWipe.js
    │       ├── Loader.js
    │       ├── Navbar.js    ← Mobile hamburger menu
    │       ├── Hero.js      ← Resume download
    │       ├── Skills.js    ← Stagger animations
    │       ├── Projects.js  ← 3D tilt + GitHub click
    │       ├── Education.js ← Animated bars
    │       ├── Contact.js   ← Real email + R2D2 beep
    │       └── AdminDashboard.js
    └── package.json
```

---

## ⚙️ Setup

### Step 1 — Add your real resume PDF
```bash
# Replace the placeholder with your real resume:
cp /path/to/your/resume.pdf portfolio_v4/backend/resume.pdf
```

### Step 2 — Configure email
```bash
cd backend
cp .env.example .env
# Edit .env with your Gmail App Password
```

`.env` contents:
```
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=xxxx_xxxx_xxxx_xxxx   # 16-char App Password
EMAIL_TO=prateekparihar311@gmail.com
ADMIN_PASSWORD=your_secret
PORT=5000
```

> **Get Gmail App Password:** Google Account → Security → 2-Step Verification → App Passwords → Generate

### Step 3 — Run backend
```bash
cd backend
npm install
node index.js
# ✅ http://localhost:5000
```

### Step 4 — Run frontend
```bash
cd frontend
npm install
npm start
# ✅ http://localhost:3000
```

---

## 🔑 Admin Dashboard
Press **Ctrl + Shift + A** → enter password (default: `sith_lord_2024`)

---

## 🔊 Sound Effects
| Sound | Trigger |
|---|---|
| Lightsaber hum | Hover over buttons / nav links |
| Imperial stab | Click project GitHub button / download resume |
| R2D2 beep | Contact form sent successfully |
| Hyperspace whoosh | Page loads after intro |
| Toggle click | Theme / language switch |

Use the **🔊 button** (bottom-left) to mute all sounds.

---

## 📲 PWA Installation
1. Open site in Chrome/Edge
2. Click the install icon in address bar  
3. Portfolio installs as a standalone app

---

## 🌐 SEO
- Full Open Graph tags (LinkedIn/WhatsApp previews)
- Twitter Card meta tags
- JSON-LD structured data for Google
- Canonical URL configured

> Update the domain from `prateekparihar.dev` to your real domain in `public/index.html`

---

## 📡 API Endpoints

| Method | Route | Description |
|---|---|---|
| GET  | `/api/portfolio`              | All data |
| GET  | `/api/resume`                 | Download PDF |
| POST | `/api/contact`                | Send email |
| POST | `/api/analytics/visit`        | Track visitor |
| POST | `/api/analytics/project-click`| Track project |
| POST | `/api/analytics/section-view` | Track section |
| POST | `/api/admin/login`            | Admin auth |
| GET  | `/api/admin/stats`            | Analytics data |
