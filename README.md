# NightClick

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-9e8cfc.svg)](manifest.json)
[![Browsers](https://img.shields.io/badge/Browsers-Chrome%20%7C%20Edge%20%7C%20Brave%20%7C%20Firefox-informational.svg)](manifest.json)
[![Privacy](https://img.shields.io/badge/Privacy-Zero%20Data%20Collection-success.svg)](PRIVACY.md)

Estensione browser **Manifest V3** cross-browser per **Chromium** (Google Chrome, Brave, Microsoft Edge) e **Firefox**, progettata da **d4ruerk1** con approccio *privacy-first*, zero telemetria ed elaborazione 100% locale.

---

## Panoramica

NightClick riunisce in un unico popup leggero e accessibile tre strumenti quotidiani per la navigazione web e lo streaming:

1. **Smart Dark Mode** — Rileva automaticamente i siti che già supportano il tema scuro e applica un tema scuro adattivo ai siti solo chiari, proteggendo i contenuti multimediali.
2. **Sblocco Click Destro e Selezione (Safe Mode)** — Ripristina menu contestuale, selezione e copia sui siti che li bloccano, senza alterare i prototipi JavaScript globali.
3. **Streaming Auto-Skip** — Salta automaticamente sigle, intro, recap e titoli di coda e gestisce l'avanzamento all'episodio successivo sulle principali piattaforme streaming.

---

## Funzionalità Principali

### 1. Smart Dark Mode
- **Riconoscimento Nativo Multi-Segnale:** verifica `<meta name="color-scheme">`, attributi tema (`data-theme`, `data-color-mode`, `data-bs-theme`, `theme`, `color-mode`), classi CSS dark comuni, media query `prefers-color-scheme: dark` e luminanza reale dello sfondo computato (con controllo del canale alpha per ignorare sfondi trasparenti).
- **Tema Scuro Adattivo:** sui siti privi di dark mode nativa applica un'inversione cromatica calibrata (`data-nc-dark="custom"`) con scrollbar scure e protezione automatica per `img`, `video`, `canvas`, `iframe`, `embed`, `object`, sfondi CSS (`background-image`) ed emoji nativi.
- **Supporto SPA:** un `MutationObserver` dedicato riallinea il tema al volo quando le Single Page Application cambiano dinamicamente classi o attributi di tema.

### 2. Sblocco Click Destro e Selezione (Safe Mode)
- **Disattivato per default (`OFF`):** attivabile o disattivabile istantaneamente dal popup in base alle necessità.
- **Architettura Safe Capture:** intercetta `contextmenu`, `selectstart`, `copy`, `cut` e `dragstart` nella fase di capture (`stopImmediatePropagation`) e rimuove eventuali attributi inline bloccanti (`oncontextmenu`, `onselectstart`, `ondragstart`).
- **Compatibilità Web App:** non sovrascrive `Event.prototype.preventDefault` e non forza `pointer-events`, preservando modali, overlay e controlli player. Tenendo premuto **`Shift` + Click destro** è possibile bypassare lo sblocco per accedere ai menu contestuali personalizzati delle web app.
- **Uso lecito e accessibilità:** pensato per accessibilità (tecnologie assistive, lettori di schermo, traduttori) e uso personale lecito nel rispetto del diritto d'autore (L. 633/1941, Dir. UE 2019/790).

### 3. Streaming Auto-Skip
Attivo sulle seguenti piattaforme:

| Piattaforma | Salta Intro / Recap / Crediti | Episodio Successivo | Note tecniche |
| :--- | :---: | :---: | :--- |
| **Netflix** | ✅ | ✅ | Supporto navigazione SPA (`*://*.netflix.com/*`) + selettori `data-uia` + fallback multilingua |
| **Amazon Prime Video** | ✅ | ✅ | Selettori `atvwebplayersdk` su `primevideo.com` e domini Amazon regionali + fallback multilingua |
| **Disney+** | ✅ | ✅ | Selettori dedicati `.skip__button` / `up-next-play-button` + fallback multilingua |
| **Crunchyroll** | ✅ | ✅ | Rilevamento multilingua e supporto player in `iframe` (`all_frames: true`) |
| **Paramount+** | ✅ | ✅ | Rilevamento multilingua con controllo player attivo |

- **Protezione Anti-Loop & Conferma Intelligente:** evita click ripetuti sullo stesso punto (`skipActionCooldownMs` e controllo di avanzamento su `video.currentTime`) e conferma la visibilità continua del pulsante *Episodio successivo* prima di cliccarlo, verificando la prossimità alla fine quando la durata del `<video>` è nota.
- **Risparmio Risorse:** sospende automaticamente i controlli quando la scheda è in background (`document.hidden`).

### 4. Interfaccia & Lingue
- **6 lingue integrate:** `Auto` (rilevata dal browser), **Italiano**, **English**, **Deutsch**, **Español**, **Français**, **Русский**, caricate dinamicamente dai file `_locales/*/messages.json`.
- **Popup accessibile:** conforme alle linee guida di accessibilità (Dir. UE 2019/882) senza blocchi sullo zoom, con supporto tastiera (`focus-visible`) e pulsante **Ripristina** per azzerare in un clic le preferenze locali.

---

## Privacy, Permessi e Conformità

NightClick opera secondo i principi di **Privacy by Design e Privacy by Default**: non effettua richieste di rete in background, non utilizza cookie, non integra analytics né telemetria.

| Elemento | Scopo esclusivo |
| :--- | :--- |
| Permesso `storage` | Salva in locale (`storage.local`) le 5 preferenze tecniche: `darkMode`, `enableRightClick`, `skipIntro`, `autoNext`, `uiLanguage`. |
| Content script `http://*/*`, `https://*/*` | Applica Smart Dark Mode e (solo se abilitato) Safe Right-Click Unlocker localmente nel DOM della pagina. |
| Content script domini streaming | Individua e clicca localmente i pulsanti skip/next episode sui player supportati. |
| `host_permissions` / `activeTab` | **Non richiesti.** |

- **Store:** conforme ai requisiti **Chrome Web Store (Manifest V3)** e **Firefox Add-ons (AMO)**, inclusa dichiarazione esplicita `browser_specific_settings.gecko.data_collection_permissions.required = ["none"]` (`strict_min_version: "140.0"`).
- **Normativa UE e Italia:** conforme a **GDPR (Reg. UE 2016/679)**, **Codice Privacy italiano (D.Lgs. 196/2003 come modificato dal D.Lgs. 101/2018)**, **Direttiva ePrivacy (2002/58/CE, art. 5(3) / art. 122 D.Lgs. 196/2003)** ed **European Accessibility Act (Dir. UE 2019/882)**. Per tutti i dettagli consulta [PRIVACY.md](PRIVACY.md).

---

## Installazione

### Da codice sorgente (Sviluppo)
- **Chromium (Chrome, Brave, Edge):**
  1. Apri `chrome://extensions/`
  2. Attiva **Modalità sviluppatore**
  3. Clicca **Carica estensione non pacchettizzata** e seleziona la cartella `NightClick`
- **Firefox:**
  1. Apri `about:debugging#/runtime/this-firefox`
  2. Clicca **Carica componente aggiuntivo temporaneo...**
  3. Seleziona `NightClick/manifest.json`

### Build del pacchetto universale per gli Store
Lo script [scripts/build.sh](scripts/build.sh) genera un unico archivio cross-browser compatibile sia con **Chrome Web Store** sia con **Firefox AMO**, con `manifest.json` alla radice:

```bash
./scripts/build.sh
```

Output generato nella directory padre:
- `NightClick-1.0.0.zip` (contiene `background.service_worker` per Chromium, `background.scripts` e `browser_specific_settings.gecko` per Firefox)

---

## Struttura del Progetto

```text
NightClick/
├── manifest.json          # Configurazione MV3 cross-browser
├── background.js          # Service worker / event page per inizializzazione preferenze
├── compat.js              # Shim browser/chrome e wrapper Promise-safe ncStorage
├── popup.html / .css / .js# Interfaccia popup, i18n dinamico e reset preferenze
├── _locales/              # Traduzioni (de, en, es, fr, it, ru)
├── icons/                 # Icone estensione (16, 32, 48, 128 px)
├── src/
│   ├── content_global.js  # Motore Smart Dark Mode + Safe Right-Click Unlocker
│   ├── core.js            # Loop comune, anti-loop e rilevamento multilingua Auto-Skip
│   ├── netflix.js         # Configurazione Netflix
│   ├── amazon.js          # Configurazione Amazon Prime Video
│   ├── disney.js          # Configurazione Disney+
│   ├── crunchyroll.js     # Configurazione Crunchyroll
│   └── paramount.js       # Configurazione Paramount+
├── scripts/build.sh       # Script di pacchettizzazione universale (Chrome Web Store & Firefox AMO)
├── PRIVACY.md             # Informativa Privacy e Note Legali (IT / EN)
└── LICENSE                # Licenza GNU GPL v3.0
```

---

## Note Legali & Marchi
Netflix, Amazon Prime Video, Disney+, Crunchyroll e Paramount+ sono marchi registrati dei rispettivi proprietari. NightClick è un progetto open source indipendente e non è affiliato, sponsorizzato né approvato da alcuna di tali aziende.

## Supporto
Se NightClick ti è utile e vuoi supportare lo sviluppo open source:
👉 **[Offri un caffè su Ko-fi](https://ko-fi.com/d4ruerk1)**

## Licenza
Rilasciato sotto licenza **GNU General Public License v3.0 or later** ([LICENSE](LICENSE)).
