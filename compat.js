// Browser API compatibility shim (Chrome MV3 + Firefox + Edge + Brave)
if (typeof globalThis.browser === 'undefined' && typeof globalThis.chrome !== 'undefined') {
  globalThis.browser = chrome;
}
if (typeof globalThis.chrome === 'undefined' && typeof globalThis.browser !== 'undefined') {
  globalThis.chrome = browser;
}
