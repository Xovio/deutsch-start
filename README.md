# Deutsch Start

Kostenlose, offline-fähige Lern-App (PWA): Deutsch für den Alltag, für Menschen, die neu nach Deutschland kommen. Erklärsprachen: Ukrainisch und Englisch.

- Konzept und Roadmap: [KONZEPT.md](KONZEPT.md)
- Ziele und Regeln für die Entwicklung: [CLAUDE.md](CLAUDE.md)

## Entwickeln
```
npm install
npm run dev      # Entwicklungsserver auf http://localhost:5173
npm run build    # Typprüfung + Produktions-Build nach dist/
npm run preview  # Build lokal ansehen (inkl. Offline/Service Worker)
```

## Inhalte bearbeiten
Kursinhalte liegen in `src/content/m*.json`, die Sofort-Hilfe in `src/content/help.json`. Jeder Eintrag braucht eine eindeutige, dauerhafte `id` sowie Texte für `uk` und `en`.
