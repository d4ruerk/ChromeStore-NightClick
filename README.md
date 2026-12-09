# NightClick (v1.0.0)

Estensione browser Manifest V3 per Chromium (Chrome, Brave, Edge) e Firefox sviluppata da **d4ruerk1**. Unisce modalità scura intelligente per tutti i siti web, ripristino sicuro del click destro e della selezione testo, e modulo auto-skip per piattaforme streaming in un'interfaccia moderna e minimalista.

---

## 🌟 Funzionalità Principali

### 🌙 1. Smart Dark Mode (Modalità Notte Intelligente)
- **Riconoscimento Nativo:** se un sito supporta già il tema scuro (tramite `color-scheme`, media query `prefers-color-scheme` o sfondo con bassa luminanza), NightClick lo rileva e ne sincronizza l'attivazione senza applicare filtri superflui.
- **Inversione Intelligente per siti solo Light:** sui siti privi di dark mode, genera dinamicamente un tema scuro rilassante con protezione avanzata dei contenuti multimediali (immagini, video, canvas, svg e sfondi fotografici rimangono con colori inalterati e naturali).

### 🖱️ 2. Sblocco Click Destro e Selezione (Safe Mode)
- **Default OFF:** funzione attivabile all'occorrenza tramite interruttore dedicato nel popup.
- **Architettura Safe Capture:** intercetta l'evento `contextmenu` e `selectstart` nella fase di capture del DOM fermando la propagazione prima dei listener di blocco della pagina (`stopImmediatePropagation`).
- **Nessuna rottura di sistema:** non sovrascrive né manomette i prototipi JavaScript globali (`Event.prototype.preventDefault`), evitando blocchi da parte di rilevatori anti-estensione e preservando il normale funzionamento delle web app.

### 🎬 3. Streaming Auto-Skip
- **Salta Intro e Recap:** salta automaticamente sigle, intro, riassunti e crediti su **Netflix**, **Amazon Prime Video**, **Disney+**, **Crunchyroll** e **Paramount+**.
- **Episodio Successivo:** avanza da solo all'episodio successivo al termine della puntata.

### 🔒 4. Privacy & Prestazioni
- **Zero telemetria:** nessun tracciamento, nessun dato inviato a server esterni.
- **100% Locale:** tutte le elaborazioni avvengono all'interno del browser.
- **Conforme a GDPR (UE 2016/679)** e D.Lgs. 196/2003.

---

## 📦 Installazione

### Chromium (Google Chrome, Brave, Microsoft Edge, Opera)
1. Apri il browser all'indirizzo `chrome://extensions/`
2. Attiva la levetta **Modalità sviluppatore** in alto a destra.
3. Clicca su **Carica estensione non pacchettizzata** (Load unpacked).
4. Seleziona la cartella di **NightClick**.

### Firefox
1. Apri `about:debugging#/runtime/this-firefox`
2. Clicca su **Carica componente aggiuntivo temporaneo...**
3. Seleziona il file `manifest.json` all'interno della cartella.

---

## ☕ Supporto
Se apprezzi NightClick e vuoi supportare lo sviluppo continuo di progetti open source:
👉 **[Offri un caffè su Ko-fi](https://ko-fi.com/d4ruerk1)**

---

## 📄 Licenza
Rilasciato sotto licenza [Apache 2.0](LICENSE).
