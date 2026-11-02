# Nova Finance – direkte Übergabe von DeepSeek an Codex

**Übergabestand:** 2026-11-02 · **Ziel:** Weiterentwicklung **in Codex, ohne AI Harness**.

## 1. Was dieses Paket ist

Ein eigenständiger Einstieg für die direkte Weiterentwicklung der bisher als einzelne HTML-Datei betriebenen React-App. Die Hauptquelle ist die **unveränderte DeepSeek-HTML-Datei** unter `baseline/`. Eine **zunächst identische Arbeitskopie** liegt in `app/nova-finance.html`.

Die bisherigen AI-Harness-Übergabeanweisungen gelten **nicht**. Die ursprünglichen sechs DeepSeek-Dokumentationsgerüste sind lediglich unter `archiv/alte_deepseek_dokumente/` als historische Kontextdateien enthalten. Sie sind unvollständig, teils widersprüchlich und keine zuverlässige Spezifikation. Die neu erstellten `docs/`-Dateien dokumentieren direkt nachgewiesene Codebefunde, offene Tests und Nutzerwünsche.

## 2. Was NICHT mitgeliefert ist

- **Kein persönliches JSON-Datenbackup.** Lokal bestätigt wurde am 2026-10-24 `nova_backup_2026-10-24.json`, 6.718 Bytes, SHA-256 `A75CE3085696B0D1A5905CD6F04E338853979836B5DBB120082166A4E76352FE`. Es war damals vollständig identisch zum Chrome-Datensatz `nova_v23_testdata`; ob es heute noch aktuell ist, ist unbekannt.
- **Keine DeepSeek-Konversationsexporte**, Screenshots, frühere Git-Historie oder originäre modularisierte Quellprojektdateien. Der vorhandene HTML-Stand ist eine Momentaufnahme.
- **Keine verifizierte Testausführung**, keine Build-Pipeline und keine Wiederherstellungsprobe. Der HTML-Code bindet Internet-CDNs ein.

## 3. Lesereihenfolge für Codex

1. `AGENTS.md` – verbindliche Projektregeln für diese Übergabe
2. `manifest.json` – Quellen, Status und Prüfsummen
3. `docs/00_Quellen_und_Nachweisstatus.md`
4. `docs/01_Funktionaler_Iststand.md`
5. `docs/02_Technik_und_Datenmodell.md`
6. `docs/03_Risiken_und_Tests.md`
7. `docs/04_Anforderungsbacklog.md`
8. `docs/05_Uebernahmeplan_und_Gates.md`
9. `app/nova-finance.html` (und gezielt `baseline/` zum Abgleich)

## 4. Eingabe in Codex

Das gesamte Verzeichnis als **neues, von anderen Projekten getrenntes Arbeitsverzeichnis** entpacken/öffnen. Dann den Text aus `CODEX_STARTPROMPT.md` als erste Nachricht an Codex übermitteln. Der erste Durchgang ist ausdrücklich **nur lesend**. Nach deiner Freigabe darf Codex direkt die Arbeitskopie weiterentwickeln.

**Nicht** die App oder Testversion im bestehenden Chrome-Profil öffnen. Eine isolierte Browser-Umgebung und Testdaten sind vor Browser-Tests notwendig. **Niemals** das private JSON-Backup in Git oder öffentlich lesbare Arbeitsbereiche übernehmen.

## 5. Prüfbefehl auf Windows

```powershell
powershell -NoProfile -File .\tools\verify-baseline.ps1
```

Das Skript prüft nur Dateiprüfsummen; es startet keine HTML-App und verändert nichts. `app/nova-finance.html` darf erst *nach freigegebenen Codeänderungen* vom Baseline-Hash abweichen.

## 6. Entscheidender Übergabegrundsatz

**Keine Komplettneuschreibung und kein Stack-Wechsel als Einstieg.** Zuerst Verhalten, Abhängigkeiten, Datenhaltung und Sicherheit der vorhandenen App erfassen; anschließend kleine, nachvollziehbare Änderungen. Modularisierung/Vite/TypeScript sind Optionen für später, keine Übernahmevoraussetzungen.
