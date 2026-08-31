require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5000'] }));
app.use(express.json());

/* ── Analytics store ── */
const analytics = {
  pageViews: 0, visitors: {}, projectClicks: {},
  contactFormSubmits: 0, sectionViews: {}, dailyViews: {},
  startTime: new Date().toISOString(),
};

/* ── Portfolio data ── */
const portfolioData = {
  name: "Prateek Parihar",
  title: "Full Stack Developer | GenAI & Agentic AI Engineer",
  location: "Panchkula, Haryana",
  email: "prateekparihar311@gmail.com",
  linkedin: "https://www.linkedin.com/in/prateek-parihar-49710b31b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github: "https://github.com/pratteeekkkk?tab=repositories",
  resumeUrl: "https://drive.google.com/drive/folders/104l0p-7YSEz-NuP332dYaOO1BDEgxfIb",
  summary: {
    en: "Computer Science undergraduate with hands-on experience building production-grade Full Stack web applications, Generative AI systems, and Agentic AI pipelines. Proficient in React.js, NestJS, TypeScript, LangChain, LangGraph, and LangSmith.",
    hi: "कंप्यूटर साइंस स्नातक छात्र जिसे प्रोडक्शन-ग्रेड फुल स्टैक वेब एप्लीकेशन, जेनरेटिव AI सिस्टम और एजेंटिक AI पाइपलाइन बनाने का व्यावहारिक अनुभव है।"
  },
  skills: {
    languages: ["JavaScript", "TypeScript", "Java", "Python"],
    frontend: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
    backend: ["Node.js", "NestJS", "Express.js", "REST APIs", "JWT", "RBAC", "Socket.IO", "Microservices", "Redis",],
    databases: ["MongoDB", "PostgreSQL", "Qdrant (Vector DB)"],
    ai: ["LangChain", "LangGraph", "LangSmith", "Groq API", "Cohere API", "Gemini API", "RAG Pipelines", "Multi-Agent Systems", "MCP Ecosystem"],
    tools: ["Git", "Docker", "Postman", "Aws S3", "Vercel", "Aws EC2"],
  },
  projects: [
    { id: 1, name: "FinSight", subtitle: { en: "AI-Powered Financial Analysis Platform", hi: "AI-संचालित वित्तीय विश्लेषण प्लेटफ़ॉर्म" }, github: "https://github.com/prateekparihar/finsight", stack: ["React.js", "NestJS", "TypeScript", "LangChain", "LangGraph", "LangSmith", "Groq API", "Qdrant", "PostgreSQL"], highlights: { en: ["Architected a full-stack financial analytics platform; built a RAG pipeline with LangChain + Qdrant for document ingestion and semantic search on financial data.", "Used Groq API (LLaMA 3) for inference and Cohere Rerank for improved result relevance.", "Set up LangSmith tracing for end-to-end observability and debugging of LangChain pipelines."], hi: ["फुल-स्टैक वित्तीय एनालिटिक्स प्लेटफ़ॉर्म आर्किटेक्ट किया; वित्तीय डेटा पर डॉक्यूमेंट इन्जेशन और सिमेंटिक सर्च के लिए LangChain + Qdrant के साथ RAG पाइपलाइन बनाई।", "इन्फरेंस के लिए Groq API (LLaMA 3) और बेहतर परिणाम प्रासंगिकता के लिए Cohere Rerank का उपयोग किया।", "LangChain पाइपलाइनों की एंड-टू-एंड ऑब्ज़र्वेबिलिटी और डिबगिंग के लिए LangSmith tracing सेटअप की।"] } },
    { id: 2, name: "MCP Ecosystem", subtitle: { en: "Model Context Protocol Toolchain", hi: "मॉडल कॉन्टेक्स्ट प्रोटोकॉल टूलचेन" }, github: "https://github.com/prateekparihar/mcp-ecosystem", stack: ["TypeScript", "Node.js", "LangChain", "LangGraph", "LangSmith", "MCP SDK", "React.js", "Tailwind CSS"], highlights: { en: ["Engineered a custom MCP server ecosystem in TypeScript enabling Claude/LLaMA models to interact with 4+ external tool categories (file system, web search, database query, code execution) via a standardized protocol.", "Built agentic AI workflows using LangGraph enabling LLMs to autonomously chain multiple tool calls per session; integrated LangSmith for end-to-end observability and tracing across workflow runs.", "Developed a dynamic MCP client with runtime tool discovery and structured result routing; built a React + Tailwind CSS playground for testing MCP tool calls."], hi: ["TypeScript में कस्टम MCP सर्वर इकोसिस्टम इंजीनियर किया, जिससे Claude/LLaMA मॉडल standardized protocol के जरिए 4+ बाहरी टूल कैटेगरी (file system, web search, database query, code execution) से इंटरैक्ट कर सकें।", "LangGraph का उपयोग करके agentic AI workflows बनाए, जिससे LLMs हर session में कई tool calls को autonomously chain कर सकें; workflow runs में end-to-end observability और tracing के लिए LangSmith इंटीग्रेट किया।", "Runtime tool discovery और structured result routing के साथ dynamic MCP client विकसित किया; MCP tool calls की testing के लिए React + Tailwind CSS playground बनाया।"] } },
    { id: 3, name: "AI E-Commerce", subtitle: { en: "AI-Powered Full Stack E-Commerce Platform", hi: "AI-संचालित ई-कॉमर्स प्लेटफ़ॉर्म" }, github: "https://github.com/prateekparihar/ai-ecommerce", stack: ["React.js", "Tailwind CSS", "NestJS", "TypeScript", "LangChain", "Groq API", "MongoDB"], highlights: { en: ["Built a full-stack e-commerce platform with demo products; integrated a LangChain-powered AI shopping assistant via RAG over the product catalog for natural language product discovery.", "Used Groq API for fast AI responses; implemented JWT auth, RBAC, and a real-time admin dashboard using MongoDB aggregation pipelines."], hi: ["डेमो प्रोडक्ट्स के साथ फुल-स्टैक ई-कॉमर्स प्लेटफ़ॉर्म बनाया; प्रोडक्ट कैटलॉग पर RAG के माध्यम से LangChain-आधारित AI शॉपिंग असिस्टेंट इंटीग्रेट किया ताकि नैचुरल लैंग्वेज से प्रोडक्ट डिस्कवरी हो सके।", "तेज़ AI रिस्पॉन्स के लिए Groq API का उपयोग किया; MongoDB aggregation pipelines के साथ JWT auth, RBAC और रियल-टाइम एडमिन डैशबोर्ड इम्प्लीमेंट किया।"] } },
    { id: 4, name: "SnapCircle", subtitle: { en: "Full Stack Social Media Application", hi: "फुल स्टैक सोशल मीडिया ऐप" }, github: "https://github.com/prateekparihar/snapcircle", stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Nodemailer", "JWT"], highlights: { en: ["Built Instagram-inspired social app in 5 weeks with JWT auth, bcrypt hashing, Nodemailer OTP, and Multer image upload pipeline supporting uploads up to 5MB."], hi: ["5 हफ्तों में Instagram-प्रेरित सोशल ऐप बनाया, जिसमें JWT auth, bcrypt hashing, Nodemailer OTP और Multer image upload pipeline इम्प्लीमेंट की गई, जो 5MB तक के uploads को support करती है।"] } },
  ],
  education: [
    { degree: "B.Tech – Computer Science Engineering", institution: "Chandigarh Group of Colleges, Landran", score: "CGPA: 7.2", year: "2022–2026" },
    { degree: "Intermediate – PCM (CBSE)", institution: "Govt. Model Senior Secondary School, Chandigarh", score: "88.6%", year: "2021" },
    { degree: "Matriculation (ICSE)", institution: "Little Flower Convent School", score: "93%", year: "2019" },
  ],
  certifications: ["AMD AI Inference Certificate", "Consolation Prize – B-Started Startup Event (Product Pitching)"],
  activities: ["Artist – Rangmanch Theatre Club", "Represented college in Uttarakhand folk dance", "State-Level Basketball Player (U-17)", "2nd Prize – Inter-College Photography Competition", "Music Production"],
};

/* ── Nodemailer ── */
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

/* ── Routes ── */
app.get('/api/portfolio', (req, res) => {
  analytics.pageViews++;
  const today = new Date().toISOString().split('T')[0];
  analytics.dailyViews[today] = (analytics.dailyViews[today] || 0) + 1;
  res.json(portfolioData);
});

// ── RESUME PDF download ──
app.get('/api/resume', (req, res) => {
  const filePath = path.join(__dirname, 'resume.pdf');
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Resume not found. Place resume.pdf in backend folder.' });
  }
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Prateek_Parihar_Resume.pdf"');
  res.sendFile(filePath);
});

app.post('/api/analytics/visit', (req, res) => {
  const { visitorId } = req.body;
  if (!visitorId) return res.json({ ok: false });
  if (!analytics.visitors[visitorId]) analytics.visitors[visitorId] = { visits: 0, lastSeen: null };
  analytics.visitors[visitorId].visits++;
  analytics.visitors[visitorId].lastSeen = new Date().toISOString();
  res.json({ ok: true });
});

app.post('/api/analytics/project-click', (req, res) => {
  const { projectId, projectName } = req.body;
  const key = `${projectId}-${projectName}`;
  analytics.projectClicks[key] = (analytics.projectClicks[key] || 0) + 1;
  res.json({ ok: true });
});

app.post('/api/analytics/section-view', (req, res) => {
  const { section } = req.body;
  analytics.sectionViews[section] = (analytics.sectionViews[section] || 0) + 1;
  res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ ok: false, error: 'All fields required' });
  analytics.contactFormSubmits++;
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log(`📩 [No email configured] From: ${name} <${email}>\n${message}`);
    return res.json({ ok: true });
  }
  try {
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: `🌌 New Transmission from ${name}`,
      html: `<div style="font-family:monospace;background:#020409;color:#FFE81F;padding:2rem;border:1px solid #FFE81F"><h2>⚡ NEW TRANSMISSION</h2><p><b>FROM:</b> ${name}</p><p><b>EMAIL:</b> ${email}</p><hr/><p style="color:#c8d8f0">${message}</p></div>`,
    });
    await transporter.sendMail({
      from: `"Prateek Parihar" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `✅ Transmission Received — Prateek Parihar`,
      html: `<div style="font-family:monospace;background:#020409;color:#c8d8f0;padding:2rem"><h2 style="color:#FFE81F">🌌 Received</h2><p>Greetings ${name}, your message has been received. I'll respond shortly.</p><p style="color:#FFE81F">May the Force be with you.</p><p>— Prateek Parihar</p></div>`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Email error:', err.message);
    res.status(500).json({ ok: false, error: 'Email failed' });
  }
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === (process.env.ADMIN_PASSWORD || 'sith_lord_2024'))
    res.json({ ok: true, token: 'admin-authenticated' });
  else res.status(401).json({ ok: false, error: 'Access Denied' });
});

app.get('/api/admin/stats', (req, res) => {
  if (req.headers['x-admin-token'] !== 'admin-authenticated')
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    last7.push({ date: key, views: analytics.dailyViews[key] || 0 });
  }
  res.json({
    ok: true, stats: {
      pageViews: analytics.pageViews,
      uniqueVisitors: Object.keys(analytics.visitors).length,
      contactFormSubmits: analytics.contactFormSubmits,
      totalProjectClicks: Object.values(analytics.projectClicks).reduce((a, b) => a + b, 0),
      projectClicks: analytics.projectClicks,
      sectionViews: analytics.sectionViews,
      last7Days: last7, uptime: process.uptime(),
      serverStarted: analytics.startTime,
    }
  });
});

const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log(`✅  Backend  → http://localhost:${PORT}`);
  console.log(`📄  Resume  → http://localhost:${PORT}/api/resume`);
  console.log(`📊  Admin   → Ctrl+Shift+A on frontend`);
  console.log(`📧  Email configured: ${!!process.env.EMAIL_USER}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`ℹ Backend is already running on port ${PORT}.`);
    process.exit(0);
    return;
  }
  console.error('❌ Backend failed to start:', err.message);
  process.exit(1);
});
