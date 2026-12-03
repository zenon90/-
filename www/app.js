// ==========================================
// Zenon Unified Core Engine (app.js)
// ==========================================

const ZENON_FIREBASE_CONFIG = {
  apiKey: "AIzaSyA7e5bgr0jVqic6SjOXx8KZXhiai3D86S4",
  authDomain: "zenon90-ebeb1.firebaseapp.com",
  databaseURL: "https://zenon90-e3e25-default-rtdb.firebaseio.com",
  projectId: "zenon90-ebeb1",
  storageBucket: "zenon90-ebeb1.firebasestorage.app",
  messagingSenderId: "602087080892",
  appId: "1:602087080892:web:4456d0019ce43e95eca1b9",
  measurementId: "G-TXLZRNTSM4"
};

const DB_URL = "https://zenon90-e3e25-default-rtdb.firebaseio.com";
const DEV_PHONE = "201117092028";
const DEV_PASS = "zenfar1357924682058";

// 1. تهيئة Firebase بشكل آمن وفوري لمنع أي خطأ no-app
function ensureFirebaseApp() {
  if (typeof firebase !== "undefined") {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(ZENON_FIREBASE_CONFIG);
    }
    return firebase.app();
  }
  return null;
}
ensureFirebaseApp();

// 2. دوال قاعدة البيانات المباشرة (REST API)
async function fbGet(path) {
  try {
    const res = await fetch(`${DB_URL}/${path}.json`);
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    console.error("fbGet error:", e);
    return null;
  }
}

async function fbSet(path, data) {
  try {
    const res = await fetch(`${DB_URL}/${path}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (e) {
    console.error("fbSet error:", e);
    return null;
  }
}

async function fbUpdate(path, data) {
  try {
    const res = await fetch(`${DB_URL}/${path}.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (e) {
    console.error("fbUpdate error:", e);
    return null;
  }
}

async function fbPush(path, data) {
  try {
    const res = await fetch(`${DB_URL}/${path}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (e) {
    console.error("fbPush error:", e);
    return null;
  }
}

async function fbDelete(path) {
  try {
    const res = await fetch(`${DB_URL}/${path}.json`, { method: "DELETE" });
    return await res.json();
  } catch (e) {
    console.error("fbDelete error:", e);
    return null;
  }
}

// 3. إدارة الجلسة والمطور
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("zenon_user") || "null");
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem("zenon_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("zenon_user");
  }
}

function isDeveloper(user = getCurrentUser()) {
  if (!user) return false;
  const cleanPhone = String(user.phone || "").replace(/\D/g, "");
  return cleanPhone.endsWith("1117092028") || user.role === "developer" || user.id === "dev_zenon";
}

// 4. تنظيف أي Service Worker قديم لمنع تداخل التصميم
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(regs => {
    regs.forEach(r => r.unregister());
  }).catch(() => {});
}

// 5. حقن التصميم الموحد
function injectUnifiedStyles() {
  if (document.getElementById("zenon-unified-css")) return;
  const style = document.createElement("style");
  style.id = "zenon-unified-css";
  style.textContent = `
    :root {
      --bg-main: #090414;
      --bg-card: rgba(24, 12, 48, 0.94);
      --border-neon: #9d4edd;
      --glow-neon: 0 0 14px rgba(157, 78, 221, 0.55);
      --text-main: #f3e8ff;
      --text-muted: #c7b3e5;
      --accent: #7b2cbf;
      --input-bg: rgba(13, 6, 28, 0.95);
    }
    body.light-mode {
      --bg-main: #f4effc;
      --bg-card: rgba(255, 255, 255, 0.96);
      --border-neon: #7b2cbf;
      --glow-neon: 0 4px 16px rgba(123, 44, 191, 0.22);
      --text-main: #1b0a33;
      --text-muted: #5a3d80;
      --input-bg: #ffffff;
    }
    * { box-sizing: border-box; font-family: Tahoma, Arial, sans-serif; }
    html, body {
      margin: 0; padding: 0;
      background: var(--bg-main);
      color: var(--text-main);
      min-height: 100vh;
      overflow-x: hidden;
    }
    body {
      padding-top: 86px !important;
      display: flex;
      flex-direction: column;
    }
    .topbar {
      position: fixed; top: 0; left: 0; right: 0; height: 68px;
      background: rgba(12, 5, 28, 0.96);
      backdrop-filter: blur(10px);
      border-bottom: 1.5px solid var(--border-neon);
      box-shadow: var(--glow-neon);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 16px; z-index: 1000;
    }
    body.light-mode .topbar { background: rgba(255, 255, 255, 0.96); }
    .topbar-logo {
      font-size: 21px; font-weight: bold; color: #e0aaff;
      text-decoration: none; text-shadow: 0 0 10px #9d4edd;
      letter-spacing: 0.5px;
    }
    body.light-mode .topbar-logo { color: #5a189a; text-shadow: none; }
    .topbar-avatar {
      width: 42px; height: 42px; border-radius: 50%;
      border: 2px solid var(--border-neon);
      box-shadow: var(--glow-neon);
      object-fit: cover; cursor: pointer;
    }
    .menu-btn {
      width: 42px; height: 42px; border-radius: 12px;
      background: transparent !important; border: 1.5px solid var(--border-neon) !important;
      color: var(--text-main) !important; font-size: 20px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      box-shadow: var(--glow-neon); padding: 0 !important;
    }
    .sidebar-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.65);
      z-index: 1100; display: none;
    }
    .sidebar-overlay.open { display: block; }
    .sidebar {
      position: fixed; top: 0; bottom: 0; width: 275px;
      background: var(--bg-card);
      border-inline-start: 1.5px solid var(--border-neon);
      box-shadow: var(--glow-neon);
      z-index: 1200; padding: 18px;
      display: flex; flex-direction: column; gap: 10px;
      transition: transform 0.28s ease;
      overflow-y: auto;
    }
    html[dir="rtl"] .sidebar { right: 0; transform: translateX(105%); }
    html[dir="rtl"] .sidebar.open { transform: translateX(0); }
    html[dir="ltr"] .sidebar { left: 0; transform: translateX(-105%); }
    html[dir="ltr"] .sidebar.open { transform: translateX(0); }
    .sidebar-link {
      display: flex; align-items: center; gap: 10px;
      padding: 11px 14px; border-radius: 12px;
      border: 1px solid rgba(157, 78, 221, 0.35);
      color: var(--text-main); text-decoration: none;
      font-size: 14px; transition: 0.2s;
    }
    .sidebar-link:hover { background: var(--accent); color: #fff; }
    .container, .main-content {
      width: 100%; max-width: 820px; margin: 0 auto;
      padding: 12px 16px 40px; flex: 1;
    }
    .card, .neon-card, .menu-card, .modal-box, .service-card {
      background: var(--bg-card) !important;
      border: 1.5px solid var(--border-neon) !important;
      box-shadow: var(--glow-neon) !important;
      border-radius: 16px !important;
      padding: 18px !important;
      color: var(--text-main) !important;
    }
    input, textarea, select, .input, .neon-input {
      width: 100% !important;
      background: var(--input-bg) !important;
      color: var(--text-main) !important;
      border: 1.5px solid var(--border-neon) !important;
      border-radius: 12px !important;
      padding: 11px 14px !important;
      font-size: 14px !important;
      outline: none !important;
      margin-bottom: 10px;
    }
    input:focus, textarea:focus, select:focus {
      box-shadow: 0 0 12px rgba(157, 78, 221, 0.75) !important;
    }
    button, .btn, .neon-btn, .filter-btn {
      background: linear-gradient(135deg, #5a189a, #9d4edd) !important;
      color: #ffffff !important;
      border: 1px solid #c77dff !important;
      border-radius: 12px !important;
      padding: 10px 16px !important;
      font-size: 14px !important;
      cursor: pointer !important;
      box-shadow: 0 0 10px rgba(157, 78, 221, 0.45) !important;
      transition: transform 0.15s, opacity 0.15s;
    }
    button:hover, .btn:hover { opacity: 0.92; transform: translateY(-1px); }
    .btn-secondary, .btn-cancel {
      background: rgba(60, 25, 110, 0.7) !important;
      border: 1px solid var(--border-neon) !important;
    }
    .btn-danger {
      background: linear-gradient(135deg, #9b111e, #d90429) !important;
      border-color: #ff4d6d !important;
    }
    .zenon-footer {
      margin-top: auto; padding: 24px 16px;
      border-top: 1px solid rgba(157, 78, 221, 0.4);
      text-align: center; background: rgba(10, 4, 22, 0.85);
    }
    body.light-mode .zenon-footer { background: rgba(240, 232, 255, 0.9); }
    .social-apps-row {
      display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px;
    }
    .app-icon-circle {
      width: 46px; height: 46px; border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      border: 1.5px solid var(--border-neon);
      box-shadow: var(--glow-neon);
      transition: transform 0.2s; text-decoration: none;
    }
    .app-icon-circle:hover { transform: translateY(-3px) scale(1.06); }
    .zenon-info-overlay {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.78);
      z-index: 2000; display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .zenon-info-overlay.open { display: flex; }
    .zenon-info-box {
      width: 100%; max-width: 440px;
      background: var(--bg-card); border: 1.5px solid #e0aaff;
      border-radius: 18px; padding: 22px; box-shadow: 0 0 28px rgba(157, 78, 221, 0.85);
      text-align: start; line-height: 1.7;
    }
    .floating-widgets {
      position: fixed; bottom: 20px; right: 18px;
      display: flex; flex-direction: column; align-items: center; gap: 12px;
      z-index: 1500;
    }
    .zenon-ai-fab {
      width: 60px; height: 60px; border-radius: 50% !important;
      background: radial-gradient(circle, #3c096c, #10002b) !important;
      border: 2px solid #e0aaff !important;
      box-shadow: 0 0 18px rgba(199, 125, 255, 0.8) !important;
      cursor: pointer; padding: 3px !important; overflow: hidden;
      display: flex; align-items: center; justify-content: center;
    }
    .music-fab {
      width: 46px; height: 46px; border-radius: 50% !important;
      background: linear-gradient(135deg, #5a189a, #9d4edd) !important;
      border: 1.5px solid #e0aaff !important;
      box-shadow: 0 0 14px rgba(157, 78, 221, 0.75) !important;
      color: #fff; font-size: 19px; cursor: pointer; padding: 0 !important;
      display: flex; align-items: center; justify-content: center;
    }
    .music-fab.playing { animation: pulseMusic 1.6s infinite; }
    @keyframes pulseMusic {
      0%, 100% { box-shadow: 0 0 10px #c77dff; }
      50% { box-shadow: 0 0 24px #e0aaff; }
    }
    .ai-modal {
      position: fixed; bottom: 145px; right: 18px; width: 320px; max-width: calc(100vw - 36px);
      background: var(--bg-card); border: 1.5px solid #e0aaff;
      border-radius: 20px; box-shadow: 0 0 25px rgba(157, 78, 221, 0.85);
      z-index: 1600; display: none; flex-direction: column; overflow: hidden;
    }
    .ai-modal.open { display: flex; }
    .ai-avatar-stage {
      background: linear-gradient(180deg, #240046, #10002b);
      padding: 12px; text-align: center; border-bottom: 1px solid rgba(224,170,255,0.3);
      position: relative;
    }
    .ai-chat-body {
      height: 210px; overflow-y: auto; padding: 12px;
      display: flex; flex-direction: column; gap: 8px; font-size: 13px;
    }
    .ai-msg {
      padding: 8px 12px; border-radius: 12px; max-width: 85%; line-height: 1.5;
    }
    .ai-msg.bot { background: rgba(123, 44, 191, 0.35); border: 1px solid #9d4edd; align-self: flex-start; }
    .ai-msg.user { background: #5a189a; color: #fff; align-self: flex-end; }
    @keyframes animeBlink {
      0%, 92%, 100% { transform: scaleY(1); }
      95% { transform: scaleY(0.1); }
    }
    .anime-eyes { transform-origin: center 48px; animation: animeBlink 4s infinite; }
    .anime-mouth.speaking { animation: animeSpeak 0.22s infinite alternate; transform-origin: center 63px; }
    @keyframes animeSpeak {
      from { transform: scaleY(0.5); }
      to { transform: scaleY(1.8); }
    }
  `;
  document.head.appendChild(style);
}

// 6. قاموس الترجمة الشامل لكامل الموقع
const TRANSLATIONS = {
  ar: {
    home: "القائمة الرئيسية", profile: "الملف الشخصي", updates: "قناة التحديثات",
    works: "أعمال المطور", collab: "أعمال التعاون", services: "الخدمات",
    delivered: "خدمات تم تقديمها", contact: "تواصل مع المطور مباشرة",
    install: "تثبيت التطبيق", admin: "لوحة التحكم", theme: "تبديل الوضع (فاتح / داكن)",
    about: "عن المطور", policy: "سياسة الخدمة", rights: "جميع الحقوق محفوظة zenon 90 ®",
    orderNow: "اطلب الآن", send: "إرسال", cancel: "إلغاء", all: "الكل",
    apps: "تطبيقات APK", websites: "مواقع إلكترونية", bots: "بوتات",
    aiTitle: "مساعدة زينون", aiPlaceholder: "اسألني أي شيء عن زينون...",
    aiWelcome: "مرحباً بك في عالم زينون! أنا مساعدة زينون، كيف يمكنني مساعدتك اليوم؟",
    voiceChat: "محادثة صوتية"
  },
  en: {
    home: "Home Menu", profile: "Profile", updates: "Updates Channel",
    works: "Developer Works", collab: "Collaborations", services: "Services",
    delivered: "Delivered Services", contact: "Contact Developer",
    install: "Install App", admin: "Admin Panel", theme: "Toggle Theme (Light / Dark)",
    about: "About Developer", policy: "Terms of Service", rights: "All Rights Reserved zenon 90 ®",
    orderNow: "Order Now", send: "Send", cancel: "Cancel", all: "All",
    apps: "APK Apps", websites: "Websites", bots: "Bots",
    aiTitle: "Zenon Assistant", aiPlaceholder: "Ask me anything about Zenon...",
    aiWelcome: "Welcome to Zenon! I am Zenon Assistant, how can I help you today?",
    voiceChat: "Voice Chat"
  },
  ru: {
    home: "Главное меню", profile: "Профиль", updates: "Канал обновлений",
    works: "Работы разработчика", collab: "Сотрудничество", services: "Услуги",
    delivered: "Выполненные услуги", contact: "Связаться с разработчиком",
    install: "Установить приложение", admin: "Панель управления", theme: "Сменить тему",
    about: "О разработчике", policy: "Условия использования", rights: "Все права защищены zenon 90 ®",
    orderNow: "Заказать сейчас", send: "Отправить", cancel: "Отмена", all: "Все",
    apps: "APK Приложения", websites: "Веб-сайты", bots: "Боты",
    aiTitle: "Помощник Zenon", aiPlaceholder: "Спросите меня о Zenon...",
    aiWelcome: "Добро пожаловать в Zenon! Чем я могу вам помочь?",
    voiceChat: "Голосовой чат"
  },
  hi: {
    home: "मुख्य मेनू", profile: "प्रोफ़ाइल", updates: "अपडेट चैनल",
    works: "डेवलपर कार्य", collab: "सहयोग कार्य", services: "सेवाएं",
    delivered: "दी गई सेवाएं", contact: "डेवलपर से संपर्क करें",
    install: "ऐप इंस्टॉल करें", admin: "एडमिन पैनल", theme: "थीम बदलें",
    about: "डेवलपर के बारे में", policy: "सेवा की शर्तें", rights: "सर्वाधिकार सुरक्षित zenon 90 ®",
    orderNow: "अभी ऑर्डर करें", send: "भेजें", cancel: "रद्द करें", all: "सभी",
    apps: "APK ऐप्स", websites: "वेबसाइटें", bots: "बॉट्स",
    aiTitle: "ज़ेनॉन सहायक", aiPlaceholder: "ज़ेनॉन के बारे में कुछ भी पूछें...",
    aiWelcome: "ज़ेनॉन में आपका स्वागत है! मैं आपकी क्या मदद कर सकती हूँ?",
    voiceChat: "वॉयस चैट"
  }
};

function getLang() {
  return localStorage.getItem("zenon_lang") || "ar";
}

function t(key) {
  const lang = getLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.ar[key] || key;
}

function applyLanguage(lang) {
  localStorage.setItem("zenon_lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (k) el.textContent = t(k);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (k) el.placeholder = t(k);
  });
}

// نافذة عرض معلومات (عن المطور / سياسة الخدمة)
function openZenonInfoModal(type) {
  let modal = document.getElementById("zenonInfoOverlay");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "zenonInfoOverlay";
    modal.className = "zenon-info-overlay";
    modal.innerHTML = `
      <div class="zenon-info-box">
        <h3 id="zenonInfoTitle" style="margin-top:0;color:#e0aaff;"></h3>
        <p id="zenonInfoBody" style="font-size:14px;color:var(--text-main);white-space:pre-line;"></p>
        <button onclick="document.getElementById('zenonInfoOverlay').classList.remove('open')" style="width:100%;margin-top:10px;">إغلاق</button>
      </div>
    `;
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };
    document.body.appendChild(modal);
  }
  const titleEl = document.getElementById("zenonInfoTitle");
  const bodyEl = document.getElementById("zenonInfoBody");
  if (type === "about") {
    titleEl.textContent = "عن المطور — 𓄂Zenon𓆃";
    bodyEl.textContent = "المطور Zenon 90 — متخصص في تصميم وتطوير المواقع الإلكترونية المتكاملة، تطبيقات الأندرويد (APK)، وبوتات واتساب وتليجرام وديسكورد الاحترافية.\n\nللتواصل المباشر:\n• واتساب وتليجرام: +201117092028\n• البريد الإلكتروني: zenon.90x@gmail.com";
  } else {
    titleEl.textContent = "سياسة الخدمة — 𓄂Zenon𓆃";
    bodyEl.textContent = "1. جميع البيانات والحسابات المسجلة في منصة Zenon محمية وتُستخدم فقط لتقديم الخدمات والتواصل المباشر مع المطور.\n2. يُمنع نشر أي محتوى مسيء أو مخالف في التعليقات أو المحادثات، ويحق لإدارة الموقع حظر أي حساب مخالف.\n3. جميع المشاريع والتطبيقات المعروضة تخضع لحقوق الملكية الفكرية الخاصة بـ Zenon 90 ®.";
  }
  modal.classList.add("open");
}

// 7. بناء الشريط العلوي والقائمة الجانبية والتذييل بروابطك الفعلية
function renderLayoutChrome() {
  injectUnifiedStyles();
  const savedTheme = localStorage.getItem("zenon_theme");
  if (savedTheme === "light") document.body.classList.add("light-mode");

  const user = getCurrentUser();
  const avatarSrc = (user && user.avatar) ? user.avatar : "hero.jpg";
  const lang = getLang();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const oldTop = document.querySelector(".topbar");
  if (oldTop) oldTop.remove();

  const topbar = document.createElement("header");
  topbar.className = "topbar";
  topbar.innerHTML = `
    <button class="menu-btn" id="zenonMenuBtn" aria-label="Menu">☰</button>
    <a href="index.html" class="topbar-logo">𓄂Zenon𓆃</a>
    <img src="${avatarSrc}" alt="Profile" class="topbar-avatar" onclick="location.href='${user ? 'profile.html' : 'auth.html'}'">
  `;
  document.body.prepend(topbar);

  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  const sidebar = document.createElement("aside");
  sidebar.className = "sidebar";
  sidebar.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong style="color:#e0aaff;font-size:17px;">𓄂Zenon𓆃</strong>
      <button id="closeSidebarBtn" style="padding:4px 10px !important;">✕</button>
    </div>
    <a href="index.html" class="sidebar-link">🏠 <span data-i18n="home">${t("home")}</span></a>
    <a href="${user ? 'profile.html' : 'auth.html'}" class="sidebar-link">👤 <span data-i18n="profile">${t("profile")}</span></a>
    <a href="updates.html" class="sidebar-link">📢 <span data-i18n="updates">${t("updates")}</span></a>
    <a href="works.html" class="sidebar-link">🚀 <span data-i18n="works">${t("works")}</span></a>
    <a href="collab.html" class="sidebar-link">🤝 <span data-i18n="collab">${t("collab")}</span></a>
    <a href="services.html" class="sidebar-link">⚡ <span data-i18n="services">${t("services")}</span></a>
    <a href="delivered.html" class="sidebar-link">✅ <span data-i18n="delivered">${t("delivered")}</span></a>
    <a href="chat.html" class="sidebar-link">💬 <span data-i18n="contact">${t("contact")}</span></a>
    ${isDeveloper(user) ? `<a href="admin.html" class="sidebar-link">🛡️ <span data-i18n="admin">${t("admin")}</span></a>` : ""}
    <select id="zenonLangSelect" style="margin-top:6px;">
      <option value="ar" ${lang === "ar" ? "selected" : ""}>العربية</option>
      <option value="en" ${lang === "en" ? "selected" : ""}>English</option>
      <option value="ru" ${lang === "ru" ? "selected" : ""}>Русский</option>
      <option value="hi" ${lang === "hi" ? "selected" : ""}>हिन्दी</option>
    </select>
    <button id="zenonThemeBtn" style="width:100%;">🌓 <span data-i18n="theme">${t("theme")}</span></button>
    <button onclick="triggerAppDownloadOrInstall()" style="width:100%;">📲 <span data-i18n="install">${t("install")}</span></button>
  `;
  document.body.appendChild(overlay);
  document.body.appendChild(sidebar);

  document.getElementById("zenonMenuBtn").onclick = () => {
    sidebar.classList.add("open");
    overlay.classList.add("open");
  };
  const closeMenu = () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  };
  overlay.onclick = closeMenu;
  document.getElementById("closeSidebarBtn").onclick = closeMenu;

  document.getElementById("zenonLangSelect").onchange = (e) => {
    applyLanguage(e.target.value);
  };
  document.getElementById("zenonThemeBtn").onclick = () => {
    document.body.classList.toggle("light-mode");
    localStorage.setItem("zenon_theme", document.body.classList.contains("light-mode") ? "light" : "dark");
  };

  if (!document.querySelector(".zenon-footer")) {
    const footer = document.createElement("footer");
    footer.className = "zenon-footer";
    footer.innerHTML = `
      <div class="social-apps-row">
        <a href="https://wa.me/201117092028" target="_blank" rel="noopener" class="app-icon-circle" style="background:#25D366;" title="WhatsApp">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="#fff"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
        </a>
        <a href="https://t.me/201117092028" target="_blank" rel="noopener" class="app-icon-circle" style="background:#229ED9;" title="Telegram">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="#fff"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
        </a>
        <a href="mailto:zenon.90x@gmail.com" class="app-icon-circle" style="background:#EA4335;" title="Gmail">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="#fff"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
        </a>
        <a href="https://www.facebook.com/share/1Lvm3GtkkZ/" target="_blank" rel="noopener" class="app-icon-circle" style="background:#1877F2;" title="Facebook">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="#fff"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
        </a>
        <a href="https://www.instagram.com/zenon_v90?hvrq=NGg5OG9hYXIwNWJ3" target="_blank" rel="noopener" class="app-icon-circle" style="background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);" title="Instagram">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="#fff"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <a href="https://www.tiktok.com/@zenitsu101099?_r=1&_t=ZS-9BtqqWT5HHA" target="_blank" rel="noopener" class="app-icon-circle" style="background:#000000;" title="TikTok">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
        </a>
      </div>
      <div style="font-size:13px;color:var(--text-muted);margin-bottom:8px;" data-i18n="rights">${t("rights")}</div>
      <div style="font-size:13px;">
        <a href="javascript:void(0)" onclick="openZenonInfoModal('about')" style="color:#c77dff;text-decoration:none;font-weight:bold;" data-i18n="about">${t("about")}</a>
        <span style="margin:0 8px;color:var(--text-muted);">|</span>
        <a href="javascript:void(0)" onclick="openZenonInfoModal('policy')" style="color:#c77dff;text-decoration:none;font-weight:bold;" data-i18n="policy">${t("policy")}</a>
      </div>
    `;
    document.body.appendChild(footer);
  }

  initFloatingWidgets();
}

// 8. مساعدة زينون التفاعلية ومشغل aural.mp3 المستمر بين الصفحات دون إعادة
function initFloatingWidgets() {
  if (document.querySelector(".floating-widgets")) return;

  const widgets = document.createElement("div");
  widgets.className = "floating-widgets";
  widgets.innerHTML = `
    <button class="zenon-ai-fab" id="zenonAiBtn" title="مساعدة زينون">
      <svg viewBox="0 0 100 100" width="52" height="52">
        <path d="M20 55 C15 25, 85 25, 80 55 L85 88 L68 78 L32 78 L15 88 Z" fill="#7b2cbf"/>
        <circle cx="50" cy="52" r="24" fill="#ffe5d9"/>
        <ellipse cx="41" cy="51" rx="4.2" ry="5" fill="#3c096c"/>
        <circle cx="42.2" cy="49.5" r="1.5" fill="#ffffff"/>
        <ellipse cx="59" cy="51" rx="4.2" ry="5" fill="#3c096c"/>
        <circle cx="60.2" cy="49.5" r="1.5" fill="#ffffff"/>
        <circle cx="35" cy="57" r="2.5" fill="#ff8fa3" opacity="0.6"/>
        <circle cx="65" cy="57" r="2.5" fill="#ff8fa3" opacity="0.6"/>
        <path d="M46 62 Q50 66 54 62" stroke="#d90429" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="music-fab" id="zenonMusicBtn" title="تشغيل / إيقاف موسيقى الخلفية">🎵</button>
  `;
  document.body.appendChild(widgets);

  // استكمال موسيقى aural.mp3 من نفس اللحظة عند الانتقال بين الصفحات
  const audio = new Audio("aural.mp3");
  audio.loop = true;
  audio.volume = 0.45;
  const savedTime = parseFloat(sessionStorage.getItem("zenon_music_time") || "0");
  if (!isNaN(savedTime) && savedTime > 0) {
    audio.currentTime = savedTime;
  }
  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem("zenon_music_time", String(audio.currentTime));
    }
  }, 500);
  window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("zenon_music_time", String(audio.currentTime));
  });

  const musicBtn = document.getElementById("zenonMusicBtn");
  let isMusicPlaying = localStorage.getItem("zenon_music") !== "off";

  function updateMusicUI() {
    if (isMusicPlaying) {
      musicBtn.classList.add("playing");
      musicBtn.textContent = "🔊";
    } else {
      musicBtn.classList.remove("playing");
      musicBtn.textContent = "🔇";
    }
  }

  if (isMusicPlaying) {
    audio.play().then(updateMusicUI).catch(() => {
      const resumeAudio = () => {
        if (localStorage.getItem("zenon_music") !== "off") {
          const tNow = parseFloat(sessionStorage.getItem("zenon_music_time") || "0");
          if (tNow > 0 && Math.abs(audio.currentTime - tNow) > 1) audio.currentTime = tNow;
          audio.play().then(() => {
            isMusicPlaying = true;
            updateMusicUI();
          }).catch(() => {});
        }
        document.removeEventListener("click", resumeAudio);
      };
      document.addEventListener("click", resumeAudio);
    });
  } else {
    updateMusicUI();
  }

  musicBtn.onclick = (e) => {
    e.stopPropagation();
    if (audio.paused) {
      audio.play().then(() => {
        isMusicPlaying = true;
        localStorage.setItem("zenon_music", "on");
        updateMusicUI();
      }).catch(() => alert("تأكد من وجود ملف aural.mp3 في مستودع الموقع."));
    } else {
      audio.pause();
      isMusicPlaying = false;
      localStorage.setItem("zenon_music", "off");
      updateMusicUI();
    }
  };

  const aiModal = document.createElement("div");
  aiModal.className = "ai-modal";
  aiModal.id = "zenonAiModal";
  const user = getCurrentUser();
  aiModal.innerHTML = `
    <div class="ai-avatar-stage">
      <button id="closeAiModal" style="position:absolute;top:8px;left:8px;padding:3px 9px !important;font-size:12px !important;">✕</button>
      <svg viewBox="0 0 100 100" width="84" height="84" style="display:block;margin:0 auto;">
        <path d="M18 55 C12 22, 88 22, 82 55 L88 92 L68 80 L32 80 L12 92 Z" fill="#7b2cbf"/>
        <circle cx="50" cy="52" r="25" fill="#ffe5d9"/>
        <path d="M25 46 Q38 28 50 44 Q62 28 75 46 Q65 22 50 22 Q35 22 25 46 Z" fill="#9d4edd"/>
        <g class="anime-eyes">
          <ellipse cx="40" cy="50" rx="4.5" ry="5.5" fill="#3c096c"/>
          <circle cx="41.5" cy="48.5" r="1.6" fill="#ffffff"/>
          <ellipse cx="60" cy="50" rx="4.5" ry="5.5" fill="#3c096c"/>
          <circle cx="61.5" cy="48.5" r="1.6" fill="#ffffff"/>
        </g>
        <circle cx="34" cy="57" r="2.8" fill="#ff8fa3" opacity="0.65"/>
        <circle cx="66" cy="57" r="2.8" fill="#ff8fa3" opacity="0.65"/>
        <ellipse id="zenonAnimeMouth" class="anime-mouth" cx="50" cy="63" rx="4.5" ry="2.2" fill="#d90429"/>
      </svg>
      <div style="font-weight:bold;color:#e0aaff;font-size:14px;margin-top:4px;" data-i18n="aiTitle">${t("aiTitle")}</div>
      ${isDeveloper(user) ? `<button id="zenonVoiceBtn" style="margin-top:6px;padding:5px 12px !important;font-size:12px !important;">🎙️ <span data-i18n="voiceChat">${t("voiceChat")}</span></button>` : ""}
    </div>
    <div class="ai-chat-body" id="zenonAiMessages">
      <div class="ai-msg bot" data-i18n="aiWelcome">${t("aiWelcome")}</div>
    </div>
    <div style="display:flex;gap:6px;padding:10px;border-top:1px solid rgba(157,78,221,0.35);">
      <input type="text" id="zenonAiInput" style="margin:0 !important;" data-i18n-placeholder="aiPlaceholder" placeholder="${t("aiPlaceholder")}">
      <button id="zenonAiSendBtn" style="padding:8px 14px !important;">➤</button>
    </div>
  `;
  document.body.appendChild(aiModal);

  document.getElementById("zenonAiBtn").onclick = () => aiModal.classList.toggle("open");
  document.getElementById("closeAiModal").onclick = () => aiModal.classList.remove("open");

  function speakAsZenon(text) {
    const mouth = document.getElementById("zenonAnimeMouth");
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = getLang() === "ar" ? "ar-EG" : "en-US";
    utter.pitch = 1.28;
    utter.rate = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => v.lang.startsWith(utter.lang.slice(0, 2)) && /female|woman|zira|samantha|laila|mariam|hoda/i.test(v.name));
    if (femaleVoice) utter.voice = femaleVoice;
    utter.onstart = () => mouth && mouth.classList.add("speaking");
    utter.onend = () => mouth && mouth.classList.remove("speaking");
    utter.onerror = () => mouth && mouth.classList.remove("speaking");
    window.speechSynthesis.speak(utter);
  }

  async function handleAiQuestion(question, withVoice = false) {
    const box = document.getElementById("zenonAiMessages");
    const uDiv = document.createElement("div");
    uDiv.className = "ai-msg user";
    uDiv.textContent = question;
    box.appendChild(uDiv);
    box.scrollTop = box.scrollHeight;

    const kb = (await fbGet("ai_knowledge")) || [];
    const list = Array.isArray(kb) ? kb : Object.values(kb);
    const qLower = question.toLowerCase();
    let reply = "";

    for (const item of list) {
      if (item && item.q && item.a) {
        const keys = item.q.toLowerCase().split(/\s+/);
        if (keys.some(k => k.length > 2 && qLower.includes(k))) {
          reply = item.a;
          break;
        }
      }
    }

    if (!reply) {
      if (qLower.includes("خدم") || qLower.includes("سعر") || qLower.includes("طلب")) {
        reply = "يمكنك طلب تطبيق هاتف أو موقع إلكتروني أو بوت من قسم الخدمات، وسيتواصل معك المطور زينون مباشرة!";
      } else if (qLower.includes("تطبيق") || qLower.includes("تحميل") || qLower.includes("apk")) {
        reply = "يمكنك تحميل تطبيق Zenon مباشرة من زر تثبيت التطبيق في الصفحة الرئيسية أو القائمة الجانبية.";
      } else {
        reply = "أهلاً بك! أنا مساعدة زينون، يسعدني إرشادك في أقسام الموقع أو مساعدتك في طلب مشروعك الخاص.";
      }
    }

    const bDiv = document.createElement("div");
    bDiv.className = "ai-msg bot";
    bDiv.textContent = reply;
    box.appendChild(bDiv);
    box.scrollTop = box.scrollHeight;

    if (withVoice) speakAsZenon(reply);
  }

  document.getElementById("zenonAiSendBtn").onclick = () => {
    const inp = document.getElementById("zenonAiInput");
    const val = inp.value.trim();
    if (!val) return;
    inp.value = "";
    handleAiQuestion(val, isDeveloper(user));
  };
  document.getElementById("zenonAiInput").onkeydown = (e) => {
    if (e.key === "Enter") document.getElementById("zenonAiSendBtn").click();
  };

  const voiceBtn = document.getElementById("zenonVoiceBtn");
  if (voiceBtn) {
    voiceBtn.onclick = () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        speakAsZenon("أهلاً بك يا مطوري زينون! متصفحك لا يدعم الميكروفون الصوتي حالياً، اكتب لي وسأتحدث معك.");
        return;
      }
      const rec = new SpeechRec();
      rec.lang = getLang() === "ar" ? "ar-EG" : "en-US";
      voiceBtn.textContent = "🎧 جاري الاستماع...";
      rec.onresult = (ev) => {
        const spoken = ev.results[0][0].transcript;
        voiceBtn.innerHTML = `🎙️ <span data-i18n="voiceChat">${t("voiceChat")}</span>`;
        handleAiQuestion(spoken, true);
      };
      rec.onerror = () => {
        voiceBtn.innerHTML = `🎙️ <span data-i18n="voiceChat">${t("voiceChat")}</span>`;
      };
      rec.start();
    };
  }
}

// 9. تنزيل ملف APK المرفوع من لوحة التحكم
async function triggerAppDownloadOrInstall() {
  const apkData = await fbGet("settings/apk_file");
  const apkUrl = await fbGet("settings/apk_url");
  const target = apkData || apkUrl;
  if (target) {
    const a = document.createElement("a");
    a.href = target;
    a.download = "Zenon.apk";
    a.target = "_blank";
    a.click();
  } else {
    alert("لم يتم رفع ملف التطبيق (APK) بعد من لوحة التحكم.");
  }
}

document.addEventListener("DOMContentLoaded", renderLayoutChrome);
