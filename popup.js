// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * popup.js – NightClick v1.0.0
 * Logica del popup con supporto i18n dinamico da _locales, persistenza
 * Promise-safe su Chrome/Firefox e reset delle preferenze locali.
 */

'use strict';

const api = (typeof browser !== 'undefined' && browser.runtime) ? browser : chrome;
const storage = globalThis.ncStorage;

const $ = (id) => document.getElementById(id);

const SUPPORTED_LOCALES = ['en', 'it', 'es', 'fr', 'de', 'ru'];

const DEFAULT_PREFS = {
  uiLanguage: 'auto',
  darkMode: true,
  enableRightClick: false,
  skipIntro: true,
  autoNext: true
};

const TOGGLES = [
  { id: 'darkMode', default: true },
  { id: 'enableRightClick', default: false },
  { id: 'skipIntro', default: true },
  { id: 'autoNext', default: true }
];

const localeCache = {};
let currentLang = 'auto';
let currentDict = {};
let resetTimer = null;

function resolveLocale(pref) {
  if (pref && pref !== 'auto' && SUPPORTED_LOCALES.includes(pref)) {
    return pref;
  }
  const sys = (navigator.language || 'en').toLowerCase().slice(0, 2);
  return SUPPORTED_LOCALES.includes(sys) ? sys : 'en';
}

async function loadLocaleDictionary(localeCode) {
  if (localeCache[localeCode]) {
    return localeCache[localeCode];
  }

  try {
    const url = api.runtime.getURL(`_locales/${localeCode}/messages.json`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.json();
    const flat = {};
    for (const key of Object.keys(raw)) {
      if (raw[key] && typeof raw[key].message === 'string') {
        flat[key] = raw[key].message;
      }
    }
    localeCache[localeCode] = flat;
    return flat;
  } catch (_) {
    if (localeCode !== 'en') {
      return loadLocaleDictionary('en');
    }
    return {};
  }
}

function getMessage(dict, key) {
  if (dict && dict[key]) return dict[key];
  if (api && api.i18n && typeof api.i18n.getMessage === 'function') {
    const msg = api.i18n.getMessage(key);
    if (msg) return msg;
  }
  return '';
}

async function applyTranslations(langKey) {
  const effective = resolveLocale(langKey);
  document.documentElement.lang = effective;

  const dict = await loadLocaleDictionary(effective);
  currentDict = dict;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    const msg = getMessage(dict, k);
    if (msg) el.textContent = msg;
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const k = el.getAttribute('data-i18n-title');
    const msg = getMessage(dict, k);
    if (msg) {
      el.setAttribute('title', msg);
      el.setAttribute('aria-label', msg);
    }
  });
}

function setVersionBadges() {
  try {
    const manifest = api && api.runtime && typeof api.runtime.getManifest === 'function'
      ? api.runtime.getManifest()
      : null;
    const version = (manifest && manifest.version) ? manifest.version : '1.0.0';
    const badge = $('versionBadge');
    const pill = $('versionPill');
    if (badge) badge.textContent = `v${version}`;
    if (pill) pill.textContent = `NightClick ${version}`;
  } catch (_) {}
}

// ── Gestione viste Main / Settings ─────────────────────────────────────────
function setView(isSettings) {
  const main = $('main');
  const settingsPanel = $('settingsPanel');
  const settingsBtn = $('settingsBtn');
  const homeBtn = $('homeBtn');

  if (settingsPanel) settingsPanel.hidden = !isSettings;
  if (main) main.hidden = isSettings;
  if (settingsBtn) settingsBtn.hidden = isSettings;
  if (homeBtn) homeBtn.hidden = !isSettings;
}

function syncUIWithPrefs(items) {
  currentLang = items.uiLanguage || 'auto';
  const langSelect = $('langSelect');
  if (langSelect) langSelect.value = currentLang;

  TOGGLES.forEach((t) => {
    const el = $(t.id);
    if (el) {
      el.checked = (items[t.id] !== undefined) ? !!items[t.id] : t.default;
    }
  });

  return applyTranslations(currentLang);
}

// ── Inizializzazione ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const settingsBtn = $('settingsBtn');
  const homeBtn = $('homeBtn');
  const coffeeBtn = $('coffeeBtn');
  const langSelect = $('langSelect');
  const resetBtn = $('resetBtn');

  setVersionBadges();

  if (settingsBtn) settingsBtn.addEventListener('click', () => setView(true));
  if (homeBtn) homeBtn.addEventListener('click', () => setView(false));
  if (coffeeBtn) {
    coffeeBtn.addEventListener('click', () => {
      if (api && api.tabs && typeof api.tabs.create === 'function') {
        api.tabs.create({ url: 'https://ko-fi.com/d4ruerk1' });
      }
    });
  }

  // Bind listener sui toggle
  TOGGLES.forEach((t) => {
    const el = $(t.id);
    if (el) {
      el.addEventListener('change', () => {
        if (storage) {
          storage.set({ [t.id]: el.checked }).catch(() => {});
        }
      });
    }
  });

  // Cambio lingua
  if (langSelect) {
    langSelect.addEventListener('change', () => {
      currentLang = langSelect.value;
      if (storage) {
        storage.set({ uiLanguage: currentLang }).catch(() => {});
      }
      applyTranslations(currentLang);
    });
  }

  // Ripristino preferenze locali
  if (resetBtn) {
    resetBtn.addEventListener('click', async () => {
      try {
        if (storage) {
          await storage.remove(Object.keys(DEFAULT_PREFS));
          await storage.set(DEFAULT_PREFS);
        }
        await syncUIWithPrefs(DEFAULT_PREFS);
        const doneMsg = getMessage(currentDict, 'resetDone') || 'Restored!';
        resetBtn.textContent = doneMsg;
        resetBtn.classList.add('is-done');
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          resetBtn.classList.remove('is-done');
          resetBtn.textContent = getMessage(currentDict, 'resetBtn') || 'Reset';
        }, 1500);
      } catch (_) {}
    });
  }

  // Caricamento iniziale impostazioni
  if (storage) {
    storage.get(DEFAULT_PREFS)
      .then((items) => syncUIWithPrefs(items || DEFAULT_PREFS))
      .catch(() => syncUIWithPrefs(DEFAULT_PREFS));
  } else {
    syncUIWithPrefs(DEFAULT_PREFS);
  }
});
