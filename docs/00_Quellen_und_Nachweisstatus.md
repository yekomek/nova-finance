# Quellen, Geltungsbereich und Nachweisstatus

## Verifizierte Paketquellen
- `baseline/deepseek_html_20261023_8d53da (6).html`: 253.459 Bytes; SHA-256 `609E6D719437B6B4ED4D375EFC5A9C3449407A8DFDCD0E1B993C3CC367E141A6`; 3.512 physische Zeilen (Dateiname suggeriert 2026-10-23; Erstellungsdatum nicht anhand Metadaten verifiziert).
- `app/nova-finance.html`: zunächst identische Arbeitskopie.
- Die sechs historischen Markdown-Dokumente sind in `archiv/alte_deepseek_dokumente/` enthalten, jedoch nach Inhaltsprüfung als unvollständig/nicht verbindlich klassifiziert. `01_Funktionale_Spezifikation.md` ist ein Platzhalter; die anderen fünf beschreiben ausdrücklich fehlende Codegrundlagen, obwohl nun eine HTML-Quelle existiert.

## Extern vom Nutzer bestätigte Beobachtungen (nicht unabhängig in diesem Paket verifizierbar)
- HTML-Datei ist lokal in Chrome bedienbar.
- Backup `nova_backup_2026-10-24.json`, 6.718 Bytes, SHA-256 `A75CE3085696B0D1A5905CD6F04E338853979836B5DBB120082166A4E76352FE`.
- Strukturtest: 11 Transaktionen, 5 Kategorien, 3 Wünsche, 10 Benachrichtigungen. Verglichen mit dem Chrome-Speicher: 21/21 oberste JSON-Felder identisch (Prüfzeitpunkt 2026-10-24). Der tatsächliche JSON-Inhalt ist nicht Bestandteil der Übergabe.

## Belegstatus in diesen Dokumenten
- **QUELLCODE-BELEGT**: Direkt aus HTML/JSX-Datei und Zeilenangaben ableitbar.
- **NUTZER-BERICHTET**: Nutzerangaben aus Projektkonversation, kein Codebeweis.
- **OFFEN / TESTEN**: Kein nachgewiesener Browser-/Runtime-/Build-Test.
- **EMPFEHLUNG**: Vorschlag zur Codex-Arbeit, kein implementierter Zustand.

## Grenzen
Kein verifiziertes `package.json`, kein Lockfile, kein automatisierter Testlauf, kein vollständiger Entwicklungsverlauf oder externes Backend in den übergebenen Dateien. Keine Aussage über den letzten Stand einer eventuell neueren DeepSeek-Version. Die App lädt externe Bibliotheken zur Laufzeit über das Internet. Laufzeit- und Sicherheitsverhalten sind durch isolierte Tests zu überprüfen.
