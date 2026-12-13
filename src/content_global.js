/*
 * content_global.js – NightClick v1.0.0
 * Gestione globale di:
 * 1. Smart Dark Mode (Modalità Notte Intelligente di precisione)
 * 2. Safe Right-Click & Selection Unlocker (Sblocco non distruttivo del click destro)
 *
 * Realizzato nello stile d4ruerk1: performante, non invasivo, privacy-first.
 */

(() => {
  'use strict';

  // API polyfill
  const api = (typeof browser !== 'undefined' && browser.runtime) ? browser : chrome;
  if (!api || !api.storage) return;

  const NC_STYLE_ID = 'nc-global-styles';

  let currentSettings = {
    darkMode: true,
    enableRightClick: false
  };

  /* -------------------------------------------------------------------------- */
  /*                             STILI CSS GLOBALI                              */
  /* -------------------------------------------------------------------------- */

  function injectGlobalCSS() {
    if (document.getElementById(NC_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = NC_STYLE_ID;
    style.textContent = `
      /* --- NightClick Scrollbars (Dark OLED) --- */
      html[data-nc-dark] {
        color-scheme: dark !important;
      }
      html[data-nc-dark]::-webkit-scrollbar {
        width: 10px !important;
        height: 10px !important;
      }
      html[data-nc-dark]::-webkit-scrollbar-track {
        background: #131217 !important;
      }
      html[data-nc-dark]::-webkit-scrollbar-thumb {
        background: #272630 !important;
        border-radius: 6px !important;
        border: 2px solid #131217 !important;
      }
      html[data-nc-dark]::-webkit-scrollbar-thumb:hover {
        background: #353442 !important;
      }

      /* --- NightClick Smart Dark Mode (Custom Inversion) --- */
      html[data-nc-dark="custom"] {
        filter: invert(0.92) hue-rotate(180deg) brightness(0.96) contrast(0.94) !important;
        background-color: #131217 !important;
        color-scheme: dark !important;
        transition: filter 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease;
      }

      /* Protezione multimediale avanzata: preserva fedelmente immagini, video, canvas e banner */
      html[data-nc-dark="custom"] img,
      html[data-nc-dark="custom"] video,
      html[data-nc-dark="custom"] canvas,
      html[data-nc-dark="custom"] picture,
      html[data-nc-dark="custom"] iframe,
      html[data-nc-dark="custom"] embed,
      html[data-nc-dark="custom"] object,
      html[data-nc-dark="custom"] [style*="background-image"] {
        filter: invert(1.08) hue-rotate(180deg) !important;
      }

      /* Non invertire due volte gli elementi nidificati */
      html[data-nc-dark="custom"] img img,
      html[data-nc-dark="custom"] video video,
      html[data-nc-dark="custom"] [style*="background-image"] img,
      html[data-nc-dark="custom"] [style*="background-image"] video {
        filter: none !important;
      }

      /* Preserva gli emoji nativi colorati */
      html[data-nc-dark="custom"] img.emoji,
      html[data-nc-dark="custom"] span.emoji {
        filter: none !important;
      }

      /* Form controls scuri armonizzati */
      html[data-nc-dark="custom"] input,
      html[data-nc-dark="custom"] textarea,
      html[data-nc-dark="custom"] select {
        color-scheme: dark !important;
      }

      /* --- NightClick Right-Click & Selection Unlocker --- */
      html[data-nc-rightclick="true"],
      html[data-nc-rightclick="true"] * {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
        pointer-events: auto !important;
      }
    `;

    const target = document.documentElement || document.head;
    if (target) {
      target.appendChild(style);
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        (document.documentElement || document.head).appendChild(style);
      }, { once: true });
    }
  }

  /* -------------------------------------------------------------------------- */
  /*                         SMART DARK MODE ENGINE                             */
  /* -------------------------------------------------------------------------- */

  function parseLuminance(colorStr) {
    if (!colorStr || colorStr === 'transparent' || colorStr === 'rgba(0, 0, 0, 0)') {
      return null;
    }
    const match = colorStr.match(/\d+(\.\d+)?/g);
    if (!match || match.length < 3) return null;
    const r = Number(match[0]);
    const g = Number(match[1]);
    const b = Number(match[2]);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }

  function detectNativeDarkMode() {
    const docEl = document.documentElement;
    const body = document.body;
    if (!docEl) return false;

    // 1. Meta tag color-scheme esplicito
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme && metaScheme.content && metaScheme.content.includes('dark')) {
      return true;
    }

    // 2. Controllo attributi comuni di tema scuro (GitHub, Bootstrap 5.3+, DaisyUI, Tailwind)
    const darkAttrs = ['data-theme', 'data-color-mode', 'data-bs-theme', 'theme', 'color-mode'];
    const darkValues = ['dark', 'dim', 'night', 'black'];

    for (const el of [docEl, body]) {
      if (!el) continue;
      for (const attr of darkAttrs) {
        const val = (el.getAttribute(attr) || '').toLowerCase();
        if (darkValues.some((d) => val.includes(d))) {
          return true;
        }
      }
    }

    // 3. Controllo classi CSS comuni di tema scuro
    const darkClasses = [
      'dark',
      'dark-theme',
      'theme-dark',
      'night-mode',
      'night',
      'theme--dark',
      'theme-black',
      'vscode-dark'
    ];
    for (const cls of darkClasses) {
      if (docEl.classList.contains(cls) || (body && body.classList.contains(cls))) {
        return true;
      }
    }

    // 4. Controllo media query CSS prefers-color-scheme nelle regole caricate
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        const sheets = document.styleSheets;
        for (let i = 0; i < Math.min(sheets.length, 12); i++) {
          try {
            const rules = sheets[i].cssRules || sheets[i].rules;
            if (rules) {
              for (let j = 0; j < Math.min(rules.length, 30); j++) {
                if (rules[j].media && rules[j].media.mediaText.includes('prefers-color-scheme: dark')) {
                  return true;
                }
              }
            }
          } catch (_) {}
        }
      }
    } catch (_) {}

    // 5. Analisi del colore di sfondo effettivo computato (html, body, #root, #__next, #app, main)
    const candidates = [docEl, body];
    const spaRoots = ['#root', '#__next', '#app', 'main'];
    for (const sel of spaRoots) {
      const el = document.querySelector(sel);
      if (el) candidates.push(el);
    }

    for (const el of candidates) {
      if (!el) continue;
      const bg = window.getComputedStyle(el).backgroundColor;
      const lum = parseLuminance(bg);
      if (lum !== null && lum < 0.35) {
        return true;
      }
    }

    return false;
  }

  function applyDarkMode(enabled) {
    const docEl = document.documentElement;
    if (!docEl) return;

    if (!enabled) {
      docEl.removeAttribute('data-nc-dark');
      return;
    }

    injectGlobalCSS();

    if (detectNativeDarkMode()) {
      docEl.setAttribute('data-nc-dark', 'native');
      docEl.style.setProperty('color-scheme', 'dark');
    } else {
      docEl.setAttribute('data-nc-dark', 'custom');
      docEl.style.setProperty('color-scheme', 'dark');
    }
  }

  /* -------------------------------------------------------------------------- */
  /*                  SAFE RIGHT-CLICK & SELECTION UNLOCKER                     */
  /* -------------------------------------------------------------------------- */

  function handleContextMenu(e) {
    if (!currentSettings.enableRightClick) return;
    if (e.shiftKey) return;

    e.stopImmediatePropagation();

    // Rimuovi handler inline e attributi di blocco sull'albero degli elementi
    let node = e.target;
    while (node && node !== document) {
      if (node.oncontextmenu) {
        try { node.oncontextmenu = null; } catch (_) {}
      }
      if (node.removeAttribute) {
        try {
          node.removeAttribute('oncontextmenu');
          node.removeAttribute('onselectstart');
          node.removeAttribute('ondragstart');
        } catch (_) {}
      }
      node = node.parentNode;
    }
  }

  function handleSelectStart(e) {
    if (!currentSettings.enableRightClick) return;
    e.stopImmediatePropagation();
  }

  function handleCopy(e) {
    if (!currentSettings.enableRightClick) return;
    e.stopImmediatePropagation();
  }

  function handleCut(e) {
    if (!currentSettings.enableRightClick) return;
    e.stopImmediatePropagation();
  }

  function handleDragStart(e) {
    if (!currentSettings.enableRightClick) return;
    e.stopImmediatePropagation();
  }

  function applyRightClickUnlocker(enabled) {
    const docEl = document.documentElement;
    if (!docEl) return;

    if (enabled) {
      injectGlobalCSS();
      docEl.setAttribute('data-nc-rightclick', 'true');
      window.addEventListener('contextmenu', handleContextMenu, true);
      window.addEventListener('selectstart', handleSelectStart, true);
      window.addEventListener('copy', handleCopy, true);
      window.addEventListener('cut', handleCut, true);
      window.addEventListener('dragstart', handleDragStart, true);
    } else {
      docEl.removeAttribute('data-nc-rightclick');
      window.removeEventListener('contextmenu', handleContextMenu, true);
      window.removeEventListener('selectstart', handleSelectStart, true);
      window.removeEventListener('copy', handleCopy, true);
      window.removeEventListener('cut', handleCut, true);
      window.removeEventListener('dragstart', handleDragStart, true);
    }
  }

  /* -------------------------------------------------------------------------- */
  /*                        INIZIALIZZAZIONE E SINCRONIZZAZIONE                 */
  /* -------------------------------------------------------------------------- */

  function syncAll() {
    applyDarkMode(currentSettings.darkMode);
    applyRightClickUnlocker(currentSettings.enableRightClick);
  }

  // Lettura preferenze iniziali
  api.storage.local.get({
    darkMode: true,
    enableRightClick: false
  }, (items) => {
    if (items) {
      currentSettings.darkMode = !!items.darkMode;
      currentSettings.enableRightClick = !!items.enableRightClick;
    }
    syncAll();
  });

  // Reattività istantanea ai cambiamenti nelle opzioni
  if (api.storage.onChanged) {
    api.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes.darkMode !== undefined) {
        currentSettings.darkMode = !!changes.darkMode.newValue;
        applyDarkMode(currentSettings.darkMode);
      }
      if (changes.enableRightClick !== undefined) {
        currentSettings.enableRightClick = !!changes.enableRightClick.newValue;
        applyRightClickUnlocker(currentSettings.enableRightClick);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (currentSettings.darkMode) applyDarkMode(true);
    }, { once: true });
  }

  window.addEventListener('load', () => {
    if (currentSettings.darkMode) applyDarkMode(true);
  }, { once: true });

  // Observer per Single Page Applications (SPA)
  let observerTimer = null;
  const themeObserver = new MutationObserver(() => {
    if (!currentSettings.darkMode) return;
    if (observerTimer) clearTimeout(observerTimer);
    observerTimer = setTimeout(() => {
      applyDarkMode(true);
    }, 120);
  });

  const setupObserver = () => {
    const docEl = document.documentElement;
    if (docEl) {
      themeObserver.observe(docEl, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-color-mode', 'data-bs-theme', 'theme']
      });
    }
    if (document.body) {
      themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-color-mode', 'data-bs-theme', 'theme']
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupObserver, { once: true });
  } else {
    setupObserver();
  }

})();
