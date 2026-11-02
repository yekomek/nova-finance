# Codex-Projektanweisungen – Nova Finance

## Ziel
Die bestehende Nova-Finance-Anwendung aus einer DeepSeek-HTML-Momentaufnahme in Codex direkt und kontrolliert weiterentwickeln, ohne AI Harness.

## Quellenhierarchie
1. `baseline/deepseek_html_20261023_8d53da (6).html` = unveränderliche Code-Baseline.
2. `app/nova-finance.html` = Arbeitskopie, anfänglich bytegleich zur Baseline.
3. `docs/` = quellenbezogene Bestandsaufnahme und getrennt markierte Anforderungen/Hypothesen.
4. `archiv/alte_deepseek_dokumente/` = unvollständige historische Gerüste, **nicht autoritativ**.

## Im ersten Codex-Auftrag
**Nur lesend:** Repository-/Dateistruktur, Hashes, Code, Funktionen, Datenhaltung, Abhängigkeiten und Risiken prüfen; Befunde mit Dateipfad/Zeile und Belegstatus berichten. Keine Code-, Datei-, Browser-, Git-, Netzwerk- oder Installationsänderungen ohne separaten Auftrag.

## Bei später freigegebenen Änderungen
- **Nur** `app/nova-finance.html` bearbeiten, solange keine andere Zielstruktur ausdrücklich genehmigt wird. `baseline/` nicht verändern.
- Vor jeder Arbeit Geltungsbereich, erwartetes Verhalten, Datenverträglichkeit und Prüfplan benennen; kleine Änderungen statt Neuimplementierung.
- Vorhandenes UI/UX und bestehende Funktionen erhalten, wenn keine Änderung angefordert ist.
- Keine realen Finanzdaten, fremden Browserprofile, `localStorage`-Schlüssel oder Backups ohne ausdrückliche Zustimmung lesen/ändern.
- Bestehende Schlüssel `nova_v23_testdata` und separat `nova_feedback` dokumentieren. Datenmigration und Sicherungs-/Rückfallplan sind Voraussetzung für Schemaänderungen.
- Tests nur mit Testdaten und in isoliertem Browserprofil oder Testumgebung. Start und Browserwirkung nicht ungeprüft als erfolgt melden.
- Vor Lösch-/Reset-Funktionen, `localStorage.clear()`, Import/Restore, Netzwerkzugriff, Git Push oder Installation explizit abstimmen.
- Neue Bibliotheken, `package.json`, Build-System, Server oder TypeScript **nicht eigenmächtig** einführen. CDN-Abhängigkeiten sind Bestandsfakt, kein Grund für automatische Umstellung.
- Nicht ausgeführte Tests klar als **ungeprüft** markieren; Beobachtungen von Hypothesen trennen.
- Keine privaten JSON-Backups oder DeepSeek-Konversationsexporte ins Repository oder in Commits.
- Jede Änderung mit knapper Zusammenfassung, geänderten Dateien, überprüftem Verhalten und offenen Risiken dokumentieren.

## Qualitätsziel
Stabile, nachvollziehbare Weiterentwicklung. Alte Funktionen dürfen nicht stillschweigend wegfallen. Änderungen sind auf Zustimmung und überprüfbare Testevidenz zurückzuführen.
