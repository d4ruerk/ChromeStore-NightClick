# Privacy Policy & Legal Notice — NightClick

**Last updated / Ultimo aggiornamento:** 2026-12-09  
**Version / Versione:** 1.0.0  
**Developer / Sviluppatore:** d4ruerk1 ([GitHub](https://github.com/d4ruerk1/ChromeStore-NightClick))  
**License / Licenza:** GNU General Public License v3.0 or later ([LICENSE](LICENSE))

---

## 🇮🇹 Informativa sulla Privacy e Note Legali (Italia & UE)

### 1. Nessuna raccolta dati (Zero Data Collection)
NightClick è un'estensione progettata secondo i principi di **Privacy by Design e Privacy by Default** (art. 25 del **Regolamento (UE) 2016/679 – GDPR**) e nel pieno rispetto del **Codice in materia di protezione dei dati personali (D.Lgs. 196/2003, come modificato dal D.Lgs. 101/2018)** e della **Direttiva ePrivacy 2002/58/CE** (art. 5, par. 3, recepito dall'art. 122 del D.Lgs. 196/2003).

NightClick **NON raccoglie, NON registra, NON analizza, NON vende e NON trasmette** a server esterni o di terze parti:
- Dati personali o identificativi (nome, email, indirizzo IP, ID dispositivo);
- Cronologia di navigazione, URL visitati o contenuti delle pagine web;
- Dati di telemetria, analytics, crash report o cookie di profilazione.

### 2. Elaborazione 100% locale e archiviazione tecnica
Tutte le funzionalità di NightClick (rilevamento tema scuro, sblocco del menu contestuale/selezione, auto-skip sui player streaming) vengono eseguite **esclusivamente in locale** all'interno del browser dell'utente.

L'estensione memorizza esclusivamente le preferenze tecniche dell'utente tramite `storage.local` del browser, necessarie all'erogazione del servizio richiesto dall'utente (esenzione tecnica ai sensi dell'art. 122 D.Lgs. 196/2003 e art. 5(3) Dir. 2002/58/CE):
- `darkMode` *(boolean)*: attivazione/disattivazione Smart Dark Mode;
- `enableRightClick` *(boolean)*: attivazione/disattivazione sblocco click destro (disattivato per impostazione predefinita);
- `skipIntro` *(boolean)*: salto automatico di intro, recap e titoli di coda;
- `autoNext` *(boolean)*: avanzamento automatico all'episodio successivo;
- `uiLanguage` *(string)*: preferenza lingua dell'interfaccia del popup (`auto`, `it`, `en`, `es`, `fr`, `de`, `ru`).

L'utente può cancellare e ripristinare tutte le preferenze locali in qualsiasi momento tramite il pulsante **Ripristina** nel pannello Impostazioni dell'estensione, oppure disinstallando l'estensione.

### 3. Giustificazione dei permessi e principio di minimizzazione (Art. 5(1)(c) GDPR)
- **`storage`**: utilizzato unicamente per salvare e leggere in locale le 5 preferenze tecniche sopra elencate.
- **Content scripts su `http://*/*` e `https://*/*`**: necessari esclusivamente per applicare il tema scuro e (solo se abilitato dall'utente) lo sblocco del click destro sulle pagine web visitate. Nessun dato della pagina lascia mai il browser.
- **Content scripts sulle piattaforme streaming** (`netflix.com`, `primevideo.com` / domini Amazon Video, `disneyplus.com`, `crunchyroll.com`, `paramountplus.com`): necessari per individuare e cliccare localmente i pulsanti di salto sigla e episodio successivo.
- **`host_permissions` e `activeTab`**: non richiesti. Nessuna richiesta di rete in background viene effettuata dall'estensione.

### 4. Link esterni
Il popup contiene link esterni facoltativi verso **GitHub** (codice sorgente, informativa) e **Ko-fi** (supporto volontario). Tali link si aprono **solo su clic esplicito dell'utente** e sono soggetti alle rispettive informative sulla privacy dei servizi di destinazione.

### 5. Diritti dell'interessato (Artt. 15–22 GDPR) e Autorità di controllo
Poiché NightClick non raccoglie né conserva dati personali su server esterni, l'utente mantiene in ogni momento il controllo completo ed esclusivo sulle proprie preferenze locali. Per richieste relative alla privacy è possibile contattare lo sviluppatore tramite il repository ufficiale GitHub.  
Resta fermo il diritto di proporre reclamo all'Autorità Garante per la protezione dei dati personali ([https://www.garanteprivacy.it/](https://www.garanteprivacy.it/)) o all'autorità di controllo competente del proprio Stato membro UE.

### 6. Diritto d'autore, accessibilità e marchi registrati
- **Diritto d'autore (L. 633/1941, Dir. 2001/29/CE, Dir. UE 2019/790):** La funzione *Sblocca Click Destro e Selezione* è disattivata per impostazione predefinita, opera in modalità non distruttiva ed è destinata esclusivamente a finalità di **accessibilità** (es. lettori di schermo, traduttori, strumenti assistivi in linea con la **Dir. UE 2019/882 – European Accessibility Act**) e **uso personale lecito**. L'estensione non aggira sistemi DRM né misure tecnologiche di protezione (TPM). L'utente è l'unico responsabile del rispetto dei termini d'uso dei siti visitati e della normativa vigente sul diritto d'autore.
- **Marchi registrati:** Netflix, Amazon Prime Video, Disney+, Crunchyroll e Paramount+ sono marchi registrati dei rispettivi proprietari. NightClick è un progetto open source indipendente e non è affiliato, sponsorizzato né approvato da alcuna di tali società.

---

## 🇬🇧 Privacy Policy & Legal Notice (EU & Global)

### 1. Zero Data Collection
NightClick is built on **Privacy by Design and Privacy by Default** principles (Art. 25 **GDPR – Regulation (EU) 2016/679**), **Italian Legislative Decree 196/2003 (as amended by D.Lgs. 101/2018)**, and the **ePrivacy Directive (2002/58/EC, Art. 5(3))**.

NightClick **does NOT collect, store remotely, analyze, sell, or transmit** any personal data, browsing history, page contents, IP addresses, telemetry, analytics, or tracking cookies.

### 2. 100% On-Device Processing & Local Storage
All extension logic runs strictly inside your browser. Only 5 technical configuration keys are stored locally in `storage.local` solely to remember your preferences:
- `darkMode` *(boolean)*
- `enableRightClick` *(boolean, default `false`)*
- `skipIntro` *(boolean)*
- `autoNext` *(boolean)*
- `uiLanguage` *(string)*

You can reset and delete all local preferences at any time via the **Reset** button in the extension's Settings view or by uninstalling the extension.

### 3. Least-Privilege Permissions
- **`storage`**: persists your 5 local preference keys on-device.
- **Content scripts (`http://*/*`, `https://*/*` and supported streaming domains)**: inspect and style the local DOM strictly inside your browser; zero network requests are performed.
- **No `host_permissions`, no `activeTab`, no remote code execution.**

### 4. External Links
Optional links to **GitHub** and **Ko-fi** open only upon explicit user click and are governed by their respective third-party privacy policies.

### 5. Data Subject Rights & Supervisory Authority
Under GDPR Arts. 15–22, you retain full local control over your settings. You may contact the developer via the official GitHub repository or lodge a complaint with your local EU Data Protection Authority (in Italy: *Garante per la protezione dei dati personali*, [https://www.garanteprivacy.it/](https://www.garanteprivacy.it/)).

### 6. Copyright, Accessibility & Trademarks
- **Copyright & Accessibility:** The Right-Click & Selection Unlocker is disabled by default and intended strictly for accessibility (consistent with **Directive (EU) 2019/882**) and legitimate personal use. It does not circumvent DRM or technical protection measures. Users remain solely responsible for complying with applicable copyright laws and website terms.
- **Trademarks:** Netflix, Amazon Prime Video, Disney+, Crunchyroll, and Paramount+ are trademarks of their respective owners. NightClick is an independent open-source project and is not affiliated with or endorsed by any of them.
