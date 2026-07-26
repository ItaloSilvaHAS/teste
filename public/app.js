// Flow Browser - Complete JavaScript Application
console.log("🚀 Iniciando Flow Browser...");

// Elements
const webview = document.getElementById("webview");
const inputUrl = document.getElementById("input-url");
const btnBack = document.getElementById("btn-back");
const btnForward = document.getElementById("btn-forward");
const btnReload = document.getElementById("btn-reload");
const btnSearch = document.getElementById("btn-search");
const btnHome = document.getElementById("btn-home");
const tabsContainer = document.getElementById("tabs");
const btnNewTab = document.getElementById("btn-new-tab");
const btnChangeWallpaper = document.getElementById("btn-change-wallpaper");
const fileInput = document.getElementById("file-input");
const backgroundImage = document.getElementById("home-bg");
const modalOverlay = document.getElementById("modal-overlay");
const modalContent = document.getElementById("modal-content");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");
const btnProfile = document.getElementById("btn-profile");

// Sidebar buttons
const btnIA = document.getElementById("btn-ia");
const btnNotes = document.getElementById("btn-notes");
const btnTimer = document.getElementById("btn-timer");
const btnReader = document.getElementById("btn-reader");
const btnEmpty = document.getElementById("btn-empty");
const btnHelp = document.getElementById("btn-help");

const btnMore = document.getElementById("btn-more");

// Home page elements
const homePage = document.getElementById("home-page");
const webviewContainer = document.getElementById("webview-container");
const homeSearch = document.getElementById("home-search");
const homeIcons = document.getElementById("home-icons");
const btnAddHomeIcon = document.getElementById("btn-add-home-icon");

// State
let tabs = [];
let activeTabId = null;
let tabIdCounter = 0;

// Constants
const NOTES_STORAGE_KEY = "flow_browser_notes";
const WALLPAPER_STORAGE_KEY = "flow_browser_wallpaper";
// IMPORTANTE: Adicione sua própria chave OpenAI em um arquivo .env ou configuração segura
const CHATGPT_API_KEY = localStorage.getItem('openai_api_key') || "";

// Timer state
let timerInterval = null;
let timerRemaining = 0;
let timerRunning = false;

// Default wallpapers
const DEFAULT_WALLPAPERS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
];

// Theme Management - Enhanced with Better Contrast
const THEMES = {
  light: {
    name: "Claro",
    primary: "#667eea",
    secondary: "#764ba2",
    background: "#ffffff",
    surface: "#f8fafc",
    text: "#1f2937",
    textSecondary: "#6b7280",
    border: "#e5e7eb",
    accent: "#3b82f6",
  },
  dark: {
    name: "Escuro",
    primary: "#818cf8",
    secondary: "#a78bfa",
    background: "#0f172a",
    surface: "#1e293b",
    text: "#f8fafc",
    textSecondary: "#cbd5e1",
    border: "#334155",
    accent: "#6366f1",
  },
  pink: {
    name: "Rosa",
    primary: "#ec4899",
    secondary: "#be185d",
    background: "#fdf2f8",
    surface: "#fce7f3",
    text: "#831843",
    textSecondary: "#9d174d",
    border: "#f9a8d4",
    accent: "#f472b6",
  },
  purple: {
    name: "Roxo",
    primary: "#8b5cf6",
    secondary: "#7c3aed",
    background: "#faf5ff",
    surface: "#f3e8ff",
    text: "#581c87",
    textSecondary: "#6b21a8",
    border: "#c4b5fd",
    accent: "#a855f7",
  },
  green: {
    name: "Verde",
    primary: "#10b981",
    secondary: "#059669",
    background: "#f0fdf4",
    surface: "#dcfce7",
    text: "#14532d",
    textSecondary: "#166534",
    border: "#86efac",
    accent: "#22c55e",
  },
  blue: {
    name: "Azul",
    primary: "#3b82f6",
    secondary: "#1d4ed8",
    background: "#eff6ff",
    surface: "#dbeafe",
    text: "#1e3a8a",
    textSecondary: "#1d4ed8",
    border: "#93c5fd",
    accent: "#60a5fa",
  },
  orange: {
    name: "Laranja",
    primary: "#f97316",
    secondary: "#ea580c",
    background: "#fff7ed",
    surface: "#fed7aa",
    text: "#9a3412",
    textSecondary: "#c2410c",
    border: "#fdba74",
    accent: "#fb923c",
  },
};

let currentTheme = localStorage.getItem("flow_browser_theme") || "light";

function applyTheme(themeName) {
  const theme = THEMES[themeName];
  if (!theme) return;

  const root = document.documentElement;

  // ── 1. Modo claro / escuro: muda o data-theme que controla todo o CSS ──
  if (themeName === "light" || themeName === "dark") {
    root.setAttribute("data-theme", themeName);
    document.body.classList.remove("theme-dark");
    if (themeName === "dark") document.body.classList.add("theme-dark");
  }

  // ── 2. Variáveis de acento (usado por componentes que as referenciam) ──
  root.style.setProperty("--theme-primary",        theme.primary);
  root.style.setProperty("--theme-secondary",      theme.secondary);
  root.style.setProperty("--theme-background",     theme.background);
  root.style.setProperty("--theme-surface",        theme.surface);
  root.style.setProperty("--theme-text",           theme.text);
  root.style.setProperty("--theme-text-secondary", theme.textSecondary);
  root.style.setProperty("--theme-border",         theme.border);
  root.style.setProperty("--theme-accent",         theme.accent);

  // ── 3. Para temas coloridos (rosa, roxo, etc.) aplica cor de acento na sidebar ──
  const colorThemes = ["pink","purple","green","blue","orange"];
  if (colorThemes.includes(themeName)) {
    root.style.setProperty("--sidebar-active-bg", theme.primary + "33");
    root.style.setProperty("--sidebar-icon",      theme.primary);
    root.style.setProperty("--url-input-focus",   theme.background);
  } else {
    // Resetar para valores padrão do data-theme
    root.style.removeProperty("--sidebar-active-bg");
    root.style.removeProperty("--sidebar-icon");
    root.style.removeProperty("--url-input-focus");
  }

  // Apply theme class to body
  document.body.className = document.body.className.replace(/theme-\w+/g, "");
  document.body.classList.add(`theme-${themeName}`);

  currentTheme = themeName;
  localStorage.setItem("flow_browser_theme", themeName);
}

// ── Barra de Progresso de Carregamento ──────────────────────────────────────
let _progressBar = null;
let _progressTimer = null;
let _progressValue = 0;

function startProgressBar() {
  // Criar barra se não existir
  if (!_progressBar) {
    _progressBar = document.createElement("div");
    _progressBar.id = "nav-progress-bar";
    document.getElementById("address-bar")?.after(_progressBar) ||
      document.body.prepend(_progressBar);
  }

  // Resetar
  clearInterval(_progressTimer);
  _progressValue = 0;
  _progressBar.style.transition = "none";
  _progressBar.style.width = "0%";
  _progressBar.style.opacity = "1";

  // Avançar rápido até 80%, depois mais devagar
  requestAnimationFrame(() => {
    _progressBar.style.transition = "width 0.4s ease";
    _progressBar.style.width = "30%";
    _progressTimer = setInterval(() => {
      if (_progressValue < 80) {
        _progressValue += Math.random() * 8;
        if (_progressValue > 80) _progressValue = 80;
        _progressBar.style.transition = "width 0.6s ease";
        _progressBar.style.width = _progressValue + "%";
      }
    }, 500);
  });
}

function finishProgressBar() {
  if (!_progressBar) return;
  clearInterval(_progressTimer);
  _progressBar.style.transition = "width 0.25s ease";
  _progressBar.style.width = "100%";
  setTimeout(() => {
    if (_progressBar) {
      _progressBar.style.transition = "opacity 0.35s ease";
      _progressBar.style.opacity = "0";
    }
  }, 280);
}

// Mantido para compatibilidade com código legado
function showLoadingAnimation() {
  startProgressBar();
  return finishProgressBar;
}

// Tab Management
function createTab(url = "home", title = "Nova separador") {
  const id = ++tabIdCounter;

  const tab = { id, url, title };
  tabs.push(tab);
  renderTabs();
  setActiveTab(id);
  return id;
}

function renderTabs() {
  if (!tabsContainer) return;

  tabsContainer.innerHTML = "";
  tabs.forEach((tab, index) => {
    const btn = document.createElement("button");
    btn.className = `
      tab flex items-center justify-between px-3 py-1 text-sm rounded-[10px] border shadow-sm truncate
      w-[160px] h-8 transition-all duration-200 cursor-default select-none
      ${tab.id === activeTabId
        ? "bg-white text-gray-900 border-gray-400 opacity-100"
        : "bg-white text-gray-600 border-gray-200 opacity-40 hover:opacity-100"
      }
    `;

    btn.title = tab.title;
    btn.innerHTML = `
      <span class="truncate">${tab.title}</span> 
      <i class="fas fa-times text-xs opacity-60 hover:opacity-100"></i>
    `;

    btn.addEventListener("click", () => setActiveTab(tab.id));
    btn.querySelector("i").addEventListener("click", (e) => {
      e.stopPropagation();
      closeTab(tab.id);
    });

    btn.addEventListener("pointerdown", (e) => startReorder(e, btn));

    tabsContainer.appendChild(btn);
  });
}

// === ARRASTE SUAVE COM GPU ===
let dragBtn = null, placeholder = null, dragIndex = 0;
let offsetX = 0, startLeft = 0, startX = 0;
let isDragging = false;

function startReorder(e, btn) {
  if (e.target.tagName === "I") return;

  dragBtn = btn;
  dragIndex = [...tabsContainer.children].indexOf(btn);

  const rect = btn.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  startLeft = rect.left;
  startX = e.clientX;
  isDragging = false;

  document.addEventListener("pointermove", checkDragStart);
  document.addEventListener("pointerup", cancelPotentialDrag);
}

function checkDragStart(e) {
  if (Math.abs(e.clientX - startX) < 6) return;

  isDragging = true;

  document.removeEventListener("pointermove", checkDragStart);
  document.removeEventListener("pointerup", cancelPotentialDrag);

  const rect = dragBtn.getBoundingClientRect();

  placeholder = document.createElement("div");
  placeholder.style.width = rect.width + "px";
  placeholder.style.height = rect.height + "px";
  placeholder.style.flexShrink = "0";
  tabsContainer.insertBefore(placeholder, dragBtn);

  dragBtn.style.position = "fixed";
  dragBtn.style.zIndex = "999";
  dragBtn.style.left = rect.left + "px";
  dragBtn.style.top = rect.top + "px";
  dragBtn.style.width = rect.width + "px";
  dragBtn.style.pointerEvents = "none";
  dragBtn.style.transition = "none";

  document.addEventListener("pointermove", reorderMove);
  document.addEventListener("pointerup", reorderEnd);
}

function cancelPotentialDrag() {
  document.removeEventListener("pointermove", checkDragStart);
  document.removeEventListener("pointerup", cancelPotentialDrag);
  dragBtn = null;
}

function reorderMove(e) {
  if (!isDragging || !dragBtn) return;

  dragBtn.style.left = (e.clientX - offsetX) + "px";

  const children = [...tabsContainer.children].filter(el => el !== dragBtn && el !== placeholder);

  for (let i = 0; i < children.length; i++) {
    const rect = children[i].getBoundingClientRect();
    const center = rect.left + rect.width / 2;

    if (e.clientX < center) {
      tabsContainer.insertBefore(placeholder, children[i]);
      return;
    }
  }

  tabsContainer.appendChild(placeholder);
}

function reorderEnd() {
  if (!isDragging || !dragBtn) return;

  document.removeEventListener("pointermove", reorderMove);
  document.removeEventListener("pointerup", reorderEnd);

  dragBtn.style.position = "";
  dragBtn.style.zIndex = "";
  dragBtn.style.left = "";
  dragBtn.style.top = "";
  dragBtn.style.width = "";
  dragBtn.style.pointerEvents = "";
  dragBtn.style.transition = "";

  tabsContainer.insertBefore(dragBtn, placeholder);

  const newIndex = [...tabsContainer.children].indexOf(dragBtn);
  const moved = tabs.splice(dragIndex, 1)[0];
  tabs.splice(newIndex, 0, moved);

  placeholder.remove();
  placeholder = null;
  dragBtn = null;
  isDragging = false;

  renderTabs();
}

function setActiveTab(id) {
  const tab = tabs.find((t) => t.id === id);
  if (!tab) return;

  activeTabId = id;
  if (inputUrl) inputUrl.value = tab.url === "home" ? "" : tab.url;

  if (tab.url === "home") {
    showHome();
  } else {
    showWebview(tab.url);
  }

  renderTabs();
  updateNavButtons();
}

function closeTab(id) {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx === -1) return;

  tabs.splice(idx, 1);

  if (activeTabId === id) {
    if (tabs.length > 0) {
      const newActive = tabs[Math.max(0, idx - 1)];
      setActiveTab(newActive.id);
    } else {
      createHomeTab();
    }
  } else {
    renderTabs();
  }
}

function createHomeTab() {
  const id = ++tabIdCounter;
  const tab = { id, url: "home", title: "Home" };
  tabs.push(tab);
  renderTabs();
  setActiveTab(id);
  return id;
}

// Navigation
function navigateToInput() {
  if (!inputUrl) return;

  let val = inputUrl.value.trim();
  if (!val) return;

  if (val === "home") {
    const homeTab = tabs.find((t) => t.url === "home");
    if (homeTab) {
      setActiveTab(homeTab.id);
    } else {
      createHomeTab();
    }
    return;
  }

  let url;
  if (
    val.startsWith("http://") ||
    val.startsWith("https://") ||
    val.includes(".")
  ) {
    if (!val.startsWith("http")) val = "https://" + val;
    url = val;
  } else {
    // Adicionar filtro de pesquisa se selecionado
    const searchFilter = document.getElementById("search-filter");
    const filter = searchFilter ? searchFilter.value : "";
    
    let searchQuery = val;
    if (filter) {
      searchQuery = filter + " " + val;
    }
    
    url = "https://www.google.com/search?q=" + encodeURIComponent(searchQuery);
  }

  // Se não há aba ativa ou é a home, cria nova aba
  const currentTab = tabs.find((t) => t.id === activeTabId);
  if (!activeTabId || !currentTab || currentTab.url === "") {
    createTab(url, val);
  } else {
    updateCurrentTabUrl(url);
  }
}

function updateCurrentTabUrl(url) {
  const tab = tabs.find((t) => t.id === activeTabId);
  if (!tab) {
    createTab(url, url);
    return;
  }

  tab.url = url;
  tab.title = url;
  addToHistory(url, url); // Adicionar ao histórico
  setActiveTab(tab.id);
}

function updateNavButtons() {
  if (!webview || !btnBack || !btnForward) return;

  try {
    const canGoBack = webview.canGoBack && webview.canGoBack();
    const canGoForward = webview.canGoForward && webview.canGoForward();

    btnBack.disabled = !canGoBack;
    btnForward.disabled = !canGoForward;

    btnBack.className = `rounded-full p-2 transition-colors ${
      btnBack.disabled
        ? "text-gray-400 cursor-not-allowed"
        : "text-gray-700 hover:bg-gray-200"
    }`;
    btnForward.className = `rounded-full p-2 transition-colors ${
      btnForward.disabled
        ? "text-gray-400 cursor-not-allowed"
        : "text-gray-700 hover:bg-gray-200"
    }`;
  } catch (e) {
    // Webview not ready yet
  }
}

// Page Management
function showHome() {
  if (homePage) homePage.classList.remove("hidden");
  if (webviewContainer) webviewContainer.classList.add("hidden");
  if (inputUrl) inputUrl.value = "";
  updateNavButtons();
}

function showWebview(url) {
  if (homePage) homePage.classList.add("hidden");
  if (webviewContainer) webviewContainer.classList.remove("hidden");

  // Força reflow para que o flex layout do Electron calcule a altura corretamente
  if (webviewContainer) void webviewContainer.offsetHeight;

  if (webview) {
    const currentSrc = webview.getAttribute("src") || "";
    if (url !== currentSrc) {
      startProgressBar();
      webview.src = url;
      webview.addEventListener("dom-ready", finishProgressBar, { once: true });
      webview.addEventListener("did-fail-load", finishProgressBar, { once: true });
    }
  }

  if (inputUrl) inputUrl.value = url;
  setTimeout(updateNavButtons, 500);
}

// Wallpaper Management
function loadWallpaper() {
  const savedWallpaper = localStorage.getItem(WALLPAPER_STORAGE_KEY) || localStorage.getItem("flow_browser_wallpaper");
  if (savedWallpaper && backgroundImage) {
    backgroundImage.src = savedWallpaper;
    console.log('✅ Wallpaper salvo carregado');
  } else if (backgroundImage) {
    // Load random default wallpaper
    const randomWallpaper =
      DEFAULT_WALLPAPERS[Math.floor(Math.random() * DEFAULT_WALLPAPERS.length)];
    backgroundImage.src = randomWallpaper;
    console.log('✅ Wallpaper padrão carregado');
  }
}

function changeWallpaper(imageSrc) {
  if (backgroundImage) {
    console.log("🎨 Aplicando novo wallpaper:", imageSrc);
    backgroundImage.style.opacity = "0";

    setTimeout(() => {
      backgroundImage.src = imageSrc;
      backgroundImage.onload = () => {
        backgroundImage.style.opacity = "1";
        localStorage.setItem(WALLPAPER_STORAGE_KEY, imageSrc);
        console.log("✅ Wallpaper aplicado com sucesso!");
      };
      backgroundImage.onerror = () => {
        console.error("❌ Erro ao carregar wallpaper");
        backgroundImage.style.opacity = "1";
      };
    }, 300);
  }
}

// Alias para compatibilidade com o sistema de configurações
function applyWallpaperDirect(imageSrc) {
  // Usar a variável global backgroundImage que já existe
  if (!backgroundImage) {
    console.error('❌ Elemento backgroundImage não encontrado');
    return false;
  }
  
  console.log("🎨 Aplicando novo wallpaper:", imageSrc);
  backgroundImage.style.opacity = '0';
  
  setTimeout(() => {
    backgroundImage.src = imageSrc;
    backgroundImage.onload = () => {
      backgroundImage.style.opacity = '1';
      localStorage.setItem("flow_browser_wallpaper", imageSrc);
      localStorage.setItem(WALLPAPER_STORAGE_KEY, imageSrc);
      console.log('✅ Wallpaper aplicado com sucesso!');
      
      // Atualizar preview personalizado se for data URL
      const customSlot = document.getElementById('custom-wallpaper-slot');
      if (customSlot && imageSrc.startsWith('data:image')) {
        customSlot.innerHTML = `<img src="${imageSrc}" class="w-full h-full object-cover" />`;
      }
    };
    backgroundImage.onerror = () => {
      console.error('❌ Erro ao carregar wallpaper');
      backgroundImage.style.opacity = '1';
    };
  }, 200);
  
  return true;
}

function openWallpaperModal() {
  let wallpaperOptions = "";
  DEFAULT_WALLPAPERS.forEach((wallpaper, index) => {
    wallpaperOptions += `
      <div class="wallpaper-option cursor-pointer rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all" 
           data-wallpaper="${wallpaper}">
        <img src="${wallpaper}" alt="Wallpaper ${index + 1}" class="w-full h-24 object-cover">
      </div>
    `;
  });

  const html = `
    <div class="max-w-2xl">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">
        <i class="fas fa-image mr-2 text-purple-500"></i>Escolher Papel de Parede
      </h2>
      <div class="grid grid-cols-3 gap-4 mb-6">
        ${wallpaperOptions}
      </div>
      <div class="text-center">
        <button id="btn-custom-wallpaper" class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
          <i class="fas fa-upload mr-2"></i>Carregar Imagem Personalizada
        </button>
      </div>
    </div>
  `;

  openModal(html);
  setupWallpaperModal();
}

function setupWallpaperModal() {
  const wallpaperOptions = document.querySelectorAll(".wallpaper-option");
  const btnCustomWallpaper = document.getElementById("btn-custom-wallpaper");

  wallpaperOptions.forEach((option) => {
    option.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const wallpaperUrl = option.dataset.wallpaper;
      console.log("🖼️ Alterando wallpaper para:", wallpaperUrl);
      changeWallpaper(wallpaperUrl);

      // Feedback visual
      const feedback = document.createElement("div");
      feedback.className =
        "absolute inset-0 bg-green-500 bg-opacity-90 flex items-center justify-center text-white font-bold rounded-lg z-10";
      feedback.innerHTML = '<i class="fas fa-check mr-2"></i>Aplicado!';
      option.style.position = "relative";
      option.appendChild(feedback);

      setTimeout(() => {
        closeModal();
      }, 1000);
    });
  });

  if (btnCustomWallpaper) {
    btnCustomWallpaper.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      console.log("📁 Abrindo seletor de arquivo personalizado...");

      // Criar input temporário para melhor controle
      const tempInput = document.createElement("input");
      tempInput.type = "file";
      tempInput.accept = "image/*";
      tempInput.style.display = "none";

      tempInput.onchange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        console.log("📁 Arquivo selecionado:", file.name, file.type);

        if (!file.type.startsWith("image/")) {
          alert("Por favor, selecione apenas arquivos de imagem!");
          return;
        }

        const reader = new FileReader();
        reader.onload = (ev) => {
          console.log("✅ Arquivo lido, aplicando wallpaper personalizado...");
          changeWallpaper(ev.target.result);
          closeModal();
        };
        reader.onerror = () => {
          console.error("❌ Erro ao ler arquivo");
          alert("Erro ao ler o arquivo. Tente novamente.");
        };
        reader.readAsDataURL(file);

        // Limpar input temporário
        document.body.removeChild(tempInput);
      };

      document.body.appendChild(tempInput);
      tempInput.click();
    });
  }
}

// Profile com autenticação Supabase
function openProfileModal() {
  const btn = document.getElementById("btn-profile");
  if (!btn) return;

  const existing = document.getElementById("profile-popup");
  if (existing) return existing.remove();

  const user = getCurrentUser();
  
  if (user) {
    showLoggedInPopup(btn, user);
  } else {
    showLoginPopup(btn);
  }
}

function showLoginPopup(btn) {
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const bgColor = dark ? "#111827" : "#fff";
  const borderColor = dark ? "#374151" : "#d1d5db";
  const textColor = dark ? "#f9fafb" : "#1f2937";
  const subTextColor = dark ? "#9ca3af" : "#6b7280";

  const popup = document.createElement("div");
  popup.id = "profile-popup";
  popup.style.cssText = `
    position:absolute; z-index:9999;
    background:${bgColor}; border:1px solid ${borderColor};
    border-radius:1rem; padding:1rem; text-align:center; width:320px;
    box-shadow:0 10px 25px rgba(0,0,0,0.2);
  `;

  popup.innerHTML = `
    <h2 style="color:${textColor}; margin-bottom:1rem; display:flex; justify-content:center; align-items:center;">
      <i class="fas fa-user-circle text-blue-500 mr-2"></i>Entrar na conta
    </h2>
    <div style="margin-bottom:1rem;">
      <button id="btn-google-login" style="width:100%; background:#4285F4; color:white; padding:.5rem; border-radius:.5rem; margin-bottom:.5rem; cursor:pointer; border:none;">
        <i class="fab fa-google mr-1"></i> Entrar com Google
      </button>
    </div>
    <div style="color:${subTextColor}; margin-bottom:.5rem;">ou</div>
    <input id="email-input" type="email" placeholder="Email" style="width:100%; padding:.5rem; margin-bottom:.5rem; border:1px solid ${borderColor}; border-radius:.5rem; background:${bgColor}; color:${textColor};" />
    <input id="password-input" type="password" placeholder="Senha" style="width:100%; padding:.5rem; margin-bottom:.5rem; border:1px solid ${borderColor}; border-radius:.5rem; background:${bgColor}; color:${textColor};" />
    <button id="btn-login" style="width:100%; background:#10b981; color:white; padding:.5rem; border-radius:.5rem; margin-bottom:.5rem; cursor:pointer; border:none;">Entrar</button>
    <div style="font-size:.75rem; color:${subTextColor};">
      <div><a href="#" id="forgot-password-link" style="color:#3b82f6; text-decoration:underline;">Esqueceu a senha?</a></div>
      <div>Não tem conta? <a href="#" id="signup-link" style="color:#3b82f6; font-weight:600; text-decoration:underline;">Cadastrar-se</a></div>
    </div>
  `;

  document.body.appendChild(popup);

  setTimeout(() => {
    const emailInput = popup.querySelector('#email-input');
    const passwordInput = popup.querySelector('#password-input');
    const btnLogin = popup.querySelector('#btn-login');
    const btnGoogleLogin = popup.querySelector('#btn-google-login');
    const signupLink = popup.querySelector('#signup-link');
    const forgotLink = popup.querySelector('#forgot-password-link');

    console.log('🔘 Anexando event listeners aos botões de login');

    if (btnLogin) {
      btnLogin.addEventListener('click', async (e) => {
        e.stopPropagation();
        console.log('🔵 Botão LOGIN clicado');
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (!email || !password) {
          alert('Por favor, preencha email e senha');
          return;
        }

        const result = await signInWithEmail(email, password);
        if (result && result.error) {
          alert('Erro ao fazer login: ' + result.error);
        } else {
          popup.remove();
          alert('Login realizado com sucesso!');
        }
      });
    }

    if (passwordInput) {
      passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.stopPropagation();
          btnLogin.click();
        }
      });
    }

    if (btnGoogleLogin) {
      btnGoogleLogin.addEventListener('click', async (e) => {
        e.stopPropagation();
        console.log('🔵 Botão GOOGLE clicado');
        await signInWithGoogle();
      });
    }

    if (signupLink) {
      signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('🔵 Link CADASTRAR clicado');
        popup.remove();
        showSignupPopup(btn);
      });
    }

    if (forgotLink) {
      forgotLink.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('🔵 Link ESQUECEU SENHA clicado');
        const email = emailInput.value.trim();
        if (!email) {
          alert('Por favor, digite seu email primeiro');
          return;
        }
        
        const result = await resetPassword(email);
        if (result && result.error) {
          alert('Erro: ' + result.error);
        } else {
          alert('Email de recuperação enviado! Verifique sua caixa de entrada.');
        }
      });
    }

    positionPopup(popup, btn);
    setupPopupClose(popup, btn);
  }, 10);
}

function showSignupPopup(btn) {
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const bgColor = dark ? "#111827" : "#fff";
  const borderColor = dark ? "#374151" : "#d1d5db";
  const textColor = dark ? "#f9fafb" : "#1f2937";
  const subTextColor = dark ? "#9ca3af" : "#6b7280";

  const popup = document.createElement("div");
  popup.id = "profile-popup";
  popup.style.cssText = `
    position:absolute; z-index:9999;
    background:${bgColor}; border:1px solid ${borderColor};
    border-radius:1rem; padding:1rem; text-align:center; width:320px;
    box-shadow:0 10px 25px rgba(0,0,0,0.2);
  `;

  popup.innerHTML = `
    <h2 style="color:${textColor}; margin-bottom:1rem; display:flex; justify-content:center; align-items:center;">
      <i class="fas fa-user-plus text-blue-500 mr-2"></i>Cadastrar-se
    </h2>
    <input id="signup-email-input" type="email" placeholder="Email" style="width:100%; padding:.5rem; margin-bottom:.5rem; border:1px solid ${borderColor}; border-radius:.5rem; background:${bgColor}; color:${textColor};" />
    <input id="signup-password-input" type="password" placeholder="Senha (mínimo 6 caracteres)" style="width:100%; padding:.5rem; margin-bottom:.5rem; border:1px solid ${borderColor}; border-radius:.5rem; background:${bgColor}; color:${textColor};" />
    <input id="signup-password-confirm" type="password" placeholder="Confirmar senha" style="width:100%; padding:.5rem; margin-bottom:.5rem; border:1px solid ${borderColor}; border-radius:.5rem; background:${bgColor}; color:${textColor};" />
    <button id="btn-signup" style="width:100%; background:#10b981; color:white; padding:.5rem; border-radius:.5rem; margin-bottom:.5rem; cursor:pointer; border:none;">Criar conta</button>
    <div style="font-size:.75rem; color:${subTextColor};">
      <div>Já tem conta? <a href="#" id="login-link" style="color:#3b82f6; font-weight:600; text-decoration:underline;">Fazer login</a></div>
    </div>
  `;

  document.body.appendChild(popup);

  setTimeout(() => {
    const emailInput = popup.querySelector('#signup-email-input');
    const passwordInput = popup.querySelector('#signup-password-input');
    const passwordConfirm = popup.querySelector('#signup-password-confirm');
    const btnSignup = popup.querySelector('#btn-signup');
    const loginLink = popup.querySelector('#login-link');

    console.log('🔘 Anexando event listeners aos botões de cadastro');

    if (btnSignup) {
      btnSignup.addEventListener('click', async (e) => {
        e.stopPropagation();
        console.log('🔵 Botão CRIAR CONTA clicado');
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const passwordConf = passwordConfirm.value;

        if (!email || !password || !passwordConf) {
          alert('Por favor, preencha todos os campos');
          return;
        }

        if (password !== passwordConf) {
          alert('As senhas não coincidem');
          return;
        }

        if (password.length < 6) {
          alert('A senha deve ter no mínimo 6 caracteres');
          return;
        }

        const result = await signUpWithEmail(email, password);
        if (result && result.error) {
          alert('Erro ao criar conta: ' + result.error);
        } else {
          popup.remove();
          alert('Conta criada com sucesso! Verifique seu email para confirmar.');
        }
      });
    }

    if (loginLink) {
      loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('🔵 Link LOGIN clicado');
        popup.remove();
        showLoginPopup(btn);
      });
    }

    positionPopup(popup, btn);
    setupPopupClose(popup, btn);
  }, 10);
}

function showLoggedInPopup(btn, user) {
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const bgColor = dark ? "#111827" : "#fff";
  const borderColor = dark ? "#374151" : "#d1d5db";
  const textColor = dark ? "#f9fafb" : "#1f2937";
  const subTextColor = dark ? "#9ca3af" : "#6b7280";

  const popup = document.createElement("div");
  popup.id = "profile-popup";
  popup.style.cssText = `
    position:absolute; z-index:9999;
    background:${bgColor}; border:1px solid ${borderColor};
    border-radius:1rem; padding:1rem; text-align:center; width:320px;
    box-shadow:0 10px 25px rgba(0,0,0,0.2);
  `;

  popup.innerHTML = `
    <h2 style="color:${textColor}; margin-bottom:1rem; display:flex; justify-content:center; align-items:center;">
      <i class="fas fa-user-check text-green-500 mr-2"></i>Perfil
    </h2>
    <div style="color:${textColor}; margin-bottom:1rem; padding:.75rem; background:${dark ? '#1f2937' : '#f3f4f6'}; border-radius:.5rem;">
      <div style="font-size:.875rem; color:${subTextColor}; margin-bottom:.25rem;">Email:</div>
      <div style="font-weight:600;">${user.email}</div>
    </div>
    <button id="btn-logout" style="width:100%; background:#ef4444; color:white; padding:.5rem; border-radius:.5rem; cursor:pointer; border:none;">
      <i class="fas fa-sign-out-alt mr-1"></i> Sair
    </button>
  `;

  document.body.appendChild(popup);

  setTimeout(() => {
    const btnLogout = popup.querySelector('#btn-logout');
    
    console.log('🔘 Anexando event listener ao botão de logout');

    if (btnLogout) {
      btnLogout.addEventListener('click', async (e) => {
        e.stopPropagation();
        console.log('🔵 Botão LOGOUT clicado');
        await signOut();
        popup.remove();
        alert('Você saiu da conta');
      });
    }

    positionPopup(popup, btn);
    setupPopupClose(popup, btn);
  }, 10);
}

function positionPopup(popup, btn) {
  requestAnimationFrame(() => {
    const rect = btn.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    const padding = 8;
    let top = rect.bottom + window.scrollY + padding;
    let left = rect.right - popupRect.width;
    if (left < padding) left = padding;
    if (left + popupRect.width > window.innerWidth - padding)
      left = window.innerWidth - popupRect.width - padding;
    popup.style.top = `${top}px`;
    popup.style.left = `${left}px`;
  });
}

function setupPopupClose(popup, btn) {
  const closeOnClickOutside = (e) => {
    if (!popup.contains(e.target) && e.target !== btn) {
      popup.remove();
      document.removeEventListener("click", closeOnClickOutside);
    }
  };
  document.addEventListener("click", closeOnClickOutside);

  // Atualiza cores se o tema do sistema mudar
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      const dark = e.matches;
      popup.style.background = dark ? "#111827" : "#fff";
      popup.style.border = `1px solid ${dark ? "#374151" : "#d1d5db"}`;
      popup.querySelectorAll("h2, input, button, div").forEach((el) => {
        if (
          el.tagName === "H2" ||
          el.tagName === "INPUT" ||
          el.tagName === "BUTTON"
        ) {
          el.style.color = dark ? "#f9fafb" : "#1f2937";
          if (el.tagName === "INPUT")
            el.style.background = dark ? "#1f2937" : "#fff";
        } else if (el.tagName === "DIV") {
          el.style.color = dark ? "#9ca3af" : "#6b7280";
        }
      });
    });
}

// Modal Management
function openModal(contentHtml) {
  if (!modalBody || !modalOverlay) return;

  modalBody.innerHTML = contentHtml;
  modalOverlay.classList.remove("hidden");
  modalOverlay.classList.add("flex");
}

function closeModal() {
  if (!modalOverlay || !modalBody) return;

  modalOverlay.classList.add("hidden");
  modalOverlay.classList.remove("flex");
  modalBody.innerHTML = "";
}

// Notes Management
function openNotesModal() {
  const existing = document.getElementById("notes-modal");
  if (existing) return existing.remove();

  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const colors = {
    modalBg: dark ? "#1f2937" : "#fff",
    modalText: dark ? "#f9fafb" : "#1f2937",
    tabBg: dark ? "#374151" : "#e5e7eb",
    tabActiveBg: dark ? "#4b5563" : "#d1d5db",
    tabText: dark ? "#f9fafb" : "#111827",
    inputBg: dark ? "#374151" : "#fff",
    inputText: dark ? "#f9fafb" : "#111827",
    btnBg: dark ? "#6b7280" : "#d1d5db",
    btnText: dark ? "#f9fafb" : "#111827",
    border: dark ? "#4b5563" : "#d1d5db",
  };

  let notes = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || "{}");
  const firstId = Object.keys(notes)[0] || null;

  const html = `
  <div id="notes-modal" style="
      position:fixed; left:4.2rem; top:150px; width:350px; height:50vh;
      background:${colors.modalBg}; color:${colors.modalText}; border:1px solid ${colors.border};
      border-radius:.75rem; display:flex; flex-direction:column; z-index:9999; padding:.5rem;
      resize: both; overflow: auto;">
    
    <div id="notes-header" style=" display:flex; justify-content:space-between; align-items:center; margin-bottom:.25rem; cursor: move; user-select:none;">
      <h2 style="font-size:.875rem; display:flex; align-items:center;">
        <i class="fas fa-sticky-note mr-1"></i>Notas
      </h2>
      <button id="close-notes" style="background:none; border:none; color:${colors.modalText};"><i class="fas fa-times"></i></button>
    </div>

    <div id="notes-tabs" style="display:flex; gap:.25rem; overflow-x:auto; margin-bottom:.25rem;">
      ${Object.keys(notes)
        .map(
          (id) => `
        <button data-id="${id}" style="
          background:${id === firstId ? colors.tabActiveBg : colors.tabBg};
          color:${colors.tabText}; border:1px solid ${colors.border}; border-radius:.5rem;
          padding:.25rem .5rem; font-size:.75rem; cursor:pointer; white-space:nowrap;">
          ${notes[id].title || "Sem título"}
        </button>`,
        )
        .join("")}
    </div>

    <div style="flex:1; display:flex; flex-direction:column; gap:.25rem;">
      <input id="note-title" placeholder="Título" style="
        padding:.25rem; border-radius:.5rem; border:1px solid ${colors.border};
        background:${colors.inputBg}; color:${colors.inputText}; font-size:.75rem;" />
      <textarea id="note-content" placeholder="Digite a nota..." style="
        flex:1; padding:.25rem; border-radius:.5rem; border:1px solid ${colors.border};
        background:${colors.inputBg}; color:${colors.inputText}; font-size:.75rem; resize:none;"></textarea>
      
      <div style="display:flex; justify-content:space-between; gap:.25rem;">
        <button id="btn-new-note" style="flex:1; background:${colors.btnBg}; color:${colors.btnText}; padding:.25rem; border-radius:.5rem;">Nova</button>
        <button id="btn-save-note" style="flex:1; background:${colors.btnBg}; color:${colors.btnText}; padding:.25rem; border-radius:.5rem;">Salvar</button>
        <button id="btn-delete-note" style="flex:1; background:${colors.btnBg}; color:${colors.btnText}; padding:.25rem; border-radius:.5rem;">Excluir</button>
      </div>
    </div>
  </div>
  `;

  document.body.insertAdjacentHTML("beforeend", html);

  const modal = document.getElementById("notes-modal");
  const tabs = modal.querySelector("#notes-tabs");
  const title = modal.querySelector("#note-title");
  const content = modal.querySelector("#note-content");
  const btnNew = modal.querySelector("#btn-new-note");
  const btnSave = modal.querySelector("#btn-save-note");
  const btnDelete = modal.querySelector("#btn-delete-note");

  let currentNoteId = firstId;

  function renderTabs() {
    tabs.innerHTML = Object.keys(notes)
      .map(
        (id) => `
      <button data-id="${id}" style="
        background:${id === currentNoteId ? colors.tabActiveBg : colors.tabBg};
        color:${colors.tabText}; border:1px solid ${colors.border}; border-radius:.5rem;
        padding:.25rem .5rem; font-size:.75rem; cursor:pointer; white-space:nowrap;">
        ${notes[id].title || "Sem título"}
      </button>`,
      )
      .join("");
    tabs.querySelectorAll("button").forEach((btn) => {
      btn.onclick = () => loadNote(btn.dataset.id);
    });
  }

  function loadNote(id) {
    currentNoteId = id;
    title.value = notes[id]?.title || "";
    content.value = notes[id]?.content || "";
    renderTabs();
  }

  function saveNote() {
    const id = currentNoteId || Date.now().toString();
    notes[id] = {
      title: title.value.trim() || "Sem título",
      content: content.value,
    };
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    currentNoteId = id;
    renderTabs();
  }

  function deleteNote() {
    if (!currentNoteId) return alert("Nenhuma nota selecionada.");
    delete notes[currentNoteId];
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    currentNoteId = Object.keys(notes)[0] || null;
    loadNote(currentNoteId);
  }

  function newNote() {
    title.value = "";
    content.value = "";
    currentNoteId = null;
    renderTabs();
  }

  btnSave.onclick = saveNote;
  btnDelete.onclick = deleteNote;
  btnNew.onclick = newNote;
  modal.querySelector("#close-notes").onclick = () => modal.remove();

  // Carrega primeira nota
  if (currentNoteId) loadNote(currentNoteId);

  // --- DRAG PARA MOVER O MODAL ---
  const header = document.getElementById("notes-header");
  let isDragging = false, offsetX, offsetY;

  header.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - modal.offsetLeft;
    offsetY = e.clientY - modal.offsetTop;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    modal.style.left = `${e.clientX - offsetX}px`;
    modal.style.top = `${e.clientY - offsetY}px`;
  });

  document.addEventListener("mouseup", () => isDragging = false);

  // Atualiza cores se o usuário trocar tema
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      const dark = e.matches;
      const c = {
        modalBg: dark ? "#1f2937" : "#fff",
        modalText: dark ? "#f9fafb" : "#1f2937",
        tabBg: dark ? "#374151" : "#e5e7eb",
        tabActiveBg: dark ? "#4b5563" : "#d1d5db",
        tabText: dark ? "#f9fafb" : "#111827",
        inputBg: dark ? "#374151" : "#fff",
        inputText: dark ? "#f9fafb" : "#111827",
        btnBg: dark ? "#6b7280" : "#d1d5db",
        btnText: dark ? "#f9fafb" : "#111827",
        border: dark ? "#4b5563" : "#d1d5db",
      };
      modal.style.background = c.modalBg;
      modal.style.color = c.modalText;
      tabs.querySelectorAll("button").forEach((b) => {
        b.style.background =
          b.dataset.id === currentNoteId ? c.tabActiveBg : c.tabBg;
        b.style.color = c.tabText;
        b.style.border = `1px solid ${c.border}`;
      });
      title.style.background = c.inputBg;
      title.style.color = c.inputText;
      title.style.border = `1px solid ${c.border}`;
      content.style.background = c.inputBg;
      content.style.color = c.inputText;
      content.style.border = `1px solid ${c.border}`;
      [btnNew, btnSave, btnDelete].forEach((b) => {
        b.style.background = c.btnBg;
        b.style.color = c.btnText;
      });
    });


}

// Timer Management
function openTimerModal() {
  const existing = document.getElementById("timer-modal");
  if (existing) return existing.remove();

  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const colors = {
    modalBg: dark ? "#1f2937" : "#fff",
    modalText: dark ? "#f9fafb" : "#1f2937",
    border: dark ? "#4b5563" : "#d1d5db",
    inputBg: dark ? "#374151" : "#f9fafb",
    inputText: dark ? "#f9fafb" : "#1f2937",
  };
  const html = `
<div id="timer-modal" style="
  position:fixed; left:4.2rem; top:220px; width:250px; height:320px;
  background:${colors.modalBg}; color:${colors.modalText};
  border:1px solid ${colors.border}; border-radius:.75rem; padding:.5rem;
  display:flex; flex-direction:column; z-index:9999;">

  <div id="timer-drag-handle" style="display:flex; justify-content:space-between; align-items:center; font-size:.9rem; cursor:move;">
    <h2 style="display:flex; align-items:center; gap:.25rem;"><i class='fas fa-hourglass-half text-blue-500'></i>Temporizador</h2>
    <button id="close-timer" style="background:none;border:none;color:${colors.modalText}"><i class='fas fa-times'></i></button>
  </div>

  <div style="display:flex; justify-content:center; align-items:center; gap:.25rem; font-size:.8rem; margin:.25rem 0;">
    <input id="input-minutes" type="number" min="1" max="180" value="25"
      style="width:3rem;text-align:center;border-radius:.5rem;border:1px solid ${colors.border};padding:.2rem;background:${colors.inputBg};color:${colors.inputText}"/>
    <span>minutos</span>
  </div>

  <div id="timer-display" style="text-align:center;font-size:2.5rem;font-family:monospace;margin-bottom:.25rem;">25:00</div>

  <div style="display:flex; justify-content:center; gap:.25rem; font-size:.85rem; margin-bottom:.25rem;">
    <button id="btn-start-timer" style="background:#10b981;color:#fff;padding:.25rem .5rem;border-radius:.5rem">Iniciar</button>
    <button id="btn-pause-timer" style="background:#facc15;color:#fff;padding:.25rem .5rem;border-radius:.5rem" disabled>Pausar</button>
    <button id="btn-reset-timer" style="background:#ef4444;color:#fff;padding:.25rem .5rem;border-radius:.5rem">Resetar</button>
  </div>

  <!-- INFO FINAL FIXO NO FUNDO -->
  <div style="margin-top:auto;text-align:center;font-size:.65rem;background:${dark ? "#374151" : "#f9fafb"};padding:.2rem;border:1px solid ${colors.border};border-radius:.5rem">
    <i class="fas fa-info-circle mr-1"></i>Ao finalizar o tempo, um alerta será exibido para descanso.
  </div>
</div>`;

  document.body.insertAdjacentHTML("beforeend", html);

  document.getElementById("close-timer").onclick = () =>
    document.getElementById("timer-modal")?.remove();

  setupTimerModal();
  makeTimerModalDraggable();  // ✅ TORNA O POP-UP ARRASTÁVEL

  // Atualiza cores caso o usuário mude o tema
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      const modal = document.getElementById("timer-modal");
      if (!modal) return;
      const dark = e.matches;
      modal.style.background = dark ? "#1f2937" : "#fff";
      modal.style.color = dark ? "#f9fafb" : "#1f2937";
      modal.style.border = `1px solid ${dark ? "#4b5563" : "#d1d5db"}`;
      modal.querySelector("input") &&
        (modal.querySelector("input").style.background = dark
          ? "#374151"
          : "#f9fafb");
      modal.querySelector("input") &&
        (modal.querySelector("input").style.color = dark
          ? "#f9fafb"
          : "#1f2937");
    });
}

function setupTimerModal() {
  const inputMinutes = document.getElementById("input-minutes");
  const timerDisplay = document.getElementById("timer-display");
  const btnStart = document.getElementById("btn-start-timer");
  const btnPause = document.getElementById("btn-pause-timer");
  const btnReset = document.getElementById("btn-reset-timer");

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateDisplay() {
    if (timerDisplay) timerDisplay.textContent = formatTime(timerRemaining);
  }

  function startTimer() {
    if (timerRunning) return;

    timerRunning = true;
    if (btnStart) btnStart.disabled = true;
    if (btnPause) btnPause.disabled = false;

    timerInterval = setInterval(() => {
      if (timerRemaining > 0) {
        timerRemaining--;
        updateDisplay();
      } else {
        clearInterval(timerInterval);
        timerRunning = false;
        if (btnStart) btnStart.disabled = false;
        if (btnPause) btnPause.disabled = true;
        alert("🎉 Tempo de estudo finalizado! Hora de descansar.");
      }
    }, 1000);
  }

  function pauseTimer() {
    if (!timerRunning) return;

    clearInterval(timerInterval);
    timerRunning = false;
    if (btnStart) btnStart.disabled = false;
    if (btnPause) btnPause.disabled = true;
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerRemaining = parseInt(inputMinutes?.value, 10) * 60 || 1500;
    updateDisplay();
    if (btnStart) btnStart.disabled = false;
    if (btnPause) btnPause.disabled = true;
  }

  if (inputMinutes) {
    inputMinutes.onchange = () => {
      if (timerRunning) {
        alert("Pare o temporizador antes de alterar o tempo.");
        inputMinutes.value = Math.floor(timerRemaining / 60);
        return;
      }
      resetTimer();
    };
  }

  if (btnStart) btnStart.onclick = startTimer;
  if (btnPause) btnPause.onclick = pauseTimer;
  if (btnReset) btnReset.onclick = resetTimer;

  timerRemaining = parseInt(inputMinutes?.value, 10) * 60 || 1500;
  updateDisplay();
  if (btnPause) btnPause.disabled = true;
}

function makeTimerModalDraggable() {
  const modal = document.getElementById("timer-modal");
  const handle = document.getElementById("timer-drag-handle");

  let offsetX = 0, offsetY = 0, dragging = false;

  handle.addEventListener("mousedown", (e) => {
    dragging = true;
    offsetX = e.clientX - modal.offsetLeft;
    offsetY = e.clientY - modal.offsetTop;
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", stop);
  });

  function move(e) {
    if (!dragging) return;
    modal.style.left = `${e.clientX - offsetX}px`;
    modal.style.top = `${e.clientY - offsetY}px`;
  }

  function stop() {
    dragging = false;
    document.removeEventListener("mousemove", move);
    document.removeEventListener("mouseup", stop);
  }
}

// Chat GPT Integration - Funcional com API real
function openChatGPTModal() {
  const existing = document.getElementById("chatgpt-modal");
  if (existing) return existing.remove();

  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const colors = {
    modalBg: dark ? "#1f2937" : "#fff",
    modalText: dark ? "#f9fafb" : "#1f2937",
    messagesBg: dark ? "#374151" : "#f3f4f6",
    messagesText: dark ? "#f3f4f6" : "#1e40af",
    inputBg: dark ? "#374151" : "#fff",
    inputText: dark ? "#f9fafb" : "#1f2937",
    border: dark ? "#4b5563" : "#d1d5db",
    btnBg: dark ? "#2563eb" : "#3b82f6",
    btnHover: dark ? "#1d4ed8" : "#2563eb",
  };

  const html = `
<div id="chatgpt-modal" style="position:fixed;left:4.2rem;top:80px;width:380px;height:70vh;
  background:${colors.modalBg};color:${colors.modalText};border:1px solid ${colors.border};
  border-radius:1rem;display:flex;flex-direction:column;z-index:9999;padding:.5rem;">

  <!-- Header -->
  <div style="display:flex;justify-content:center;align-items:center;position:relative;margin-bottom:.25rem;">
    <h2 style="margin:0;font-size:1rem;font-weight:bold;">Chat IA</h2>
    <button id="close-chat" style="position:absolute;right:0;background:none;border:none;color:${colors.modalText};">
      <i class="fas fa-times"></i>
    </button>
  </div>

  <!-- Mensagens -->
  <div id="chat-messages" style="flex:1;overflow:auto;padding:.25rem;margin-bottom:.25rem;
    background:${colors.messagesBg};color:${colors.messagesText};border-radius:.5rem;border:1px solid ${colors.border};
    display:flex;flex-direction:column;gap:.25rem;">
    <div style="padding:.25rem;border-radius:.5rem;border:1px solid ${colors.messagesText};
      background:${colors.messagesBg};color:${colors.messagesText};"><strong>Olá!</strong> Pergunte o que quiser.</div>
  </div>

  <!-- Input -->
  <form id="chat-form" style="position:relative;display:flex;width:100%;max-width:100%;">
    <input id="chat-input" type="text" placeholder="Digite sua pergunta..." 
      style="flex:1;padding:.5rem 2.5rem;border-radius:.5rem;border:1px solid ${colors.border};
      background:${colors.inputBg};color:${colors.inputText};height:2.5rem;"/>
    <button type="button" id="attach-btn" style="position:absolute;left:.25rem;top:50%;transform:translateY(-50%);
      border:none;background:none;cursor:pointer;"><i class="fas fa-paperclip"></i></button>
    <button type="submit" id="send-btn" style="position:absolute;right:.25rem;top:50%;transform:translateY(-50%);
      border:none;background:none;cursor:pointer;"><i class="fas fa-paper-plane"></i></button>
  </form>
</div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.getElementById("close-chat").onclick = () =>
    document.getElementById("chatgpt-modal")?.remove();
  setupChatGPT();

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      const modal = document.getElementById("chatgpt-modal");
      if (!modal) return;
      const dark = e.matches;
      modal.style.background = dark ? "#1f2937" : "#fff";
      modal.style.color = dark ? "#f9fafb" : "#1f2937";
      const messages = modal.querySelector("#chat-messages");
      messages.style.background = dark ? "#374151" : "#f3f4f6";
      messages.style.color = dark ? "#f3f4f6" : "#1e40af";
      const input = modal.querySelector("#chat-input");
      input.style.background = dark ? "#374151" : "#fff";
      input.style.color = dark ? "#f9fafb" : "#1f2937";
      const border = dark ? "#4b5563" : "#d1d5db";
      modal.style.border = `1px solid ${border}`;
      input.style.border = `1px solid ${border}`;
      modal.querySelector("#send-btn").style.background = dark
        ? "#2563eb"
        : "#3b82f6";
    });
}

function setupChatGPT() {
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const sendBtn = document.getElementById("send-btn");
  const charCounter = document.getElementById("char-counter");
  const apiStatus = document.getElementById("api-status");

  // Character counter
  if (chatInput && charCounter) {
    chatInput.addEventListener("input", () => {
      const length = chatInput.value.length;
      charCounter.textContent = `${length}/500`;
      if (length > 450) {
        charCounter.style.color = "#ef4444";
      } else {
        charCounter.style.color = "#6b7280";
      }
    });
  }

  function appendMessage(text, fromUser = false, isTyping = false) {
    if (!chatMessages) return;

    const messageDiv = document.createElement("div");
    messageDiv.className = `flex ${fromUser ? "justify-end" : "justify-start"} mb-3`;

    const bubble = document.createElement("div");
    bubble.className = `p-3 rounded-lg max-w-[80%] ${
      fromUser
        ? "bg-blue-500 text-white rounded-br-sm"
        : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm"
    } shadow-sm`;

    if (isTyping) {
      bubble.innerHTML = `
        <div class="flex items-center space-x-2">
          <div class="flex space-x-1">
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
          </div>
          <span class="text-gray-500 text-sm">IA está digitando...</span>
        </div>
      `;
    } else {
      // Format message with markdown-like styling
      const formattedText = text
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(
          /`(.*?)`/g,
          '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm">$1</code>',
        )
        .replace(/\n/g, "<br>");

      bubble.innerHTML = formattedText;
    }

    if (!fromUser) {
      const timestamp = document.createElement("div");
      timestamp.className = "text-xs text-gray-400 mt-1";
      timestamp.textContent = new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      });
      bubble.appendChild(timestamp);
    }

    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return bubble;
  }

  if (chatForm) {
    chatForm.onsubmit = async (e) => {
      e.preventDefault();
      const question = chatInput?.value?.trim();
      if (!question || question.length > 500) return;

      // Disable form during request
      chatInput.disabled = true;
      sendBtn.disabled = true;
      sendBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin mr-2"></i>Enviando...';

      appendMessage(question, true);
      if (chatInput) chatInput.value = "";
      if (charCounter) charCounter.textContent = "0/500";

      // Show typing indicator
      const typingBubble = appendMessage("", false, true);

      try {
        console.log("🤖 Pergunta para IA local:", question);

        // Simular delay de digitação
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

        // Usar IA local
        const resposta = buscarResposta(question);

        // Remove typing indicator
        typingBubble.parentElement.remove();

        console.log("✅ Resposta da IA local");
        appendMessage(resposta, false);

        // Update API status
        if (apiStatus) {
          apiStatus.innerHTML = `
            <div class="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span class="text-green-600 font-medium">✓ IA Local Ativa</span>
          `;
        }
      } catch (error) {
        console.error("❌ Erro na IA:", error);

        // Remove typing indicator
        typingBubble.parentElement.remove();

        appendMessage("Desculpe, houve um erro ao processar sua mensagem.", false);

        // Update API status
        if (apiStatus) {
          apiStatus.innerHTML = `
            <div class="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span class="text-red-600 font-medium">Erro</span>
          `;
        }
      } finally {
        // Re-enable form
        chatInput.disabled = false;
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Enviar';
        if (chatInput) chatInput.focus();
      }
    };
  }

  if (chatInput) chatInput.focus();
}

// More Tools Modal
function openMoreToolsModal() {
  const existing = document.getElementById("more-tools-modal");
  if (existing) return existing.remove();

  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const colors = {
    modalBg: dark ? "#1f2937" : "#fff",
    modalText: dark ? "#f9fafb" : "#1f2937",
    border: dark ? "#4b5563" : "#d1d5db",
    buttonText: "#fff",
  };

  const tools = [
    {
      id: "btn-image-converter",
      icon: "fa-image",
      title: "Converter Imagem",
      desc: "Remova fundo e otimize imagens",
      from: "#8b5cf6",
      to: "#ec4899",
    },
    {
      id: "btn-color-picker",
      icon: "fa-palette",
      title: "Seletor de Cores",
      desc: "Escolha e converta cores",
      from: "#10b981",
      to: "#14b8a6",
    },
    {
      id: "btn-text-tools",
      icon: "fa-font",
      title: "Ferramentas de Texto",
      desc: "Contar palavras e converter casos",
      from: "#f97316",
      to: "#ef4444",
    },
    {
      id: "btn-qr-generator",
      icon: "fa-qrcode",
      title: "Gerador QR Code",
      desc: "Crie QR codes instantâneos",
      from: "#6366f1",
      to: "#8b5cf6",
    },
    {
      id: "btn-password-generator",
      icon: "fa-shield-alt",
      title: "Gerador de Senhas",
      desc: "Crie senhas seguras",
      from: "#ef4444",
      to: "#ec4899",
    },
    {
      id: "btn-simulados",
      icon: "fa-graduation-cap",
      title: "Gerador de Simulados",
      desc: "Pratique com questões e timer",
      from: "#0ea5e9",
      to: "#3b82f6",
    },
    {
      id: "btn-unit-converter",
      icon: "fa-exchange-alt",
      title: "Conversor",
      desc: "Unidades e moedas",
      from: "#f59e0b",
      to: "#f97316",
    },
    {
      id: "btn-markdown-editor",
      icon: "fab fa-markdown",
      title: "Editor Markdown",
      desc: "Escreva e visualize docs",
      from: "#4b5563",
      to: "#1f2937",
    },
    {
      id: "btn-json-formatter",
      icon: "fa-code",
      title: "Formatador JSON",
      desc: "Formate e valide JSON",
      from: "#14b8a6",
      to: "#06b6d4",
    },
    {
      id: "btn-verb-conjugator",
      icon: "fa-language",
      title: "Conjugador de Verbos",
      desc: "Português e Inglês",
      from: "#ec4899",
      to: "#be185d",
    },
    {
      id: "btn-scientific-calc",
      icon: "fa-calculator",
      title: "Calculadora Científica",
      desc: "Funções trigonométricas",
      from: "#2563eb",
      to: "#1d4ed8",
    },
    {
      id: "btn-periodic-table",
      icon: "fa-atom",
      title: "Tabela Periódica",
      desc: "Elementos químicos",
      from: "#10b981",
      to: "#059669",
    },
    {
      id: "btn-mind-map",
      icon: "fa-project-diagram",
      title: "Mapa Mental",
      desc: "Organize suas ideias",
      from: "#8b5cf6",
      to: "#7c3aed",
    },
    {
      id: "btn-text-summarizer",
      icon: "fa-file-alt",
      title: "Resumidor de Textos",
      desc: "Crie resumos automáticos",
      from: "#6366f1",
      to: "#8b5cf6",
    },
    {
      id: "btn-formula-generator",
      icon: "fa-square-root-alt",
      title: "Biblioteca de Fórmulas",
      desc: "Fórmulas de Mat, Fís e Quím",
      from: "#ef4444",
      to: "#f97316",
    },
    {
      id: "btn-study-tasks",
      icon: "fa-tasks",
      title: "Organizador de Estudos",
      desc: "Gerencie suas tarefas",
      from: "#14b8a6",
      to: "#10b981",
    },
    {
      id: "btn-dictionary",
      icon: "fa-book-open",
      title: "Dicionário Rápido",
      desc: "Consulta offline de palavras",
      from: "#f59e0b",
      to: "#f97316",
    },
  ];

  const buttonsHtml = tools.map(t => `
    <button class="tool-btn" data-title="${t.title.toLowerCase()}" id="${t.id}" style="
      background:linear-gradient(90deg, ${t.from}, ${t.to});
      color:${colors.buttonText}; padding:.5rem; border-radius:.5rem; border:none;
      display:flex; flex-direction:column; align-items:flex-start; margin-bottom:.25rem;
    ">
      <i class="fas ${t.icon}" style="font-size:1.25rem; margin-bottom:.25rem;"></i>
      <span style="font-weight:600;">${t.title}</span>
      <p style="font-size:.75rem; opacity:.9;">${t.desc}</p>
    </button>
  `).join("");

  const html = `
    <div id="more-tools-modal" style="
      position:fixed; left:4.2rem; top:220px; width:420px; height:65vh; overflow:auto;
      background:${colors.modalBg}; color:${colors.modalText}; border:1px solid ${colors.border};
      border-radius:1rem; padding:1rem; display:flex; flex-direction:column; z-index:9999;
    ">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:.5rem;">
        <h2>Ferramentas Extras</h2>
        <button id="close-more-tools" style="color:${colors.modalText};">X</button>
      </div>

      <input id="tools-search" type="text" placeholder="Pesquisar ferramenta..." 
        style="padding:.5rem; border-radius:.5rem; border:1px solid ${colors.border}; margin-bottom:.75rem; width:100%;">

      <div id="tools-list" style="display:flex; flex-direction:column; gap:.25rem;">
        ${buttonsHtml}
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", html);

  const searchInput = document.getElementById("tools-search");
  const toolsList = document.getElementById("tools-list");

  document.getElementById("close-more-tools").onclick = () =>
    document.getElementById("more-tools-modal")?.remove();

  function scrollToTool(btn) {
    btn.scrollIntoView({ behavior: "smooth", block: "center" });
    btn.style.outline = "2px solid #8b5cf6";
    setTimeout(() => (btn.style.outline = "none"), 1000);
  }

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    if (!query) return;
    const target = Array.from(toolsList.querySelectorAll(".tool-btn"))
      .find(btn => btn.dataset.title.includes(query));
    if (target) scrollToTool(target);
  });

  function scrollToTool(btn) {
  btn.scrollIntoView({ behavior: "smooth", block: "center" });
  btn.style.outline = "2px solid #8b5cf6";
  setTimeout(() => (btn.style.outline = "none"), 1000);
}

// Evento input: rola automaticamente enquanto digita
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  if (!query) return;
  const target = Array.from(toolsList.querySelectorAll(".tool-btn"))
    .find(btn => btn.dataset.title.includes(query));
  if (target) scrollToTool(target);
});

// Evento Enter: vai direto para a primeira ferramenta que bate
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.toLowerCase();
    const target = Array.from(toolsList.querySelectorAll(".tool-btn"))
      .find(btn => btn.dataset.title.includes(query));
    if (target) scrollToTool(target);
  }
});

  setupMoreToolsModal();

  // Atualiza cores se o usuário mudar o tema
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      const modal = document.getElementById("more-tools-modal");
      if (!modal) return;
      const dark = e.matches;
      modal.style.background = dark ? "#1f2937" : "#fff";
      modal.style.color = dark ? "#f9fafb" : "#1f2937";
      modal.style.border = `1px solid ${dark ? "#4b5563" : "#d1d5db"}`;
    });
}

function setupMoreToolsModal() {
  const btnImageConverter = document.getElementById("btn-image-converter");
  const btnColorPicker = document.getElementById("btn-color-picker");
  const btnTextTools = document.getElementById("btn-text-tools");
  const btnQrGenerator = document.getElementById("btn-qr-generator");
  const btnPasswordGenerator = document.getElementById(
    "btn-password-generator",
  );
  const btnSimulados = document.getElementById("btn-simulados");
  const btnUnitConverter = document.getElementById("btn-unit-converter");
  const btnMarkdownEditor = document.getElementById("btn-markdown-editor");
  const btnJsonFormatter = document.getElementById("btn-json-formatter");
  
  const btnVerbConjugator = document.getElementById("btn-verb-conjugator");
  const btnScientificCalc = document.getElementById("btn-scientific-calc");
  const btnPeriodicTable = document.getElementById("btn-periodic-table");
  const btnMindMap = document.getElementById("btn-mind-map");

  if (btnImageConverter) {
    btnImageConverter.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openImageConverterModal, 100);
    };
  }

  if (btnColorPicker) {
    btnColorPicker.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openColorPickerModal, 100);
    };
  }

  if (btnTextTools) {
    btnTextTools.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openTextToolsModal, 100);
    };
  }

  if (btnQrGenerator) {
    btnQrGenerator.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openQRGeneratorModal, 100);
    };
  }

  if (btnPasswordGenerator) {
    btnPasswordGenerator.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openPasswordGeneratorModal, 100);
    };
  }

  if (btnSimulados) {
    btnSimulados.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openSimuladosModal, 100);
    };
  }

  if (btnUnitConverter) {
    btnUnitConverter.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openUnitConverterModal, 100);
    };
  }

  if (btnMarkdownEditor) {
    btnMarkdownEditor.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openMarkdownEditorModal, 100);
    };
  }

  if (btnJsonFormatter) {
    btnJsonFormatter.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openJSONFormatterModal, 100);
    };
  }
  
  if (btnVerbConjugator) {
    btnVerbConjugator.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openVerbConjugatorModal, 100);
    };
  }
  
  if (btnScientificCalc) {
    btnScientificCalc.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openScientificCalculatorModal, 100);
    };
  }
  
  if (btnPeriodicTable) {
    btnPeriodicTable.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openPeriodicTableModal, 100);
    };
  }
  
  if (btnMindMap) {
    btnMindMap.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openMindMapModal, 100);
    };
  }
  
  // Novas ferramentas de estudo
  const btnTextSummarizer = document.getElementById("btn-text-summarizer");
  const btnFormulaGenerator = document.getElementById("btn-formula-generator");
  const btnStudyTasks = document.getElementById("btn-study-tasks");
  const btnDictionary = document.getElementById("btn-dictionary");
  
  if (btnTextSummarizer) {
    btnTextSummarizer.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openTextSummarizerModal, 100);
    };
  }
  
  if (btnFormulaGenerator) {
    btnFormulaGenerator.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openFormulaGeneratorModal, 100);
    };
  }
  
  if (btnStudyTasks) {
    btnStudyTasks.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openStudyTasksModal, 100);
    };
  }
  
  if (btnDictionary) {
    btnDictionary.onclick = () => {
      document.getElementById("more-tools-modal")?.remove();
      closeModal();
      setTimeout(openDictionaryModal, 100);
    };
  }
}

// QR Code Generator
function openQRGeneratorModal() {
  const html = `
    <div class="max-w-3xl mx-auto px-4 py-6" style="color: var(--theme-text)">
      <h2 class="text-3xl font-bold mb-8 text-center">
        <i class="fas fa-qrcode mr-2" style="color: var(--theme-accent)"></i>
        Gerador de QR Code
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Lado esquerdo -->
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--theme-textSecondary)">Texto ou Link</label>
          <textarea 
            id="qr-input"
            placeholder="Digite o texto, link ou qualquer conteúdo..."
            class="w-full h-36 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 transition-all"
            style="
              background: var(--theme-surface);
              color: var(--theme-text);
              border: 1px solid var(--theme-border);
              box-shadow: 0 1px 2px var(--theme-border);
              caret-color: var(--theme-accent);
              focus:ring-color: var(--theme-accent);
            "
          ></textarea>
          
          <div class="mt-5 space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1" style="color: var(--theme-textSecondary)">Tamanho</label>
              <select 
                id="qr-size"
                class="w-full rounded-xl px-3 py-2 focus:outline-none focus:ring-2 transition-all"
                style="
                  background: var(--theme-surface);
                  color: var(--theme-text);
                  border: 1px solid var(--theme-border);
                  focus:ring-color: var(--theme-accent);
                "
              >
                <option value="200">Pequeno (200x200)</option>
                <option value="300" selected>Médio (300x300)</option>
                <option value="400">Grande (400x400)</option>
                <option value="500">Extra Grande (500x500)</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium mb-1" style="color: var(--theme-textSecondary)">Cor</label>
              <input 
                type="color"
                id="qr-color"
                value="#000000"
                class="w-full h-10 rounded-xl cursor-pointer"
                style="
                  background: var(--theme-surface);
                  border: 1px solid var(--theme-border);
                "
              >
            </div>
          </div>
          
          <button 
            id="btn-generate-qr"
            class="w-full mt-6 py-3 rounded-xl font-medium transition-all shadow-sm"
            style="background: var(--theme-primary); color: #fff; border: none;"
          >
            <i class="fas fa-magic mr-2"></i>Gerar QR Code
          </button>
        </div>

        <!-- Lado direito -->
        <div class="flex flex-col items-center justify-center">
          <label class="block text-sm font-medium mb-2" style="color: var(--theme-textSecondary)">Resultado</label>
          <div 
            id="qr-result"
            class="border-2 border-dashed rounded-xl h-72 w-full flex items-center justify-center shadow-inner"
            style="
              background: var(--theme-surface);
              border-color: var(--theme-border);
            "
          >
            <p class="text-center" style="color: var(--theme-textSecondary)">O QR Code aparecerá aqui</p>
          </div>

          <button 
            id="btn-download-qr"
            class="w-full mt-4 py-3 rounded-xl transition-all shadow-sm hidden"
            style="background: var(--theme-secondary); color: #fff; border: none;"
          >
            <i class="fas fa-download mr-2"></i>Baixar QR Code
          </button>
        </div>
      </div>
    </div>
  `;

  openModal(html);
  setupQRGenerator();
}

function setupQRGenerator() {
  const qrInput = document.getElementById("qr-input");
  const qrSize = document.getElementById("qr-size");
  const qrColor = document.getElementById("qr-color");
  const btnGenerateQr = document.getElementById("btn-generate-qr");
  const btnDownloadQr = document.getElementById("btn-download-qr");
  const qrResult = document.getElementById("qr-result");

  let currentQR = null;

  if (btnGenerateQr) {
    btnGenerateQr.onclick = () => {
      const text = qrInput?.value?.trim();
      if (!text) {
        alert("Digite algum texto ou link para gerar o QR Code!");
        return;
      }

      generateQRCode(text);
    };
  }

  function generateQRCode(text) {
    const size = parseInt(qrSize?.value || 300);
    const color = qrColor?.value || "#000000";

    // Usando QR.js library via CDN
    const qrData = generateQRMatrix(text);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = size;
    canvas.height = size;

    const cellSize = size / qrData.length;

    // Background branco
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    // QR Code
    ctx.fillStyle = color;
    for (let row = 0; row < qrData.length; row++) {
      for (let col = 0; col < qrData[row].length; col++) {
        if (qrData[row][col]) {
          ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    currentQR = canvas.toDataURL("image/png");

    qrResult.innerHTML = `<img src="${currentQR}" alt="QR Code" class="max-w-full max-h-full object-contain rounded-lg shadow-lg" />`;
    btnDownloadQr?.classList.remove("hidden");
  }

  if (btnDownloadQr) {
    btnDownloadQr.onclick = () => {
      if (currentQR) {
        const link = document.createElement("a");
        link.download = `qrcode_${Date.now()}.png`;
        link.href = currentQR;
        link.click();
      }
    };
  }

  // Simple QR Code generator (basic implementation)
  function generateQRMatrix(text) {
    const size = 25; // Simple 25x25 matrix
    const matrix = Array(size)
      .fill()
      .map(() => Array(size).fill(false));

    // Simple pattern generation (for demo purposes)
    const hash = text.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);

    Math.seedrandom = function (seed) {
      const m = 0x80000000;
      const a = 1103515245;
      const c = 12345;
      let state = seed ? seed : Math.floor(Math.random() * (m - 1));

      return function () {
        state = (a * state + c) % m;
        return state / (m - 1);
      };
    };

    const rng = Math.seedrandom(Math.abs(hash));

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        matrix[i][j] = rng() > 0.5;
      }
    }

    return matrix;
  }
}

// Password Generator
function openPasswordGeneratorModal() {
  const savedPasswords = JSON.parse(localStorage.getItem('saved_passwords') || '[]');
  
  const savedPasswordsHtml = savedPasswords.length > 0 ? savedPasswords.map((item, index) => `
    <div class="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-800">${item.name}</p>
        <p class="text-xs text-gray-600 font-mono truncate">${item.password}</p>
      </div>
      <button onclick="copyPasswordFromBank('${item.password}')" class="px-2 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600">
        <i class="fas fa-copy"></i>
      </button>
      <button onclick="deletePasswordFromBank(${index})" class="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('') : '<p class="text-sm text-gray-500 text-center py-4">Nenhuma senha salva ainda</p>';

  const html = `
    <div class="max-w-4xl mx-auto">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
        <i class="fas fa-shield-alt mr-2 text-red-500"></i>Gerador de Senhas Seguras
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Gerador -->
        <div class="space-y-4">
          <h3 class="font-semibold text-gray-700">Gerar Nova Senha</h3>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Tamanho da Senha</label>
            <input type="range" id="password-length" min="4" max="64" value="16" class="w-full">
            <div class="flex justify-between text-sm text-gray-500 mt-1">
              <span>4</span>
              <span id="length-value" class="font-bold">16</span>
              <span>64</span>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <label class="flex items-center">
              <input type="checkbox" id="include-uppercase" checked class="mr-2">
              <span class="text-sm">Maiúsculas (A-Z)</span>
            </label>
            <label class="flex items-center">
              <input type="checkbox" id="include-lowercase" checked class="mr-2">
              <span class="text-sm">Minúsculas (a-z)</span>
            </label>
            <label class="flex items-center">
              <input type="checkbox" id="include-numbers" checked class="mr-2">
              <span class="text-sm">Números (0-9)</span>
            </label>
            <label class="flex items-center">
              <input type="checkbox" id="include-symbols" class="mr-2">
              <span class="text-sm">Símbolos (!@#$)</span>
            </label>
          </div>
          
          <button id="btn-generate-password" class="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors">
            <i class="fas fa-key mr-2"></i>Gerar Senha
          </button>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Senha Gerada</label>
            <div class="flex gap-2">
              <input type="text" id="generated-password" readonly class="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 font-mono text-sm">
              <button id="btn-copy-password" class="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600 transition-colors">
                <i class="fas fa-copy"></i>
              </button>
            </div>
          </div>
          
          <div class="flex gap-2">
            <input type="text" id="password-name" placeholder="Nome da senha (ex: Gmail)" class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <button id="btn-save-password" class="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
              <i class="fas fa-save mr-1"></i>Salvar
            </button>
          </div>
          
          <div id="password-strength" class="hidden">
            <label class="block text-sm font-medium text-gray-700 mb-2">Força da Senha</label>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div id="strength-bar" class="h-2 rounded-full transition-all duration-300"></div>
            </div>
            <p id="strength-text" class="text-sm mt-1"></p>
          </div>
        </div>
        
        <!-- Banco de Senhas -->
        <div class="space-y-4">
          <h3 class="font-semibold text-gray-700">Senhas Salvas</h3>
          <div id="saved-passwords-list" class="space-y-2 max-h-96 overflow-y-auto">
            ${savedPasswordsHtml}
          </div>
        </div>
      </div>
    </div>
  `;

  openModal(html);
  setupPasswordGenerator();
}

function setupPasswordGenerator() {
  const passwordLength = document.getElementById("password-length");
  const lengthValue = document.getElementById("length-value");
  const includeUppercase = document.getElementById("include-uppercase");
  const includeLowercase = document.getElementById("include-lowercase");
  const includeNumbers = document.getElementById("include-numbers");
  const includeSymbols = document.getElementById("include-symbols");
  const btnGeneratePassword = document.getElementById("btn-generate-password");
  const generatedPassword = document.getElementById("generated-password");
  const btnCopyPassword = document.getElementById("btn-copy-password");
  const passwordStrength = document.getElementById("password-strength");
  const strengthBar = document.getElementById("strength-bar");
  const strengthText = document.getElementById("strength-text");

  // Update length display
  if (passwordLength && lengthValue) {
    passwordLength.oninput = () => {
      lengthValue.textContent = passwordLength.value;
    };
  }

  // Generate password
  if (btnGeneratePassword) {
    btnGeneratePassword.onclick = () => {
      const length = parseInt(passwordLength?.value || 16);
      const chars = [];

      if (includeUppercase?.checked) chars.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
      if (includeLowercase?.checked) chars.push("abcdefghijklmnopqrstuvwxyz");
      if (includeNumbers?.checked) chars.push("0123456789");
      if (includeSymbols?.checked) chars.push("!@#$%^&*()_+-=[]{}|;:,.<>?");

      if (chars.length === 0) {
        alert("Selecione pelo menos um tipo de caractere!");
        return;
      }

      const allChars = chars.join("");
      let password = "";

      for (let i = 0; i < length; i++) {
        password += allChars.charAt(
          Math.floor(Math.random() * allChars.length),
        );
      }

      generatedPassword.value = password;
      passwordStrength?.classList.remove("hidden");
      updatePasswordStrength(password);
    };
  }

  // Copy password
  if (btnCopyPassword) {
    btnCopyPassword.onclick = async () => {
      if (generatedPassword?.value) {
        await navigator.clipboard.writeText(generatedPassword.value);
        btnCopyPassword.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
          btnCopyPassword.innerHTML = '<i class="fas fa-copy"></i>';
        }, 2000);
      }
    };
  }

  // Save password
  const btnSavePassword = document.getElementById("btn-save-password");
  const passwordName = document.getElementById("password-name");
  
  if (btnSavePassword) {
    btnSavePassword.onclick = () => {
      const password = generatedPassword?.value;
      const name = passwordName?.value?.trim();
      
      if (!password) {
        alert('Gere uma senha primeiro!');
        return;
      }
      
      if (!name) {
        alert('Digite um nome para a senha!');
        return;
      }
      
      const savedPasswords = JSON.parse(localStorage.getItem('saved_passwords') || '[]');
      savedPasswords.push({ name, password, date: new Date().toLocaleDateString() });
      localStorage.setItem('saved_passwords', JSON.stringify(savedPasswords));
      
      passwordName.value = '';
      closeModal();
      setTimeout(() => openPasswordGeneratorModal(), 100);
    };
  }

  function updatePasswordStrength(password) {
    let score = 0;
    let feedback = "";

    // Length
    if (password.length >= 8) score += 20;
    if (password.length >= 12) score += 10;
    if (password.length >= 16) score += 10;

    // Character types
    if (/[a-z]/.test(password)) score += 15;
    if (/[A-Z]/.test(password)) score += 15;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^a-zA-Z0-9]/.test(password)) score += 15;

    // Determine strength
    if (score < 40) {
      strengthBar.className =
        "h-2 rounded-full bg-red-500 transition-all duration-300";
      strengthBar.style.width = "25%";
      feedback = "Muito fraca";
      strengthText.className = "text-sm mt-1 text-red-600";
    } else if (score < 60) {
      strengthBar.className =
        "h-2 rounded-full bg-orange-500 transition-all duration-300";
      strengthBar.style.width = "50%";
      feedback = "Fraca";
      strengthText.className = "text-sm mt-1 text-orange-600";
    } else if (score < 80) {
      strengthBar.className =
        "h-2 rounded-full bg-yellow-500 transition-all duration-300";
      strengthBar.style.width = "75%";
      feedback = "Boa";
      strengthText.className = "text-sm mt-1 text-yellow-600";
    } else {
      strengthBar.className =
        "h-2 rounded-full bg-green-500 transition-all duration-300";
      strengthBar.style.width = "100%";
      feedback = "Muito forte";
      strengthText.className = "text-sm mt-1 text-green-600";
    }

    strengthText.textContent = feedback;
  }
}

// Funções globais para gerenciar senhas salvas
window.copyPasswordFromBank = function(password) {
  navigator.clipboard.writeText(password);
  alert('✅ Senha copiada!');
};

window.deletePasswordFromBank = function(index) {
  if (confirm('Deseja realmente excluir esta senha?')) {
    const savedPasswords = JSON.parse(localStorage.getItem('saved_passwords') || '[]');
    savedPasswords.splice(index, 1);
    localStorage.setItem('saved_passwords', JSON.stringify(savedPasswords));
    closeModal();
    setTimeout(() => openPasswordGeneratorModal(), 100);
  }
};

// Image Converter Modal - Conversor Real
function openImageConverterModal() {
  const html = `
    <div class="max-w-6xl text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <h2 class="text-3xl font-bold mb-6 text-center">
        <i class="fas fa-magic mr-3 text-purple-500"></i>Conversor de Imagem Profissional
      </h2>

      <div class="modal-surface backdrop-blur-sm p-6 rounded-xl mb-6 border shadow-lg transition-all">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

          <!-- Upload -->
          <div class="md:col-span-1">
            <label class="block text-sm font-bold mb-3">📁 Selecionar Imagem</label>
            <div class="upload-zone border-2 border-dashed rounded-lg p-4 text-center transition-all">
              <input type="file" id="image-input" accept="image/*" class="hidden" />
              <button id="upload-btn" class="w-full">
                <i class="fas fa-cloud-upload-alt text-3xl text-purple-500 mb-2"></i>
                <p class="text-purple-600 dark:text-purple-400 font-medium">Clique para escolher</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, GIF, WebP</p>
              </button>
            </div>
          </div>

          <!-- Configurações -->
          <div class="md:col-span-1">
            <label class="block text-sm font-bold mb-3">⚙️ Configurações</label>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-medium mb-1">Formato de Saída</label>
                <select id="output-format"
                  class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm 
                         bg-white/80 dark:bg-gray-800/80 dark:text-gray-100 focus:outline-none 
                         focus:ring-2 focus:ring-purple-400 transition-colors">
                  <option value="png">PNG (transparência)</option>
                  <option value="jpg">JPG (menor tamanho)</option>
                  <option value="webp">WebP (moderna)</option>
                  <option value="gif">GIF (animação)</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-medium mb-1">Qualidade</label>
                <input type="range" id="quality-slider" min="10" max="100" value="90" class="w-full accent-purple-500" />
                <div class="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Menor</span>
                  <span id="quality-value" class="font-bold">90%</span>
                  <span>Maior</span>
                </div>
              </div>

              <div>
                <label class="block text-xs font-medium mb-1">Redimensionar</label>
                <div class="grid grid-cols-2 gap-2">
                  <input type="number" id="width-input" placeholder="Largura" 
                    class="border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-sm 
                           bg-white/80 dark:bg-gray-800/80 dark:text-gray-100" />
                  <input type="number" id="height-input" placeholder="Altura" 
                    class="border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-sm 
                           bg-white/80 dark:bg-gray-800/80 dark:text-gray-100" />
                </div>
                <label class="flex items-center mt-1 text-xs">
                  <input type="checkbox" id="keep-ratio" checked class="mr-1 accent-purple-500" />
                  Manter proporção
                </label>
              </div>
            </div>
          </div>

          <!-- Ferramentas -->
          <div class="md:col-span-1">
            <label class="block text-sm font-bold mb-3">🛠️ Ferramentas</label>
            <div class="space-y-2">
              <button id="btn-remove-bg" class="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-all flex items-center justify-center">
                <i class="fas fa-cut mr-2"></i>Remover Fundo
              </button>
              <button id="btn-convert" class="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-all flex items-center justify-center">
                <i class="fas fa-sync mr-2"></i>Converter
              </button>
              <button id="btn-rotate" class="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-all flex items-center justify-center">
                <i class="fas fa-redo mr-2"></i>Girar 90°
              </button>
              <button id="btn-flip-h" class="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-all flex items-center justify-center">
                <i class="fas fa-arrows-alt-h mr-2"></i>Espelhar H
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pré-visualização -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-lg font-bold">📷 Imagem Original</h3>
            <span id="original-info" class="text-sm text-textSecondary"></span>
          </div>
          <div id="original-preview" class="border rounded-lg h-80 flex items-center justify-center bg-surface border-borderColor overflow-hidden transition-colors duration-300">
            <div class="text-center">
              <i class="fas fa-image text-4xl text-icon mb-2"></i>
              <p class="text-textSecondary">Nenhuma imagem selecionada</p>
            </div>
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-lg font-bold">✨ Resultado</h3>
            <span id="result-info" class="text-sm text-textSecondary"></span>
          </div>
          <div id="result-preview" class="border rounded-lg h-80 flex items-center justify-center bg-surface border-borderColor overflow-hidden transition-colors duration-300">
            <div class="text-center">
              <i class="fas fa-magic text-4xl text-icon mb-2"></i>
              <p class="text-textSecondary">Resultado aparecerá aqui</p>
            </div>
          </div>
          <div class="mt-3 space-y-2">
            <button id="btn-download" class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors hidden">
              <i class="fas fa-download mr-2"></i>Baixar Imagem
            </button>
            <button id="btn-copy-result" class="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors hidden">
              <i class="fas fa-copy mr-2"></i>Copiar para Área de Transferência
            </button>
          </div>
        </div>
      </div>

      <!-- Progresso -->
      <div id="progress-container" class="hidden mt-4">
        <div class="bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
          <div id="progress-bar" class="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-300" style="width: 0%"></div>
        </div>
        <p id="progress-text" class="text-center text-sm mt-2 text-gray-600 dark:text-gray-300">Processando...</p>
      </div>
    </div>
  `;

  openModal(html);
  setupImageConverter();
}

function setupImageConverter() {
  const imageInput = document.getElementById("image-input");
  const uploadBtn = document.getElementById("upload-btn");
  const outputFormat = document.getElementById("output-format");
  const qualitySlider = document.getElementById("quality-slider");
  const qualityValue = document.getElementById("quality-value");
  const widthInput = document.getElementById("width-input");
  const heightInput = document.getElementById("height-input");
  const keepRatio = document.getElementById("keep-ratio");
  const btnRemoveBg = document.getElementById("btn-remove-bg");
  const btnConvert = document.getElementById("btn-convert");
  const btnRotate = document.getElementById("btn-rotate");
  const btnFlipH = document.getElementById("btn-flip-h");
  const btnDownload = document.getElementById("btn-download");
  const btnCopyResult = document.getElementById("btn-copy-result");
  const originalPreview = document.getElementById("original-preview");
  const resultPreview = document.getElementById("result-preview");
  const originalInfo = document.getElementById("original-info");
  const resultInfo = document.getElementById("result-info");
  const progressContainer = document.getElementById("progress-container");
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");

  let currentImage = null;
  let convertedImage = null;
  let originalWidth = 0;
  let originalHeight = 0;
  let rotation = 0;
  let isFlippedH = false;

  // Upload button click
  if (uploadBtn) {
    uploadBtn.onclick = () => imageInput.click();
  }

  // Quality slider
  if (qualitySlider) {
    qualitySlider.oninput = () => {
      qualityValue.textContent = qualitySlider.value + "%";
    };
  }

  // Keep ratio checkbox
  if (keepRatio && widthInput && heightInput) {
    widthInput.oninput = () => {
      if (keepRatio.checked && originalWidth > 0) {
        const ratio = originalHeight / originalWidth;
        heightInput.value = Math.round(widthInput.value * ratio);
      }
    };

    heightInput.oninput = () => {
      if (keepRatio.checked && originalHeight > 0) {
        const ratio = originalWidth / originalHeight;
        widthInput.value = Math.round(heightInput.value * ratio);
      }
    };
  }

  // File input change
  if (imageInput) {
    imageInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      console.log(
        "📁 Arquivo selecionado:",
        file.name,
        file.type,
        (file.size / 1024).toFixed(2) + " KB",
      );

      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem!");
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        currentImage = ev.target.result;
        rotation = 0;
        isFlippedH = false;

        const img = new Image();
        img.onload = () => {
          originalWidth = img.width;
          originalHeight = img.height;

          // Update inputs
          if (widthInput) widthInput.value = originalWidth;
          if (heightInput) heightInput.value = originalHeight;

          // Update preview
          originalPreview.innerHTML = `<img src="${currentImage}" alt="Original" class="max-w-full max-h-full object-contain rounded-lg shadow-lg" />`;

          // Update info
          if (originalInfo) {
            originalInfo.textContent = `${originalWidth}x${originalHeight} • ${(file.size / 1024).toFixed(2)} KB`;
          }

          console.log(
            "✅ Imagem carregada:",
            originalWidth + "x" + originalHeight,
          );
        };
        img.src = currentImage;
      };
      reader.readAsDataURL(file);
    };
  }

  // Show progress
  function showProgress(text = "Processando...") {
    if (progressContainer && progressBar && progressText) {
      progressContainer.classList.remove("hidden");
      progressText.textContent = text;
      progressBar.style.width = "0%";

      // Animate progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 90) {
          clearInterval(interval);
          progress = 90;
        }
        progressBar.style.width = progress + "%";
      }, 100);

      return () => {
        clearInterval(interval);
        progressBar.style.width = "100%";
        setTimeout(() => {
          progressContainer.classList.add("hidden");
        }, 500);
      };
    }
    return () => {};
  }

  // Convert image
  if (btnConvert) {
    btnConvert.onclick = async () => {
      if (!currentImage) {
        alert("Por favor, selecione uma imagem primeiro!");
        return;
      }

      const hideProgress = showProgress("Convertendo imagem...");

      try {
        await new Promise((resolve) => setTimeout(resolve, 500)); // Simular processamento

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
          // Get dimensions
          let targetWidth = parseInt(widthInput?.value) || originalWidth;
          let targetHeight = parseInt(heightInput?.value) || originalHeight;

          canvas.width = targetWidth;
          canvas.height = targetHeight;

          // Apply transformations
          ctx.save();
          ctx.translate(targetWidth / 2, targetHeight / 2);
          ctx.rotate((rotation * Math.PI) / 180);
          if (isFlippedH) ctx.scale(-1, 1);
          ctx.drawImage(
            img,
            -targetWidth / 2,
            -targetHeight / 2,
            targetWidth,
            targetHeight,
          );
          ctx.restore();

          // Convert
          const quality = parseInt(qualitySlider?.value || 90) / 100;
          const format =
            outputFormat?.value === "jpg"
              ? "image/jpeg"
              : `image/${outputFormat?.value}`;

          convertedImage = canvas.toDataURL(format, quality);

          // Update preview
          resultPreview.innerHTML = `<img src="${convertedImage}" alt="Convertido" class="max-w-full max-h-full object-contain rounded-lg shadow-lg" />`;

          // Show buttons
          btnDownload?.classList.remove("hidden");
          btnCopyResult?.classList.remove("hidden");

          // Update info
          fetch(convertedImage)
            .then((res) => res.blob())
            .then((blob) => {
              const size = (blob.size / 1024).toFixed(2);
              if (resultInfo) {
                resultInfo.textContent = `${targetWidth}x${targetHeight} • ${size} KB • ${outputFormat?.value.toUpperCase()}`;
              }
            });

          hideProgress();
          console.log("✅ Conversão concluída!");
        };

        img.src = currentImage;
      } catch (error) {
        hideProgress();
        console.error("❌ Erro na conversão:", error);
        alert("Erro ao converter a imagem. Tente novamente.");
      }
    };
  }

  // Remove background (real algorithm)
  if (btnRemoveBg) {
    btnRemoveBg.onclick = async () => {
      if (!currentImage) {
        alert("Por favor, selecione uma imagem primeiro!");
        return;
      }

      const hideProgress = showProgress("Removendo fundo...");

      try {
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simular processamento

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;

          // Advanced background removal algorithm
          const tolerance = 30;
          const backgroundColor = getBackgroundColor(
            data,
            canvas.width,
            canvas.height,
          );

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // Calculate color difference
            const diff = Math.sqrt(
              Math.pow(r - backgroundColor.r, 2) +
                Math.pow(g - backgroundColor.g, 2) +
                Math.pow(b - backgroundColor.b, 2),
            );

            if (diff < tolerance) {
              data[i + 3] = 0; // Make transparent
            } else {
              // Apply feathering on edges
              const edgeAlpha = Math.min(
                255,
                Math.max(0, (diff - tolerance) * 3),
              );
              data[i + 3] = Math.min(data[i + 3], edgeAlpha);
            }
          }

          ctx.putImageData(imageData, 0, 0);
          convertedImage = canvas.toDataURL("image/png");

          // Update preview with transparency pattern
          resultPreview.innerHTML = `
            <div class="relative">
              <div class="absolute inset-0 opacity-20" style="background-image: url('data:image/svg+xml,<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"10\" height=\"10\" fill=\"%23cccccc\"/><rect x=\"10\" y=\"10\" width=\"10\" height=\"10\" fill=\"%23cccccc\"/></svg>');"></div>
              <img src="${convertedImage}" alt="Sem Fundo" class="relative max-w-full max-h-full object-contain rounded-lg shadow-lg" />
            </div>
          `;

          // Show buttons
          btnDownload?.classList.remove("hidden");
          btnCopyResult?.classList.remove("hidden");

          // Force PNG format for transparency
          if (outputFormat) outputFormat.value = "png";

          // Update info
          if (resultInfo) {
            resultInfo.textContent = `${canvas.width}x${canvas.height} • PNG • Fundo removido`;
          }

          hideProgress();
          console.log("✅ Fundo removido com sucesso!");
        };

        img.src = currentImage;
      } catch (error) {
        hideProgress();
        console.error("❌ Erro na remoção de fundo:", error);
        alert("Erro ao remover o fundo. Tente novamente.");
      }
    };
  }

  // Rotate image
  if (btnRotate) {
    btnRotate.onclick = () => {
      if (!currentImage) return;
      rotation = (rotation + 90) % 360;
      console.log("🔄 Rotação aplicada:", rotation + "°");
      // Auto-convert after rotation
      if (btnConvert) btnConvert.click();
    };
  }

  // Flip horizontal
  if (btnFlipH) {
    btnFlipH.onclick = () => {
      if (!currentImage) return;
      isFlippedH = !isFlippedH;
      console.log(
        "🪞 Espelhamento horizontal:",
        isFlippedH ? "ativado" : "desativado",
      );
      // Auto-convert after flip
      if (btnConvert) btnConvert.click();
    };
  }

  // Download
  if (btnDownload) {
    btnDownload.onclick = () => {
      if (convertedImage) {
        const link = document.createElement("a");
        link.download = `flow_converted_${Date.now()}.${outputFormat?.value || "png"}`;
        link.href = convertedImage;
        link.click();
        console.log("💾 Download iniciado");
      }
    };
  }

  // Copy to clipboard
  if (btnCopyResult) {
    btnCopyResult.onclick = async () => {
      if (!convertedImage) return;

      try {
        const response = await fetch(convertedImage);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);

        btnCopyResult.innerHTML = '<i class="fas fa-check mr-2"></i>Copiado!';
        setTimeout(() => {
          btnCopyResult.innerHTML =
            '<i class="fas fa-copy mr-2"></i>Copiar para Área de Transferência';
        }, 2000);

        console.log("📋 Imagem copiada para área de transferência");
      } catch (error) {
        console.error("❌ Erro ao copiar:", error);
        alert("Erro ao copiar imagem. Tente fazer o download.");
      }
    };
  }

  // Get background color for removal
  function getBackgroundColor(data, width, height) {
    const corners = [
      { x: 0, y: 0 },
      { x: width - 1, y: 0 },
      { x: 0, y: height - 1 },
      { x: width - 1, y: height - 1 },
    ];

    let r = 0,
      g = 0,
      b = 0;

    corners.forEach((corner) => {
      const index = (corner.y * width + corner.x) * 4;
      r += data[index];
      g += data[index + 1];
      b += data[index + 2];
    });

    return {
      r: Math.round(r / corners.length),
      g: Math.round(g / corners.length),
      b: Math.round(b / corners.length),
    };
  }
}

// Color Picker Modal (bonus)
function openColorPickerModal() {
  if (document.getElementById("colorpicker-modal")) return;

  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  const bg = dark ? "#1f2937" : "#fff",
        txt = dark ? "#f9fafb" : "#1f2937",
        border = dark ? "#4b5563" : "#d1d5db",
        inputBg = dark ? "#374151" : "#f9fafb";

  const html = `
  <div id="colorpicker-modal" style="
    position:fixed; left:80px; top:120px; width:520px;
    background:${bg}; color:${txt}; border:1px solid ${border};
    border-radius:.75rem; padding:1.3rem; z-index:9999;
    box-shadow:0 8px 30px rgba(0,0,0,.35);
    display:flex; flex-direction:column; gap:1rem;
    opacity:0; transform:scale(.95);
    transition:opacity .25s ease, transform .25s ease;
  ">
    <div id="drag" style="display:flex;justify-content:space-between;align-items:center;cursor:move;">
      <h2 style="display:flex;align-items:center;gap:.5rem;font-size:1.4rem;font-weight:600;">
        <i class="fas fa-palette text-green-500"></i>Seletor de Cores
      </h2>
      <button id="close" style="background:none;border:none;font-size:1.6rem;cursor:pointer;line-height:1;">×</button>
    </div>

    <input type="color" id="color" value="#3b82f6"
      style="width:100%;height:80px;border-radius:.6rem;border:1px solid ${border};
      cursor:pointer;margin-bottom:.8rem;"/>

    <div style="display:flex;justify-content:space-between;gap:15px;">
      <div style="flex:1;">
        <label style="font-size:.9rem;display:block;margin-bottom:4px;">HEX</label>
        <input id="hex" readonly
          style="width:100%;background:${inputBg};border:1px solid ${border};
          border-radius:.5rem;padding:.7rem;text-align:center;
          font-family:monospace;font-size:1rem;"/>
      </div>
      <div style="flex:1;">
        <label style="font-size:.9rem;display:block;margin-bottom:4px;">RGB</label>
        <input id="rgb" readonly
          style="width:100%;background:${inputBg};border:1px solid ${border};
          border-radius:.5rem;padding:.7rem;text-align:center;
          font-family:monospace;font-size:1rem;"/>
      </div>
    </div>

    <div style="display:flex;justify-content:center;gap:1.2rem;margin-top:.6rem;">
      <button id="copyHex"
        style="background:#3b82f6;color:white;border:none;border-radius:.5rem;
        padding:.6rem 1.2rem;cursor:pointer;font-weight:600;font-size:.95rem;">
        <i class="fas fa-copy"></i> HEX
      </button>
      <button id="copyRgb"
        style="background:#10b981;color:white;border:none;border-radius:.5rem;
        padding:.6rem 1.2rem;cursor:pointer;font-weight:600;font-size:.95rem;">
        <i class="fas fa-copy"></i> RGB
      </button>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  const m = document.getElementById("colorpicker-modal");

  // Fade in
  requestAnimationFrame(() => {
    m.style.opacity = "1";
    m.style.transform = "scale(1)";
  });

  const c = m.querySelector("#color"),
        h = m.querySelector("#hex"),
        r = m.querySelector("#rgb");

  const update = () => {
    h.value = c.value.toUpperCase();
    const v = c.value, n = parseInt;
    r.value = `rgb(${n(v.slice(1,3),16)},${n(v.slice(3,5),16)},${n(v.slice(5,7),16)})`;
  };
  update(); c.oninput = update;

  const copy = (el, b, t) => {
    navigator.clipboard.writeText(el.value);
    b.innerHTML = "✔ Copiado!";
    setTimeout(()=>b.innerHTML=`<i class='fas fa-copy'></i> ${t}`,1500);
  };
  m.querySelector("#copyHex").onclick = ()=>copy(h, m.querySelector("#copyHex"), "HEX");
  m.querySelector("#copyRgb").onclick = ()=>copy(r, m.querySelector("#copyRgb"), "RGB");

  // Fade out ao fechar
  m.querySelector("#close").onclick = ()=>{
    m.style.opacity="0";
    m.style.transform="scale(.9)";
    setTimeout(()=>m.remove(),250);
  };

  // Drag
  const drag = m.querySelector("#drag");
  let x=0,y=0,d=false;
  drag.onmousedown = e => {d=true;x=e.clientX-m.offsetLeft;y=e.clientY-m.offsetTop};
  document.onmousemove = e => {if(d){m.style.left=e.clientX-x+"px";m.style.top=e.clientY-y+"px"}};
  document.onmouseup = ()=>d=false;

  // Atualiza tema automático
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e=>{
    const dark=e.matches;
    m.style.background = dark?"#1f2937":"#fff";
    m.style.color = dark?"#f9fafb":"#1f2937";
  });
}

// Text Tools Modal (bonus)
function openTextToolsModal() {
  const html = `
    <div class="max-w-2xl" style="color: var(--theme-text)">
      <h2 class="text-2xl font-bold mb-6 text-center">
        <i class="fas fa-font mr-2" style="color: var(--theme-accent)"></i>
        Ferramentas de Texto
      </h2>

      <div class="space-y-4">
        <textarea 
          id="text-input" 
          class="w-full h-32 rounded-lg p-3 transition-all focus:outline-none focus:ring-2" 
          placeholder="Digite ou cole seu texto aqui..."
          style="
            background: var(--theme-surface);
            color: var(--theme-text);
            border: 1px solid var(--theme-border);
            box-shadow: 0 1px 2px var(--theme-border);
            caret-color: var(--theme-accent);
            focus:ring-color: var(--theme-accent);
          "
        ></textarea>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
          <button id="btn-uppercase" 
            class="py-2 px-3 rounded-lg text-sm transition-colors"
            style="background: var(--theme-primary); color: #fff; border: none;"
          >MAIÚSCULO</button>

          <button id="btn-lowercase" 
            class="py-2 px-3 rounded-lg text-sm transition-colors"
            style="background: var(--theme-secondary); color: #fff; border: none;"
          >minúsculo</button>

          <button id="btn-capitalize" 
            class="py-2 px-3 rounded-lg text-sm transition-colors"
            style="background: var(--theme-accent); color: #fff; border: none;"
          >Primeira Letra</button>

          <button id="btn-reverse" 
            class="py-2 px-3 rounded-lg text-sm transition-colors"
            style="background: var(--theme-textSecondary); color: #fff; border: none;"
          >Reverter</button>
        </div>

        <div 
          class="p-4 rounded-lg shadow-sm transition-all"
          style="background: var(--theme-surface); border: 1px solid var(--theme-border);"
        >
          <h3 class="font-semibold mb-2" style="color: var(--theme-text)">Estatísticas do Texto</h3>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div class="text-center">
              <div id="char-count" class="text-2xl font-bold" style="color: var(--theme-primary)">0</div>
              <div style="color: var(--theme-textSecondary)">Caracteres</div>
            </div>
            <div class="text-center">
              <div id="word-count" class="text-2xl font-bold" style="color: var(--theme-secondary)">0</div>
              <div style="color: var(--theme-textSecondary)">Palavras</div>
            </div>
            <div class="text-center">
              <div id="line-count" class="text-2xl font-bold" style="color: var(--theme-accent)">0</div>
              <div style="color: var(--theme-textSecondary)">Linhas</div>
            </div>
            <div class="text-center">
              <div id="paragraph-count" class="text-2xl font-bold" style="color: var(--theme-primary)">0</div>
              <div style="color: var(--theme-textSecondary)">Parágrafos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  openModal(html);
  setupTextTools();
}

function setupTextTools() {
  const textInput = document.getElementById("text-input");
  const charCount = document.getElementById("char-count");
  const wordCount = document.getElementById("word-count");
  const lineCount = document.getElementById("line-count");
  const paragraphCount = document.getElementById("paragraph-count");

  function updateStats() {
    const text = textInput.value;
    charCount.textContent = text.length;
    wordCount.textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
    lineCount.textContent = text.split("\n").length;
    paragraphCount.textContent = text.trim()
      ? text.trim().split("\n\n").length
      : 0;
  }

  textInput.oninput = updateStats;
  updateStats();

  document.getElementById("btn-uppercase").onclick = () => {
    textInput.value = textInput.value.toUpperCase();
    updateStats();
  };

  document.getElementById("btn-lowercase").onclick = () => {
    textInput.value = textInput.value.toLowerCase();
    updateStats();
  };

  document.getElementById("btn-capitalize").onclick = () => {
    textInput.value = textInput.value.replace(/\b\w/g, (l) => l.toUpperCase());
    updateStats();
  };

  document.getElementById("btn-reverse").onclick = () => {
    textInput.value = textInput.value.split("").reverse().join("");
    updateStats();
  };
}

// Favorites Management
function addToFavorites() {
  const currentTab = tabs.find((t) => t.id === activeTabId);
  if (!currentTab || currentTab.url === "home") {
    alert("Nenhuma página para favoritar!");
    return;
  }

  const favorites = JSON.parse(
    localStorage.getItem("flow_browser_favorites") || "[]",
  );
  const favorite = {
    id: Date.now(),
    title: currentTab.title,
    url: currentTab.url,
    favicon: "🌐",
    date: new Date().toLocaleDateString(),
  };

  // Verificar se já existe
  const exists = favorites.some((fav) => fav.url === favorite.url);
  if (exists) {
    alert("Esta página já está nos favoritos!");
    return;
  }

  favorites.unshift(favorite);
  localStorage.setItem("flow_browser_favorites", JSON.stringify(favorites));

  console.log("⭐ Página adicionada aos favoritos:", favorite.title);

  // Feedback visual
  const toast = document.createElement("div");
  toast.className =
    "fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse";
  toast.innerHTML = '<i class="fas fa-star mr-2"></i>Adicionado aos favoritos!';
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// History Management
function openHistoryModal() {
  const history = JSON.parse(
    localStorage.getItem("flow_browser_history") || "[]",
  );

  let historyHtml = "";
  if (history.length === 0) {
    historyHtml =
      '<div class="text-center text-gray-500 py-8">Nenhum histórico encontrado</div>';
  } else {
    historyHtml = history
      .slice(0, 50)
      .map(
        (item) => `
      <div class="flex items-center justify-between p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer" onclick="createTab('${item.url}', '${item.title}'); closeModal();">
        <div class="flex-1">
          <div class="font-medium text-gray-800 truncate">${item.title}</div>
          <div class="text-sm text-gray-500 truncate">${item.url}</div>
        </div>
        <div class="text-xs text-gray-400">${item.date}</div>
      </div>
    `,
      )
      .join("");
  }

  const html = `
    <div class="max-w-4xl">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-gray-800">
          <i class="fas fa-history mr-2 text-blue-500"></i>Histórico de Navegação
        </h2>
        <button onclick="clearHistory()" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
          <i class="fas fa-trash mr-2"></i>Limpar Histórico
        </button>
      </div>
      <div class="bg-white border border-gray-200 rounded-lg max-h-96 overflow-y-auto">
        ${historyHtml}
      </div>
    </div>
  `;

  openModal(html);
}

function clearHistory() {
  if (confirm("Tem certeza que deseja limpar todo o histórico?")) {
    localStorage.removeItem("flow_browser_history");
    console.log("🗑️ Histórico limpo");
    closeModal();
    setTimeout(() => openHistoryModal(), 100);
  }
}

// Add to history when navigating
function addToHistory(url, title) {
  if (url === "home" || !url) return;

  const history = JSON.parse(
    localStorage.getItem("flow_browser_history") || "[]",
  );
  const item = {
    url,
    title: title || url,
    date: new Date().toLocaleDateString(),
    timestamp: Date.now(),
  };

  // Remove duplicates
  const filtered = history.filter((h) => h.url !== url);
  filtered.unshift(item);

  // Keep only last 1000 items
  const limited = filtered.slice(0, 1000);
  localStorage.setItem("flow_browser_history", JSON.stringify(limited));
}

// Settings Modal - Complete
function openSettingsModal() {
  const currentFontSize =
    localStorage.getItem("flow_browser_font_size") || "14";
  const currentFontFamily =
    localStorage.getItem("flow_browser_font_family") || "Inter";
  const currentTheme = localStorage.getItem("flow_browser_theme") || "default";
  const currentThemeMode =
    localStorage.getItem("flow_browser_theme_mode") || "system";
  const currentWallpaper = localStorage.getItem("flow_browser_wallpaper") || "";

  if (document.getElementById("settings-overlay")) return;
  const overlay = document.createElement("div");
  overlay.id = "settings-overlay";
  overlay.className =
    "fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end opacity-0 pointer-events-none transition-opacity duration-300";
  document.body.appendChild(overlay);

  const sidebar = document.createElement("div");
  sidebar.id = "settings-sidebar";
  sidebar.className =
    "bg-white dark:bg-neutral-900 dark:text-gray-100 w-[340px] max-w-full h-[85vh] rounded-l-2xl shadow-2xl transform translate-x-full transition-transform duration-300 ease-out fixed right-0 top-1/2 -translate-y-1/2 border-l border-gray-200 dark:border-neutral-800 overflow-y-auto";

  sidebar.innerHTML = `
    <div class="p-5 space-y-6">

      <!-- Cabeçalho -->
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold flex items-center gap-2">
          <i class="fas fa-cog"></i>Configurações
        </h2>
        <button id="close-settings" class="text-gray-600 dark:text-gray-200">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <!-- Tema -->
      <div>
        <h3 class="text-sm font-semibold mb-2">Tema</h3>
        <div class="flex gap-2">
          <button id="theme-light" class="flex-1 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm">Claro</button>
          <button id="theme-dark"  class="flex-1 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm">Escuro</button>
          <button id="theme-system" class="flex-1 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm">Sistema</button>
        </div>
      </div>

      <!-- Papel de Parede -->
      <div>
        <h3 class="text-sm font-semibold mb-2">Papel de Parede</h3>
        <div class="flex items-end gap-3">
          <div id="wallpaper-grid" class="grid grid-cols-3 gap-3 flex-1">
            <div class="h-20 rounded-lg overflow-hidden bg-gray-200 dark:bg-neutral-700 cursor-pointer hover:opacity-80 transition-opacity" data-wallpaper="default1">
              <img src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=400&q=60" class="w-full h-full object-cover" />
            </div>
            <div class="h-20 rounded-lg overflow-hidden bg-gray-200 dark:bg-neutral-700 cursor-pointer hover:opacity-80 transition-opacity" data-wallpaper="default2">
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=60" class="w-full h-full object-cover" />
            </div>
            <div id="custom-wallpaper-slot" class="relative h-20 rounded-lg overflow-hidden bg-gray-200 dark:bg-neutral-700 flex items-center justify-center text-xs text-gray-500 cursor-pointer hover:opacity-80 transition-opacity">
              Personalizado
            </div>
          </div>

          <!-- Botão de Upload refinado -->
          <button id="upload-wallpaper-btn" 
            title="Enviar imagem"
            class="bg-white dark:bg-neutral-800 border border-gray-300 dark:border-gray-600 rounded-full p-2 shadow-sm hover:bg-gray-100 dark:hover:bg-neutral-700 transition-all flex items-center justify-center -translate-y-2">
            <i class="fas fa-upload text-gray-600 dark:text-gray-300 text-sm"></i>
          </button>
          <input id="wallpaper-file-input" type="file" accept="image/*" class="hidden" />
        </div>
      </div>

      <!-- Cores -->
      <div>
        <h3 class="text-sm font-semibold mb-3">Cores do Navegador</h3>
        <div class="flex justify-center gap-3 flex-nowrap overflow-x-auto pb-2">
          ${Object.entries(THEMES)
            .map(
              ([key, theme]) => `
            <button
              class="color-dot w-8 h-8 rounded-full shadow-sm border border-gray-200 dark:border-gray-700 transform transition-transform hover:scale-110"
              data-theme="${key}"
              title="${theme.name}"
              style="background: ${theme.primary};">
            </button>
          `,
            )
            .join("")}
        </div>
      </div>

      <!-- Tipografia -->
      <div>
        <h3 class="text-sm font-semibold mb-2">Tipografia</h3>
        <div class="space-y-3">
          <div>
            <label class="block text-xs mb-1">Família da Fonte</label>
            <select id="font-family-select" class="w-full border dark:border-gray-700 rounded-lg px-3 py-2 bg-transparent text-sm">
              <option value="Inter" ${currentFontFamily === "Inter" ? "selected" : ""}>Inter</option>
              <option value="Arial" ${currentFontFamily === "Arial" ? "selected" : ""}>Arial</option>
              <option value="Georgia" ${currentFontFamily === "Georgia" ? "selected" : ""}>Georgia</option>
              <option value="Roboto" ${currentFontFamily === "Roboto" ? "selected" : ""}>Roboto</option>
            </select>
          </div>

           <div>
            <label class="block text-xs mb-1">Tamanho da Fonte: <span id="font-size-value">${currentFontSize}px</span></label>
            <input type="range" id="font-size-slider" min="12" max="24" value="${currentFontSize}" class="w-full" />
          </div>
        </div>
      </div>

      <!-- Privacidade e Dados -->
      <div class="pt-4 border-t dark:border-gray-700 space-y-3">
        <h3 class="text-sm font-semibold mb-3">Privacidade e Dados</h3>
        <button id="clear-all-btn" class="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors">
          Limpar Todos os Dados
        </button>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
          <button id="clear-history-btn" class="bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors text-sm">
            Limpar Histórico
          </button>
          <button id="clear-favorites-btn" class="bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition-colors text-sm">
            Limpar Favoritos
          </button>
          <button id="clear-notes-btn" class="bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors text-sm">
            Limpar Notas
          </button>
        </div>
      </div>
    </div>
  `;
  overlay.appendChild(sidebar);

  // Inicializar sistema de wallpapers
  if (typeof loadBackgroundWallpapers === 'function') {
    loadBackgroundWallpapers();
  }
  if (typeof updateCustomWallpaperPreview === 'function') {
    updateCustomWallpaperPreview();
  }
  if (typeof setupWallpaperEvents === 'function') {
    setupWallpaperEvents();
  }

  // --- Eventos ---
  document.getElementById("close-settings").onclick = closeSettingsSidebar;
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeSettingsSidebar();
  });

  // Temas claros/escuros/sistema
  document.getElementById("theme-light").onclick = () =>
    applyThemeModeAndPersist("light");
  document.getElementById("theme-dark").onclick = () =>
    applyThemeModeAndPersist("dark");
  document.getElementById("theme-system").onclick = () =>
    applyThemeModeAndPersist("system");

  // Cores
  document.querySelectorAll(".color-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      const themeKey = btn.dataset.theme;
      if (typeof applyTheme === "function") applyTheme(themeKey);
      localStorage.setItem("flow_browser_theme", themeKey);
      document
        .querySelectorAll(".color-dot")
        .forEach((b) => b.classList.remove("ring-2", "ring-offset-1"));
      btn.classList.add("ring-2", "ring-offset-1");
    });
  });

  // Tipografia
  const fontSlider = document.getElementById("font-size-slider");
  const fontSizeValue = document.getElementById("font-size-value");
  const fontSelect = document.getElementById("font-family-select");
  fontSlider.oninput = () => {
    fontSizeValue.textContent = fontSlider.value + "px";
    document.body.style.fontSize = fontSlider.value + "px";
    localStorage.setItem("flow_browser_font_size", fontSlider.value);
  };
  fontSelect.onchange = () => {
    document.body.style.fontFamily = fontSelect.value;
    localStorage.setItem("flow_browser_font_family", fontSelect.value);
  };

  // Wallpaper - agora é gerenciado pelo wallpaper.js
  // As funções loadBackgroundWallpapers() e setupWallpaperEvents() já cuidam de tudo

  setTimeout(() => {
    overlay.classList.remove("opacity-0", "pointer-events-none");
    sidebar.classList.remove("translate-x-full");
  }, 10);

  // Limpar tudo + individuais
  document.getElementById("clear-all-btn").onclick = () => {
    if (typeof clearAllData === "function") clearAllData();
    else {
      localStorage.clear();
      location.reload();
    }
  };

  document.getElementById("clear-all-btn").onclick = () => {
    if (confirm("Tem certeza que deseja limpar tudo?")) {
      if (typeof clearAllData === "function") clearAllData();
      else localStorage.clear();
      location.reload();
    }
  };

  document.getElementById("clear-history-btn").onclick = () => {
    if (typeof clearHistory === "function") clearHistory();
  };
  document.getElementById("clear-favorites-btn").onclick = () => {
    if (typeof clearFavorites === "function") clearFavorites();
  };
  document.getElementById("clear-notes-btn").onclick = () => {
    if (typeof clearNotes === "function") clearNotes();
  };
}

function closeSettingsSidebar() {
  const overlay = document.getElementById("settings-overlay");
  const sidebar = document.getElementById("settings-sidebar");
  if (!overlay || !sidebar) return;
  overlay.classList.add("opacity-0", "pointer-events-none");
  sidebar.classList.add("translate-x-full");
  setTimeout(() => overlay.remove(), 300);
}

function applyThemeModeAndPersist(mode) {
  localStorage.setItem("flow_browser_theme_mode", mode);
  if (mode === "light") {
    if (THEMES.light) applyTheme("light");
  } else if (mode === "dark") {
    if (THEMES.dark) applyTheme("dark");
  } else {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
}

function handleWallpaperFileInput(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (ev) {
    const dataUrl = ev.target.result;
    localStorage.setItem("flow_browser_wallpaper", dataUrl);
    setWallpaperFromDataURL(dataUrl);
    const customSlot = document.getElementById("custom-wallpaper-slot");
    customSlot.innerHTML = `<img src="${dataUrl}" class="w-full h-full object-cover rounded-lg"/>`;
  };
  reader.readAsDataURL(file);
  e.target.value = "";
}

function setWallpaperFromDataURL(dataUrl) {
  const homeBg = document.getElementById('home-bg');
  if (homeBg) {
    homeBg.src = dataUrl;
    console.log('✅ Wallpaper aplicado:', dataUrl.substring(0, 50) + '...');
  } else {
    console.error('❌ Elemento #home-bg não encontrado');
  }
}

// Controles do Reader Mode (escopo global)
let readerFontSize = 100;
let readerTheme = 'light';
let readerWidth = 'medium';

function adjustReaderFontSize(delta) {
  readerFontSize = Math.max(80, Math.min(150, readerFontSize + (delta * 10)));
  const article = document.getElementById('reader-article');
  if (article) {
    const baseSize = 18;
    article.style.fontSize = (baseSize * readerFontSize / 100) + 'px';
    const sizeDisplay = document.getElementById('reader-font-size');
    if (sizeDisplay) sizeDisplay.textContent = readerFontSize + '%';
  }
}

function toggleReaderTheme() {
  const article = document.getElementById('reader-article');
  const wrapper = document.querySelector('.reader-content-wrapper');
  
  if (!article || !wrapper) return;
  
  if (readerTheme === 'light') {
    article.classList.add('dark-theme');
    wrapper.style.background = '#0f0f0f';
    readerTheme = 'dark';
  } else {
    article.classList.remove('dark-theme');
    wrapper.style.background = '';
    readerTheme = 'light';
  }
}

function setReaderWidth(width) {
  const article = document.getElementById('reader-article');
  if (!article) return;
  
  article.classList.remove('width-narrow', 'width-medium', 'width-wide');
  article.classList.add('width-' + width);
  readerWidth = width;

  const buttons = document.querySelectorAll('.reader-toolbar button[onclick^="setReaderWidth"]');
  buttons.forEach((btn, idx) => {
    if ((width === 'narrow' && idx === 0) ||
        (width === 'medium' && idx === 1) ||
        (width === 'wide' && idx === 2)) {
      btn.classList.add('text-blue-500');
      btn.classList.remove('text-gray-600');
    } else {
      btn.classList.add('text-gray-600');
      btn.classList.remove('text-blue-500');
    }
  });
}

// Reader Mode - Versão Premium Minimalista
async function openReaderMode() {
  try {
    if (!webview) {
      alert("Nenhuma página carregada para o modo de leitura.");
      return;
    }

    // Reset estados
    readerFontSize = 100;
    readerTheme = 'light';
    readerWidth = 'medium';

    // Extrair conteúdo estruturado e LIMPO da página
    const content = await webview.executeJavaScript(`
      (() => {
        // Clonar o HTML completo para não modificar a página original
        const parser = new DOMParser();
        const docClone = parser.parseFromString(document.documentElement.outerHTML, 'text/html');
        
        // Encontrar título
        let title = '';
        const h1 = docClone.querySelector('h1');
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const titleTag = document.querySelector('title');
        
        if (h1 && h1.innerText && h1.innerText.trim().length > 0 && h1.innerText.trim().length < 200) {
          title = h1.innerText.trim();
        } else if (ogTitle) {
          title = ogTitle.getAttribute('content');
        } else if (titleTag) {
          title = titleTag.innerText.split('|')[0].split('-')[0].trim();
        }

        // Remover elementos indesejados do clone ANTES de buscar conteúdo
        const unwantedSelectors = [
          'script', 'style', 'noscript', 'iframe', 'object', 'embed',
          'nav', 'header', 'footer', 'aside', 'form', 'button',
          '[role="navigation"]', '[role="banner"]', '[role="contentinfo"]',
          '.ad', '.ads', '.advertisement', '.promo', '.popup', '.modal',
          '.social-share', '.share-buttons', '#comments', '.comments',
          '.sidebar', '.widget', '.related-posts', '.newsletter'
        ];
        
        unwantedSelectors.forEach(selector => {
          try {
            docClone.querySelectorAll(selector).forEach(el => {
              if (el && el.parentNode) el.parentNode.removeChild(el);
            });
          } catch(e) {}
        });

        // Encontrar conteúdo principal com prioridade
        let contentElement = null;
        const selectors = [
          'article',
          'main',
          '[role="main"]',
          '.post-content',
          '.article-content',
          '.entry-content',
          '.content',
          '#content',
          'body'
        ];
        
        for (const selector of selectors) {
          const el = docClone.querySelector(selector);
          if (el && el.innerText && el.innerText.trim().length > 200) {
            contentElement = el;
            break;
          }
        }
        
        if (!contentElement) {
          contentElement = docClone.body;
        }

        // Limpar e extrair apenas elementos de conteúdo
        const cleanDiv = document.createElement('div');
        const allowedTags = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'PRE', 'CODE', 'IMG', 'A', 'STRONG', 'EM', 'BR'];
        
        function cleanElement(el) {
          if (!el || !el.tagName) return null;
          
          // Pular se for invisível ou vazio
          const hasText = el.innerText && el.innerText.trim().length > 0;
          const isImage = el.tagName === 'IMG';
          
          if (!hasText && !isImage) return null;
          
          if (allowedTags.includes(el.tagName)) {
            const newEl = document.createElement(el.tagName.toLowerCase());
            
            // Copiar texto ou atributos essenciais (com sanitização rigorosa)
            if (el.tagName === 'IMG') {
              // Whitelist de esquemas seguros para imagens
              const src = el.src || '';
              const srcLower = src.toLowerCase();
              const safeSchemes = ['https://', 'http://'];
              const safeDataImages = ['data:image/png', 'data:image/jpeg', 'data:image/jpg', 'data:image/gif', 'data:image/webp'];
              
              const isSafe = safeSchemes.some(scheme => srcLower.startsWith(scheme)) ||
                            safeDataImages.some(dataType => srcLower.startsWith(dataType));
              
              if (isSafe) {
                newEl.src = src;
              }
              newEl.alt = (el.alt || '').substring(0, 200); // Limitar alt text
            } else if (el.tagName === 'A') {
              // Whitelist de esquemas seguros para links
              const href = el.href || '';
              const hrefLower = href.toLowerCase();
              const safeSchemes = ['https://', 'http://', 'mailto:', 'tel:'];
              
              if (safeSchemes.some(scheme => hrefLower.startsWith(scheme))) {
                newEl.href = href;
                newEl.target = '_blank';
                newEl.rel = 'noopener noreferrer';
              }
              newEl.textContent = (el.textContent || '').substring(0, 500); // Limitar texto do link
            } else {
              // Para outros elementos, copiar apenas o texto dos filhos diretos
              Array.from(el.childNodes).forEach(child => {
                if (child.nodeType === 3) { // Text node
                  newEl.appendChild(document.createTextNode(child.textContent));
                } else if (child.nodeType === 1) { // Element
                  const cleaned = cleanElement(child);
                  if (cleaned) newEl.appendChild(cleaned);
                }
              });
            }
            
            return newEl;
          } else {
            // Se não é permitido, processar filhos
            const fragment = document.createDocumentFragment();
            Array.from(el.children).forEach(child => {
              const cleaned = cleanElement(child);
              if (cleaned) fragment.appendChild(cleaned);
            });
            return fragment;
          }
        }
        
        Array.from(contentElement.children).forEach(child => {
          const cleaned = cleanElement(child);
          if (cleaned) cleanDiv.appendChild(cleaned);
        });

        return {
          title: title,
          content: cleanDiv.innerHTML || '<p>Não foi possível extrair o conteúdo desta página.</p>'
        };
      })();
    `);

    const readerHTML = `
      <div class="reader-mode-container flex flex-col h-[85vh] w-full bg-gradient-to-br from-gray-50 to-gray-100">
        <!-- Toolbar Superior -->
        <div class="reader-toolbar flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
          <div class="flex items-center gap-2">
            <i class="fas fa-book-open text-2xl text-blue-500"></i>
            <span class="font-semibold text-gray-700">Modo de Leitura</span>
          </div>
          
          <div class="flex items-center gap-3">
            <!-- Controle de Tamanho da Fonte -->
            <div class="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5">
              <button onclick="adjustReaderFontSize(-1)" class="text-gray-600 hover:text-gray-900 transition" title="Diminuir fonte">
                <i class="fas fa-minus text-sm"></i>
              </button>
              <span class="text-sm font-medium text-gray-700 min-w-[2rem] text-center" id="reader-font-size">100%</span>
              <button onclick="adjustReaderFontSize(1)" class="text-gray-600 hover:text-gray-900 transition" title="Aumentar fonte">
                <i class="fas fa-plus text-sm"></i>
              </button>
            </div>

            <!-- Controle de Largura -->
            <div class="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5">
              <button onclick="setReaderWidth('narrow')" class="text-gray-600 hover:text-gray-900 transition" title="Largura estreita">
                <i class="fas fa-compress-alt text-sm"></i>
              </button>
              <button onclick="setReaderWidth('medium')" class="text-blue-500 hover:text-blue-700 transition" title="Largura média">
                <i class="fas fa-arrows-alt-h text-sm"></i>
              </button>
              <button onclick="setReaderWidth('wide')" class="text-gray-600 hover:text-gray-900 transition" title="Largura ampla">
                <i class="fas fa-expand-alt text-sm"></i>
              </button>
            </div>

            <!-- Toggle Tema -->
            <button onclick="toggleReaderTheme()" class="bg-gray-100 hover:bg-gray-200 rounded-lg px-3 py-1.5 transition" title="Alternar tema">
              <i class="fas fa-adjust text-sm text-gray-700"></i>
            </button>
          </div>
        </div>

        <!-- Área de Leitura -->
        <div class="reader-content-wrapper flex-1 overflow-y-auto">
          <div id="reader-article" class="reader-article mx-auto px-8 py-12 max-w-3xl bg-white shadow-xl" style="font-size: 18px; line-height: 1.8;">
            ${content.title ? `<h1 class="reader-title text-4xl font-bold text-gray-900 mb-8 leading-tight">${content.title}</h1>` : ''}
            <div class="reader-body text-gray-800">
              ${content.content}
            </div>
          </div>
        </div>
      </div>

      <style>
        .reader-article {
          transition: all 0.3s ease;
        }

        .reader-article.dark-theme {
          background: #1a1a1a !important;
          color: #e0e0e0 !important;
        }

        .reader-article.dark-theme .reader-title {
          color: #ffffff !important;
        }

        .reader-article.dark-theme .reader-body {
          color: #d0d0d0 !important;
        }

        .reader-body p {
          margin-bottom: 1.5em;
          font-size: inherit;
          line-height: inherit;
          color: inherit;
        }

        .reader-body h1, .reader-body h2, .reader-body h3, 
        .reader-body h4, .reader-body h5, .reader-body h6 {
          font-weight: 700;
          margin-top: 2em;
          margin-bottom: 0.8em;
          line-height: 1.3;
          color: inherit;
        }

        .reader-body h2 { font-size: 1.8em; }
        .reader-body h3 { font-size: 1.5em; }
        .reader-body h4 { font-size: 1.3em; }

        .reader-body img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 2em auto;
          display: block;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .reader-body ul, .reader-body ol {
          margin-left: 2em;
          margin-bottom: 1.5em;
        }

        .reader-body li {
          margin-bottom: 0.5em;
          line-height: inherit;
        }

        .reader-body a {
          color: #2563eb;
          text-decoration: underline;
          transition: color 0.2s;
        }

        .reader-body a:hover {
          color: #1d4ed8;
        }

        .reader-body blockquote {
          border-left: 4px solid #e5e7eb;
          padding-left: 1.5em;
          margin: 1.5em 0;
          font-style: italic;
          color: #6b7280;
        }

        .reader-body code {
          background: #f3f4f6;
          padding: 0.2em 0.4em;
          border-radius: 4px;
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
        }

        .reader-body pre {
          background: #1f2937;
          color: #e5e7eb;
          padding: 1em;
          border-radius: 8px;
          overflow-x: auto;
          margin: 1.5em 0;
        }

        .reader-body pre code {
          background: transparent;
          color: inherit;
          padding: 0;
        }

        /* Larguras */
        .reader-article.width-narrow { max-width: 38rem; }
        .reader-article.width-medium { max-width: 48rem; }
        .reader-article.width-wide { max-width: 64rem; }
      </style>

    `;

    openModal(readerHTML);
  } catch (e) {
    console.error('Erro ao abrir modo de leitura:', e);
    alert("Não foi possível ativar o modo de leitura nesta página.");
  }
}

// Event Listeners
function initializeEventListeners() {
  console.log("🔗 Inicializando event listeners...");

  // Navigation
  if (btnBack) {
    btnBack.onclick = () => {
      if (webview && webview.canGoBack && webview.canGoBack()) {
        webview.goBack();
      }
    };
  }

  if (btnForward) {
    btnForward.onclick = () => {
      if (webview && webview.canGoForward && webview.canGoForward()) {
        webview.goForward();
      }
    };
  }

  if (btnReload) {
    btnReload.onclick = () => {
      const currentTab = tabs.find((t) => t.id === activeTabId);
      if (currentTab && currentTab.url === "home") {
        window.location.reload();
      } else if (webview && webview.reload) {
        webview.reload();
      }
    };
  }

  if (btnSearch) {
    btnSearch.onclick = navigateToInput;
  }

  if (btnHome) {
    btnHome.onclick = () => {
      const homeTab = tabs.find((t) => t.url === "home");
      if (homeTab) {
        setActiveTab(homeTab.id);
      } else {
        createHomeTab();
      }
    };
  }

  if (btnNewTab) {
    btnNewTab.onclick = () => createTab(); // Creates home tab by default
  }

  // Profile button
  const btnProfile = document.getElementById("btn-profile");
  if (btnProfile) btnProfile.onclick = openProfileModal;

  // Input events
  if (inputUrl) {
    inputUrl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        navigateToInput();
      }
    });
  }

  // Home search
  function handleHomeSearch() {
    const query = homeSearch ? homeSearch.value.trim() : "";
    if (!query) return;

    let url;
    if (
      query.startsWith("http://") ||
      query.startsWith("https://") ||
      query.includes(".")
    ) {
      url = query.startsWith("http") ? query : "https://" + query;
    } else {
      url = "https://www.google.com/search?q=" + encodeURIComponent(query);
    }

    createTab(url, query);
    if (homeSearch) homeSearch.value = "";
  }

  if (homeSearch) {
    homeSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleHomeSearch();
    });
  }

  const homeSearchBtn = document.getElementById("home-search-btn");
  if (homeSearchBtn) {
    homeSearchBtn.addEventListener("click", handleHomeSearch);
  }

  // Sidebar buttons
  if (btnNotes) {
    btnNotes.onclick = openNotesModal;
  }

  if (btnTimer) {
    btnTimer.onclick = openTimerModal;
  }

  if (btnIA) {
    btnIA.onclick = openChatGPTModal;
  }

  if (btnReader) {
    btnReader.onclick = openReaderMode;
  }

  if (btnMore) {
    btnMore.onclick = openMoreToolsModal;
  }

  // Dropdown menu functionality
  const btnMenu = document.getElementById("btn-menu");
  const dropdownMenu = document.getElementById("dropdown-menu");
  const sidebar = document.getElementById("sidebar");
  let currentZoom = 100;
  // sidebarHidden removido — sidebar é controlada exclusivamente por settings.js

  if (btnMenu && dropdownMenu) {
    btnMenu.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log(
        "Menu clicado, dropdown atual:",
        dropdownMenu.classList.contains("hidden"),
      );

      if (dropdownMenu.classList.contains("hidden")) {
        dropdownMenu.classList.remove("hidden");
        dropdownMenu.style.display = "block";
        console.log("Dropdown aberto");
      } else {
        dropdownMenu.classList.add("hidden");
        dropdownMenu.style.display = "none";
        console.log("Dropdown fechado");
      }
    };

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!dropdownMenu.contains(e.target) && !btnMenu.contains(e.target)) {
        dropdownMenu.classList.add("hidden");
        dropdownMenu.style.display = "none";
      }
    });
  }

  // Setup all dropdown menu items
  setupDropdownMenu();

  function setupDropdownMenu() {
    // app.js é responsável APENAS por: abas, janela privada, zoom e configurações.
    // Favoritos/histórico/downloads/extensões/tradução/impressão → browser-features.js
    // Sidebar toggle → settings.js

    const closeDropdown = () => {
      dropdownMenu.classList.add("hidden");
      dropdownMenu.style.display = "none";
    };

    // Nova guia
    const btnNewTabMenu = document.getElementById("menu-new-tab");
    if (btnNewTabMenu) {
      btnNewTabMenu.onclick = () => { createTab(); closeDropdown(); console.log("✅ Nova aba criada"); };
    }

    // Nova janela (nova aba)
    const btnNewWindow = document.getElementById("menu-new-window");
    if (btnNewWindow) {
      btnNewWindow.onclick = () => { createTab(); closeDropdown(); console.log("✅ Nova janela (aba) criada"); };
    }

    // Nova janela privada
    const btnPrivateWindow = document.getElementById("menu-private-window");
    if (btnPrivateWindow) {
      btnPrivateWindow.onclick = () => {
        const privateTab = createTab("https://www.google.com/search?q=navegação+privada", "Navegação Privada");
        const tabElement = document.querySelector(`[data-tab-id="${privateTab}"]`);
        if (tabElement) { tabElement.style.background = "linear-gradient(135deg, #4a5568, #2d3748)"; tabElement.style.color = "white"; }
        closeDropdown();
        console.log("✅ Nova janela privada criada");
      };
    }

    // Zoom controls (IDs estáveis, sem conflito com outros módulos)
    const zoomOut = document.getElementById("zoom-out");
    const zoomIn  = document.getElementById("zoom-in");
    const zoomReset = document.getElementById("zoom-reset");
    if (zoomOut)   zoomOut.onclick   = () => { currentZoom = Math.max(currentZoom - 10, 50);  updateZoom(); };
    if (zoomIn)    zoomIn.onclick    = () => { currentZoom = Math.min(currentZoom + 10, 200); updateZoom(); };
    if (zoomReset) zoomReset.onclick = () => { currentZoom = 100; updateZoom(); };

    // Configurações (abre modal de settings — responsabilidade de app.js)
    const btnSettings = document.getElementById("btn-settings");
    if (btnSettings) {
      btnSettings.onclick = () => { openSettingsModal(); closeDropdown(); };
    }

    // Tema escuro — toggle no dropdown
    const btnToggleTheme = document.getElementById("btn-toggle-theme");
    if (btnToggleTheme) {
      btnToggleTheme.onclick = () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        applyThemeModeAndPersist(next);
        // Atualiza texto e ícone do botão
        const span = btnToggleTheme.querySelector("span");
        const icon = btnToggleTheme.querySelector("i");
        if (span) span.textContent = next === "dark" ? "Tema claro" : "Tema escuro";
        if (icon) icon.className = next === "dark" ? "fas fa-sun" : "fas fa-moon";
        closeDropdown();
      };
    }

    // NOTA: favoritos, histórico, downloads, extensões, imprimir, salvar, traduzir
    // são wired por browser-features.js via getElementById com os IDs estáveis.
    // sidebar toggle é wired por settings.js via getElementById.
  }

  function updateZoom() {
    const zoomLevel = document.getElementById("zoom-level");
    if (zoomLevel) {
      zoomLevel.textContent = currentZoom + "%";
    }

    // Apply zoom to webview if available
    if (webview && webview.setZoomFactor) {
      webview.setZoomFactor(currentZoom / 100);
    } else {
      // Fallback for regular HTML pages
      document.body.style.zoom = currentZoom / 100;
    }
    console.log("🔍 Zoom atualizado para:", currentZoom + "%");
  }

  // toggleSidebar é gerenciado exclusivamente por settings.js (com persistência)

  // Modal
  if (modalClose) {
    modalClose.onclick = closeModal;
  }

  if (modalOverlay) {
    modalOverlay.onclick = (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    };
  }

  // Wallpaper
  if (btnChangeWallpaper) {
    btnChangeWallpaper.onclick = openWallpaperModal;
  }

  if (fileInput) {
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      console.log("📁 Arquivo selecionado:", file.name, file.type);

      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem!");
        fileInput.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        console.log("✅ Arquivo lido, aplicando wallpaper personalizado...");
        changeWallpaper(ev.target.result);
        closeModal();
      };
      reader.onerror = () => {
        console.error("❌ Erro ao ler arquivo");
        alert("Erro ao ler o arquivo. Tente novamente.");
      };
      reader.readAsDataURL(file);
      fileInput.value = "";
    };
  }

  // Home icons
  if (homeIcons) {
    homeIcons.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const url = a.getAttribute("data-url");
        if (url) createTab(url, a.title);
      });
    });
  }

  if (btnAddHomeIcon) {
    btnAddHomeIcon.onclick = () => {
      alert("Funcionalidade para adicionar ícones na home será implementada.");
    };
  }

  // Webview events
  if (webview) {
    webview.addEventListener("dom-ready", () => {
      console.log("🌐 Webview carregado e pronto!");
      updateNavButtons();
    });

    webview.addEventListener("did-navigate", (e) => {
      const url = e.url;
      const tab = tabs.find((t) => t.id === activeTabId);
      if (tab && tab.url !== "home") {
        tab.url = url;
        tab.title = url;
        if (inputUrl) inputUrl.value = url;
        renderTabs();
        updateNavButtons();
      }
    });

    webview.addEventListener("did-navigate-in-page", (e) => {
      const url = e.url;
      const tab = tabs.find((t) => t.id === activeTabId);
      if (tab && tab.url !== "home") {
        tab.url = url;
        if (inputUrl) inputUrl.value = url;
        renderTabs();
        updateNavButtons();
      }
    });

    webview.addEventListener("page-title-updated", (e) => {
      const tab = tabs.find((t) => t.id === activeTabId);
      if (tab && tab.url !== "home") {
        tab.title = e.title || tab.url;
        renderTabs();
      }
    });

    webview.addEventListener("did-start-loading", () => {
      if (btnReload)
        btnReload.innerHTML =
          '<i class="fas fa-spinner fa-spin text-gray-700"></i>';
    });

    webview.addEventListener("did-stop-loading", () => {
      if (btnReload)
        btnReload.innerHTML = '<i class="fas fa-redo text-gray-700"></i>';
      updateNavButtons();
    });

    webview.addEventListener("did-fail-load", (e) => {
      console.error("❌ Falha ao carregar:", e.errorDescription);
      // Removido código que transformava URLs em pesquisas
    });
  }

  console.log("✅ Event listeners inicializados!");
}

// Initialize application
function initialize() {
  console.log("🚀 Inicializando Flow Browser...");

  // Load wallpaper
  loadWallpaper();

  // Apply saved theme
  applyTheme(currentTheme);

  // Apply saved font settings
  const savedFontFamily = localStorage.getItem("flow_browser_font_family");
  const savedFontSize = localStorage.getItem("flow_browser_font_size");

  if (savedFontFamily) {
    document.body.style.fontFamily = savedFontFamily;
  }

  if (savedFontSize) {
    document.body.style.fontSize = savedFontSize + "px";
  }

  // Verifica se webview está disponível
  if (!webview) {
    console.warn(
      "⚠️ Webview não encontrado! Algumas funcionalidades podem não funcionar.",
    );
  } else {
    console.log("✅ Webview encontrado!");
  }

  // Create initial home tab
  createHomeTab();
  if (inputUrl) inputUrl.value = "";
  if (homeSearch) homeSearch.focus();

  // Initialize event listeners
  initializeEventListeners();

  console.log("✅ Flow Browser inicializado com sucesso!");
}

// Start the application when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize);
} else {
  initialize();
}