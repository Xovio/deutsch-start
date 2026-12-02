# PWA, Android-App & Deployment
**Stand:** 2026-12-03 · **Status:** live · **In Messenger-Browsern auf echten Handys getestet:** nein (Checkliste unten)

## Zweck
Die App läuft im Browser, lässt sich auf den Homescreen legen und funktioniert offline. Kostenloses Hosting. Der Link soll sich gut per Messenger teilen lassen, denn so kommt er bei der Zielgruppe an.

## Wie es funktioniert
- `vite-plugin-pwa` (`vite.config.ts`): Manifest, Service Worker (Workbox, `generateSW`), `registerType: 'autoUpdate'`. Alle Assets inkl. JSON werden vorab gecacht, **außer `og-image.png`** (braucht nur der Messenger).
- Audio (`public/audio/`) wird **nie vorab gecacht**: Runtime-Caching `CacheFirst` im Cache `audio` (max. 400 Dateien, 180 Tage). Eine Datei wird erst beim ersten Abspielen gespeichert. Die Liste `audio.json` ist ein eigener kleiner JS-Chunk und wird vorab gecacht (siehe [Sprachausgabe](../sprachausgabe/README.md)).
- Icons: `icon.svg`, PNG 192/512, `icon-maskable-512.png` (Motiv in der sicheren Zone), `apple-touch-icon.png` (180 px).
- `base: './'`: relative Pfade, funktioniert unter `/deutsch-start/`.
- Routing über Hash (`#/…`), dadurch keine Server-Konfiguration nötig.
- Updates: Neue Version wird beim nächsten Öffnen geladen und spätestens beim übernächsten aktiv.

### Link-Vorschau (Telegram, WhatsApp, Viber)
- Open-Graph-Tags in `index.html`: Titel, Beschreibung (deutsch + ukrainisch), `og:image` mit **absoluter** URL `https://xovio.github.io/deutsch-start/og-image.png`, 1200×630, 26 KB (WhatsApp lädt nur Bilder bis ca. 300 KB).
- Wichtiges steht in der Bildmitte, weil manche Apps quadratisch zuschneiden.
- Die PNGs erzeugt `scripts/make-images.ps1` (Windows, `System.Drawing`, ohne Abhängigkeiten). Nach Änderungen am Motiv neu ausführen:
  `powershell -ExecutionPolicy Bypass -File scripts/make-images.ps1` (Datei muss UTF-8 **mit BOM** bleiben, sonst kaputte Umlaute/Kyrillisch).
- Messenger cachen Vorschauen. Nach einer Änderung in Telegram über @WebpageBot aktualisieren, Facebook/WhatsApp über den Sharing Debugger.

### Messenger-Browser, Offline-Status, Teilen (`src/env.ts`, `src/components/EnvNotice.tsx`)
- `isInAppBrowser()`: Heuristik über den User-Agent (Telegram, WhatsApp, Viber, Facebook, Instagram, Android-WebView `; wv)`, iOS-WebView ohne `Safari/`). Installierte PWA und die Android-App (`isNativeApp()`, User-Agent-Zusatz `DeutschStartApp`) zählen nie als In-App.
- Auf der Startseite erscheint dann ein ruhiger Hinweis: „Im Browser öffnen“, Button **Link kopieren** und **Verstanden** (bleibt für die Sitzung ausgeblendet, `sessionStorage`).
- `storageWorks()`: Wenn `localStorage` nicht schreibbar ist, zeigt die Startseite statt dessen „Fortschritt wird hier nicht gespeichert“.
- `useOfflineReady()`: Sobald ein Service Worker aktiv ist (= alles gecacht), steht unten auf Start und in den Einstellungen „✓ Offline bereit“. Im Dev-Server gibt es keinen Service Worker, also auch keine Anzeige, zum Testen `npm run build && npm run preview`.
- Einstellungen → **App weiterempfehlen**: `navigator.share` mit App-Link; ohne Share-Funktion wird kopiert, und wenn auch das scheitert, wird der Link zum Markieren angezeigt.
- `copyText()` hat einen Fallback über eine versteckte Textarea, weil die Clipboard-API in WebViews oft blockiert ist.

## Deployment
- Repo: https://github.com/Xovio/deutsch-start (öffentlich)
- Live: https://xovio.github.io/deutsch-start/
- `.github/workflows/deploy.yml`: bei jedem Push auf `main` → `npm ci` → `npm run build` (inkl. Inhaltsprüfung) → GitHub Pages.
- Fehlerhafter Build = kein Deploy, die alte Version bleibt online.

## Android-App (APK, Capacitor)
Für Testerinnen, die eine echte App-Datei wollen (z. B. per Telegram geschickt). Die Web-App wird **in die APK gepackt**, läuft also komplett offline und ohne Server.

- **Bauen:** `npm run apk` → `deutsch-start.apk` im Projektordner (nicht in git). Das Skript `scripts/build-apk.mjs` baut die Web-App, kopiert sie mit `npx cap sync android` nach `android/` und ruft `gradlew assembleDebug` auf. JDK und SDK werden automatisch gesucht (`JAVA_HOME`/`ANDROID_HOME` oder Android Studio, hier `D:AndroidStudiojbr` und `%LOCALAPPDATA%AndroidSdk`).
- **Konfiguration:** `capacitor.config.json` (App-ID `io.github.xovio.deutschstart`, Name „Deutsch Start“, User-Agent-Zusatz). Natives Projekt in `android/` (in git, Build-Ordner nicht).
- **Icon & Startbild:** adaptives Icon als Vektor (`android/app/src/main/res/drawable/ic_launcher_foreground.xml`, Sprechblase aus `public/icon.svg`, Hintergrund `#1E7A46`), Android-12-Startbildschirm mit App-Icon auf `#F3F7F2` (`values/styles.xml`). Kein Capacitor-Logo.
- **Signatur:** Debug-Build, signiert mit dem Debug-Schlüssel **dieses Rechners** (`~/.android/debug.keystore`). Updates lassen sich nur drüber installieren, wenn sie auf demselben Rechner gebaut werden; sonst vorher deinstallieren (löscht den Fortschritt – vorher in den Einstellungen sichern).
- **Installieren:** APK aufs Handy schicken, antippen, einmalig „Installation aus dieser Quelle erlauben“ bestätigen.
- **Unterschiede zur Web-Version:** Fortschritt liegt getrennt vom Browser (Übertragen über Einstellungen → Sicherung). Androids WebView hat **keine Browser-Sprachausgabe**: alle Lektionswörter haben Audiodateien und spielen normal, Texte ohne Aufnahme bleiben still. Der Service Worker ist harmlos, aber unnötig (alles liegt schon lokal).

## Lokal
```
npm run dev      # http://localhost:5173 (Preview-Konfiguration "dev" in .claude/launch.json)
npm run build
npm run preview  # Produktions-Build inkl. Service Worker, Port 4173 (Konfiguration "preview")
```

## Checkliste: Test in Messenger-Browsern (auf echtem Handy)
Link `https://xovio.github.io/deutsch-start/` sich selbst schicken, jeweils in **Telegram, WhatsApp, Viber**, auf Android und wenn möglich iPhone:
1. **Vorschau:** Erscheinen Bild, Titel und Beschreibung im Chat?
2. **Öffnen** im eingebauten Browser: Lädt die App? Erscheint der Hinweis „Im Browser öffnen“?
3. **Link kopieren** im Hinweis: Lässt sich der Link danach in Chrome/Safari einfügen?
4. **Menü → Im Browser öffnen** (⋮ bzw. …): Klappt das, und ist der Hinweis dort weg?
5. **Lernen** im eingebauten Browser: eine Lektion machen, Messenger schließen, Link erneut öffnen. Ist der Fortschritt noch da? (Wenn nicht: Hinweistext ist berechtigt.)
6. **Ton:** Spielt „Anhören“ etwas ab? Wenn nicht, erscheint der Hinweis „Kein deutscher Ton“, und Hörübungen fallen weg?
7. **Offline:** In Chrome/Safari einmal öffnen, „✓ Offline bereit“ abwarten, Flugmodus an, App neu öffnen.
8. **Teilen** in den Einstellungen: Öffnet sich das Teilen-Menü des Handys?

Ergebnisse hier eintragen (Gerät, App, OK/Problem).

## Dateien
`vite.config.ts`, `capacitor.config.json`, `android/`, `scripts/build-apk.mjs`, `.github/workflows/deploy.yml`, `index.html`, `public/`, `scripts/make-images.ps1`, `src/env.ts`, `src/components/EnvNotice.tsx`

## Offene Punkte & Ideen
- Checkliste oben auf echten Handys durchgehen (Telegram, WhatsApp, Viber).
- Installationshinweis in der App („Zum Startbildschirm hinzufügen“), besonders für iOS.
- App in Integrationskursen und Beratungsstellen als Begleitmaterial anbieten (Rest von Recherche-Empfehlung 14). Module sind seit 2026-12-01 mit A1/A2 gekennzeichnet (siehe Kurs).
- Play Store: Release-Build mit eigenem Schlüssel (`assembleRelease`/AAB, Keystore sicher aufbewahren), Datenschutzerklärung, Store-Eintrag.
- APK: Sprachausgabe-Plugin für Texte ohne Aufnahme (z. B. Wissensartikel-Wörter), falls nötig.
- Eigene Domain?

## Verlauf
- 2026-11-30: PWA, GitHub-Pages-Deploy.
- 2026-12-01: Link-Vorschau (Open Graph, `og-image.png`), PNG-/Maskable-/Apple-Icons, Hinweis für Messenger-Browser, Anzeige „Offline bereit“, „App weiterempfehlen“ (Recherche-Empfehlung 14, technischer Teil).
- 2026-12-02: Runtime-Caching für Audio (Recherche-Empfehlung 17).
- 2026-12-03: Android-App (APK) per Capacitor, `npm run apk`.
