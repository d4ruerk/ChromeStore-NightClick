/*
 * background.js – NightClick v1.0.0
 * Service worker minimale e scattante.
 * Gestisce l'inizializzazione delle preferenze e il ciclo di vita dell'estensione.
 */

'use strict';

const api = (typeof browser !== 'undefined' && browser.runtime) ? browser : chrome;

const DEFAULT_SETTINGS = {
  darkMode: true,
  enableRightClick: false,
  skipIntro: true,
  autoNext: true
};

function ensureDefaults() {
  try {
    api.storage.local.get(DEFAULT_SETTINGS, (stored) => {
      const initValues = {};
      for (const key in DEFAULT_SETTINGS) {
        if (!stored || stored[key] === undefined) {
          initValues[key] = DEFAULT_SETTINGS[key];
        }
      }
      if (Object.keys(initValues).length > 0) {
        api.storage.local.set(initValues);
      }
    });
  } catch (_) {}
}

api.runtime.onInstalled.addListener(() => {
  ensureDefaults();
});

if (api.runtime.onStartup) {
  api.runtime.onStartup.addListener(() => {
    ensureDefaults();
  });
}
