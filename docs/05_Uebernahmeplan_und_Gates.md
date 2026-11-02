# Codex-Übernahmeplan ohne AI Harness

## Phase 0 – Codex-Bestandsaufnahme (**erster Auftrag, nur lesen**)
**Eingang:** `AGENTS.md`, Manifest, Docs, HTML-Baseline und Arbeitskopie.
**Aktion:** Prüfsummen kontrollieren, Komponenten und Datenflüsse abbilden, verifizierte Risiken sortieren, offenen Kontext kennzeichnen.
**Gate:** Nutzer prüft Bericht und genehmigt den ersten aktiven Schritt.

## Phase 1 – Isolierte Testfähigkeit herstellen (**nur nach Freigabe**)
- Separates Projektverzeichnis und Git-Basisstand; keine fremden Projekte oder Harness-Dateien.
- Unveränderte HTML-Baseline bewahren und Lesbarkeits-/Starttest durchführen.
- Browser-Test ausschließlich in einem **neuen, isolierten Browserprofil** mit synthetischen Finanzdaten. Sicherstellen, dass ursprüngliches Chrome-Profil und lokale Speicherstände unangetastet bleiben.
- CDN- und Offline-Voraussetzungen prüfen; Testlog und bekannte Unterschiede dokumentieren.
**Gate:** Baseline läuft (beobachtet), Probleme dokumentiert; kein privater Datenzugriff.

## Phase 2 – Gezielte, kleine Funktionserweiterung (**separate Freigabe**)
- Eine priorisierte Anforderung auswählen.
- Vorab Akzeptanzkriterien, Migrationsauswirkung und Testfälle notieren.
- Änderungen nur in `app/nova-finance.html` (soweit nicht anders freigegeben).
- Smoke- und Regressionstests mit künstlichen Daten und Bericht; ggf. Rückfall auf vorherigen Git-Stand.
**Gate:** Nutzer nimmt Änderung nach beobachteter Testevidenz ab.

## Phase 3 – Optionale Modernisierung (**nicht automatisch**) 
Erst nach stabiler Baseline können Vite, npm-Dependencies, JS-Module, TypeScript, Vitest/Playwright oder andere Tools erwogen werden. Codex soll dafür Aufwand, Risiken, Datenkompatibilität und Nutzen gegenüber einer Weiterführung als Einzel-HTML explizit vergleichen.

## Nicht-Ziele
- Keine AI Harness und kein Import der früheren Harness-Strukturen.
- Kein direkter produktiver Restore aus dem privaten Backup.
- Kein automatischer Stack-Wechsel, keine komplette Neuentwicklung, keine ungeprüften Webdeployments.
- Keine Übernahme von hypothetischen Anforderungen aus den alten, größtenteils leeren DeepSeek-Dokumenten als Fakten.

## Freigabeformat
Für jeden aktiven Schritt erst Scope, betroffene Dateien, Risiken, Prüfplan, Rückfallweg; danach ausdrückliche Nutzerfreigabe.
