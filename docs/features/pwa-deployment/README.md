# PWA & Deployment
**Stand:** 2026-11-30 · **Status:** live

## Zweck
Die App läuft im Browser, lässt sich auf den Homescreen legen und funktioniert offline. Kostenloses Hosting.

## Wie es funktioniert
- `vite-plugin-pwa` (`vite.config.ts`): Manifest, Service Worker (Workbox, `generateSW`), `registerType: 'autoUpdate'`. Alle Assets inkl. JSON werden vorab gecacht.
- `base: './'`: relative Pfade, funktioniert unter `/deutsch-start/`.
- Routing über Hash (`#/…`), dadurch keine Server-Konfiguration nötig.
- Updates: Neue Version wird beim nächsten Öffnen geladen und spätestens beim übernächsten aktiv.

## Deployment
- Repo: https://github.com/Xovio/deutsch-start (öffentlich)
- Live: https://xovio.github.io/deutsch-start/
- `.github/workflows/deploy.yml`: bei jedem Push auf `main` → `npm ci` → `npm run build` (inkl. Inhaltsprüfung) → GitHub Pages.
- Fehlerhafter Build = kein Deploy, die alte Version bleibt online.

## Lokal
```
npm run dev      # http://localhost:5173 (Preview-Konfiguration in .claude/launch.json)
npm run build
npm run preview  # Produktions-Build inkl. Service Worker testen
```

## Dateien
`vite.config.ts`, `.github/workflows/deploy.yml`, `index.html`, `public/`

## Offene Punkte & Ideen
- PNG-Icons (192/512) und Apple-Touch-Icon ergänzen.
- Installationshinweis in der App („Zum Startbildschirm hinzufügen“), besonders für iOS.
- Später: Store-App per Capacitor.
- Eigene Domain?
