// SPDX-License-Identifier: GPL-3.0-or-later
// Browser API compatibility shim & Promise-safe storage helper (Chrome MV3 + Firefox + Edge + Brave)

(() => {
  'use strict';

  const hasNativeBrowser =
    typeof globalThis.browser !== 'undefined' &&
    !!(globalThis.browser && globalThis.browser.runtime);

  if (typeof globalThis.browser === 'undefined' && typeof globalThis.chrome !== 'undefined') {
    globalThis.browser = globalThis.chrome;
  }
  if (typeof globalThis.chrome === 'undefined' && typeof globalThis.browser !== 'undefined') {
    globalThis.chrome = globalThis.browser;
  }

  function getStorageApi() {
    if (hasNativeBrowser && globalThis.browser.storage && globalThis.browser.storage.local) {
      return { area: globalThis.browser.storage.local, promiseBased: true, runtime: globalThis.browser.runtime };
    }
    if (typeof globalThis.chrome !== 'undefined' && globalThis.chrome.storage && globalThis.chrome.storage.local) {
      return { area: globalThis.chrome.storage.local, promiseBased: false, runtime: globalThis.chrome.runtime };
    }
    if (typeof globalThis.browser !== 'undefined' && globalThis.browser.storage && globalThis.browser.storage.local) {
      return { area: globalThis.browser.storage.local, promiseBased: true, runtime: globalThis.browser.runtime };
    }
    return null;
  }

  function callStorage(method, arg) {
    const info = getStorageApi();
    if (!info) {
      return Promise.resolve(method === 'get' && arg && typeof arg === 'object' && !Array.isArray(arg) ? { ...arg } : undefined);
    }

    if (info.promiseBased) {
      try {
        return Promise.resolve(info.area[method](arg));
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return new Promise((resolve, reject) => {
      try {
        info.area[method](arg, (result) => {
          const lastErr = info.runtime && info.runtime.lastError;
          if (lastErr) {
            reject(new Error(lastErr.message || String(lastErr)));
            return;
          }
          resolve(result);
        });
      } catch (err) {
        reject(err);
      }
    });
  }

  globalThis.ncStorage = {
    get(defaults) {
      return callStorage('get', defaults);
    },
    set(values) {
      return callStorage('set', values);
    },
    remove(keys) {
      return callStorage('remove', keys);
    },
    onChanged(listener) {
      const api = hasNativeBrowser ? globalThis.browser : (globalThis.chrome || globalThis.browser);
      if (api && api.storage && api.storage.onChanged && typeof listener === 'function') {
        api.storage.onChanged.addListener(listener);
      }
    }
  };
})();
