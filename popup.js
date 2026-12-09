/*
 * popup.js – NightClick v1.0.0
 * Gestisce l'interfaccia utente in stile d4ruerk1:
 * - Cambio vista Main / Settings
 * - Sincronizzazione preferenze con chrome.storage.local
 * - Traduzione dinamica e selettore lingua istantaneo
 */

'use strict';

const api = (typeof browser !== 'undefined' && browser.runtime) ? browser : chrome;
const $ = (id) => document.getElementById(id);

// ── Dizionari i18n ─────────────────────────────────────────────────────────
const DICTIONARIES = {
  it: {
    extName: 'NightClick',
    darkModeTitle: 'Dark Mode Intelligente',
    darkModeDesc: 'Rileva e attiva la dark mode nativa, oppure applica il tema scuro sui siti che non lo supportano',
    rightClickTitle: 'Sblocca Click Destro',
    rightClickDesc: 'Consente il click destro, la selezione e la copia sui siti che li disattivano',
    streamingTitle: 'Streaming Auto-Skip',
    skipIntroTitle: 'Salta intro / recap',
    skipIntroDesc: 'Salta sigla, intro, recap e crediti su Netflix, Prime Video, Disney+, ecc.',
    autoNextTitle: 'Episodio successivo auto',
    autoNextDesc: 'Avanza automaticamente all\'episodio successivo',
    settingsTitle: 'Impostazioni',
    settingLanguage: 'Lingua',
    settingLanguageDesc: 'Scegli la lingua dell\'interfaccia',
    homeTitle: 'Schermata principale',
    supportBtn: 'Supporta su Ko-fi',
    legalNotice: 'Conforme a GDPR (UE 2016/679) e D.Lgs. 196/2003 (Italia). Zero raccolta dati, 100% elaborazione locale.',
    authorLabel: 'Autore'
  },
  en: {
    extName: 'NightClick',
    darkModeTitle: 'Smart Dark Mode',
    darkModeDesc: 'Activates native dark mode if supported, or generates comfortable dark styling for light-only sites',
    rightClickTitle: 'Unlock Right-Click',
    rightClickDesc: 'Restores context menu, text selection and copying on sites that block them',
    streamingTitle: 'Streaming Auto-Skip',
    skipIntroTitle: 'Skip intro / recap',
    skipIntroDesc: 'Skips intros, recaps and credits on Netflix, Prime Video, Disney+, etc.',
    autoNextTitle: 'Auto next episode',
    autoNextDesc: 'Automatically advances to the next episode',
    settingsTitle: 'Settings',
    settingLanguage: 'Language',
    settingLanguageDesc: 'Choose UI display language',
    homeTitle: 'Main screen',
    supportBtn: 'Support on Ko-fi',
    legalNotice: 'GDPR (EU 2016/679) compliant. Zero data collection, 100% on-device processing.',
    authorLabel: 'Author'
  },
  es: {
    extName: 'NightClick',
    darkModeTitle: 'Modo Oscuro Inteligente',
    darkModeDesc: 'Activa el modo oscuro nativo o aplica estilo oscuro para sitios solo claros',
    rightClickTitle: 'Desbloquear Clic Derecho',
    rightClickDesc: 'Restaura el menú contextual, selección y copia en sitios que los bloquean',
    streamingTitle: 'Auto-Skip de Streaming',
    skipIntroTitle: 'Saltar intro / resumen',
    skipIntroDesc: 'Salta intros y créditos en Netflix, Prime Video, Disney+, etc.',
    autoNextTitle: 'Siguiente episodio auto',
    autoNextDesc: 'Avanza automáticamente al siguiente episodio',
    settingsTitle: 'Ajustes',
    settingLanguage: 'Idioma',
    settingLanguageDesc: 'Elige el idioma de la interfaz',
    homeTitle: 'Inicio',
    supportBtn: 'Apoyar en Ko-fi',
    legalNotice: 'Conforme al RGPD (UE 2016/679). Cero recopilación de datos, 100% procesamiento local.',
    authorLabel: 'Autor'
  },
  fr: {
    extName: 'NightClick',
    darkModeTitle: 'Mode Sombre Intelligent',
    darkModeDesc: 'Active le mode sombre natif ou applique un thème sombre aux sites uniquement clairs',
    rightClickTitle: 'Débloquer le Clic Droit',
    rightClickDesc: 'Restaure le menu contextuel et la sélection sur les sites qui les bloquent',
    streamingTitle: 'Auto-Skip Streaming',
    skipIntroTitle: 'Passer l\'intro / récap',
    skipIntroDesc: 'Ignore intros et génériques sur Netflix, Prime Video, Disney+, etc.',
    autoNextTitle: 'Épisode suivant auto',
    autoNextDesc: 'Passe automatiquement à l\'épisode suivant',
    settingsTitle: 'Paramètres',
    settingLanguage: 'Langue',
    settingLanguageDesc: 'Choisir la langue de l\'interface',
    homeTitle: 'Accueil',
    supportBtn: 'Soutenir sur Ko-fi',
    legalNotice: 'Conforme au RGPD (UE 2016/679). Zéro collecte de données, traitement 100% local.',
    authorLabel: 'Auteur'
  },
  de: {
    extName: 'NightClick',
    darkModeTitle: 'Intelligenter Dark Mode',
    darkModeDesc: 'Aktiviert nativen Dark Mode oder erzeugt dunkles Design für helle Seiten',
    rightClickTitle: 'Rechtsklick freischalten',
    rightClickDesc: 'Ermöglicht Kontextmenü und Textauswahl auf blockierten Seiten',
    streamingTitle: 'Streaming Auto-Skip',
    skipIntroTitle: 'Intro / Rückblick überspringen',
    skipIntroDesc: 'Überspringt Intros und Abspanne bei Netflix, Prime Video, Disney+ usw.',
    autoNextTitle: 'Nächste Folge automatisch',
    autoNextDesc: 'Wechselt automatisch zur nächsten Episode',
    settingsTitle: 'Einstellungen',
    settingLanguage: 'Sprache',
    settingLanguageDesc: 'Wähle die Sprache der Benutzeroberfläche',
    homeTitle: 'Startseite',
    supportBtn: 'Auf Ko-fi unterstützen',
    legalNotice: 'DSGVO (EU 2016/679) konform. Keine Datenerfassung, 100% lokale Verarbeitung.',
    authorLabel: 'Autor'
  },
  ru: {
    extName: 'NightClick',
    darkModeTitle: 'Умная темная тема',
    darkModeDesc: 'Включает родную темную тему или применяет комфортный темный стиль для светлых сайтов',
    rightClickTitle: 'Разблокировать правый клик',
    rightClickDesc: 'Возвращает контекстное меню, выделение и копирование на сайтах с блокировкой',
    streamingTitle: 'Автопропуск стриминга',
    skipIntroTitle: 'Пропустить заставку',
    skipIntroDesc: 'Пропускает интро и титры на Netflix, Prime Video, Disney+ и др.',
    autoNextTitle: 'Следующая серия',
    autoNextDesc: 'Автоматически переходит к следующей серии',
    settingsTitle: 'Настройки',
    settingLanguage: 'Язык',
    settingLanguageDesc: 'Выберите язык интерфейса',
    homeTitle: 'Главная',
    supportBtn: 'Поддержать на Ko-fi',
    legalNotice: 'Соответствует GDPR (EU 2016/679). Без сбора данных, 100% локальная обработка.',
    authorLabel: 'Автор'
  }
};

let currentLang = 'auto';

function resolveLocale(pref) {
  if (pref && pref !== 'auto' && DICTIONARIES[pref]) {
    return pref;
  }
  const sys = (navigator.language || 'en').toLowerCase().slice(0, 2);
  return DICTIONARIES[sys] ? sys : 'en';
}

function applyTranslations(langKey) {
  const effective = resolveLocale(langKey);
  const dict = DICTIONARIES[effective] || DICTIONARIES.en;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const k = el.getAttribute('data-i18n-title');
    if (dict[k]) {
      el.setAttribute('title', dict[k]);
      el.setAttribute('aria-label', dict[k]);
    }
  });
}

// ── Gestione viste Main / Settings ─────────────────────────────────────────
function setView(isSettings) {
  const main = $('main');
  const settingsPanel = $('settingsPanel');
  const settingsBtn = $('settingsBtn');
  const homeBtn = $('homeBtn');

  if (settingsPanel) {
    settingsPanel.hidden = !isSettings;
    settingsPanel.style.display = isSettings ? 'block' : 'none';
  }
  if (main) {
    main.hidden = isSettings;
    main.style.display = isSettings ? 'none' : 'block';
  }
  if (settingsBtn) settingsBtn.style.display = isSettings ? 'none' : 'inline-flex';
  if (homeBtn) homeBtn.style.display = isSettings ? 'inline-flex' : 'none';
}

// ── Inizializzazione ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const settingsBtn = $('settingsBtn');
  const homeBtn = $('homeBtn');
  const coffeeBtn = $('coffeeBtn');
  const langSelect = $('langSelect');

  if (settingsBtn) settingsBtn.addEventListener('click', () => setView(true));
  if (homeBtn) homeBtn.addEventListener('click', () => setView(false));
  if (coffeeBtn) {
    coffeeBtn.addEventListener('click', () => {
      api.tabs.create({ url: 'https://ko-fi.com/d4ruerk1' });
    });
  }

  // Checkbox associati alle relative chiavi di storage
  const toggles = [
    { id: 'darkMode', default: true },
    { id: 'enableRightClick', default: false },
    { id: 'skipIntro', default: true },
    { id: 'autoNext', default: true }
  ];

  // Recupera impostazioni da chrome.storage.local
  const queryKeys = {
    uiLanguage: 'auto',
    ...toggles.reduce((acc, t) => ({ ...acc, [t.id]: t.default }), {})
  };

  api.storage.local.get(queryKeys, (items) => {
    // Lingua
    currentLang = items.uiLanguage || 'auto';
    if (langSelect) langSelect.value = currentLang;
    applyTranslations(currentLang);

    // Toggles
    toggles.forEach((t) => {
      const el = $(t.id);
      if (el) {
        el.checked = (items[t.id] !== undefined) ? !!items[t.id] : t.default;
        el.addEventListener('change', () => {
          api.storage.local.set({ [t.id]: el.checked });
        });
      }
    });
  });

  // Cambio lingua
  if (langSelect) {
    langSelect.addEventListener('change', () => {
      currentLang = langSelect.value;
      api.storage.local.set({ uiLanguage: currentLang });
      applyTranslations(currentLang);
    });
  }
});
