// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * background.js – NightClick v1.0.1
 * Minimal MV3 background script (Chrome Service Worker & Firefox Event Page).
 * Initializes default local preferences without any external network calls.
 */

'use strict';

const hasNativeBrowser =
  typeof globalThis.browser !== 'undefined' &&
  !!(globalThis.browser && globalThis.browser.runtime);

const api = hasNativeBrowser
  ? globalThis.browser
  : (typeof globalThis.chrome !== 'undefined' ? globalThis.chrome : globalThis.browser);

const DEFAULT_SETTINGS = {
  darkMode: true,
  enableRightClick: false,
  skipIntro: true,
  autoNext: true,
  uiLanguage: 'auto'
};

function storageGet(defaults) {
  if (!api || !api.storage || !api.storage.local) {
    return Promise.resolve({ ...defaults });
  }
  if (hasNativeBrowser) {
    return Promise.resolve(api.storage.local.get(defaults));
  }
  return new Promise((resolve, reject) => {
    api.storage.local.get(defaults, (stored) => {
      const lastErr = api.runtime && api.runtime.lastError;
      if (lastErr) {
        reject(new Error(lastErr.message || String(lastErr)));
        return;
      }
      resolve(stored || {});
    });
  });
}

function storageSet(values) {
  if (!api || !api.storage || !api.storage.local) {
    return Promise.resolve();
  }
  if (hasNativeBrowser) {
    return Promise.resolve(api.storage.local.set(values));
  }
  return new Promise((resolve, reject) => {
    api.storage.local.set(values, () => {
      const lastErr = api.runtime && api.runtime.lastError;
      if (lastErr) {
        reject(new Error(lastErr.message || String(lastErr)));
        return;
      }
      resolve();
    });
  });
}

async function ensureDefaults() {
  try {
    const stored = await storageGet(DEFAULT_SETTINGS);
    const initValues = {};
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      if (!stored || stored[key] === undefined) {
        initValues[key] = DEFAULT_SETTINGS[key];
      }
    }
    if (Object.keys(initValues).length > 0) {
      await storageSet(initValues);
    }
  } catch (_) {
    // Storage temporarily unavailable; defaults are still handled in readers.
  }
}

if (api && api.runtime) {
  api.runtime.onInstalled.addListener(() => {
    ensureDefaults();
  });

  if (api.runtime.onStartup) {
    api.runtime.onStartup.addListener(() => {
      ensureDefaults();
    });
  }
}
