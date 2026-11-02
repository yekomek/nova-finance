# Risikoregister und Testbedarf

**Hinweis:** Alle folgenden Risiken sind aus dem Code abgeleitete Prüfanforderungen, **nicht** durch einen ausgeführten Browser-/Security-Test bestätigte Fehler.

| Priorität | Befund / Risiko | Quellbezug | Sichere Gegenmaßnahme / Test |
|---|---|---|---|
| P0 | ErrorBoundary bietet Button, der mit `localStorage.clear()` *den gesamten Local Storage des Origins* leert | Z. 139–151 | In separatem Testprofil prüfen; Änderung nur genehmigt; gezielte Schlüsselbehandlung statt globaler Löschung erwägen |
| P0 | Daten-Backup ist Export, kein im Code nachgewiesener Import. Eine neue Origin übernimmt Daten nicht automatisch | Z. 793–806 | Kein Restore in Originalprofil; erst isoliertes Importkonzept und Tests |
| P1 | `isValidData` verlangt mindestens eine Kategorie; andernfalls wird der gespeicherte Datenbestand verworfen | Z. 343–354; 415–422 | Testdatensatz mit leeren Kategorien und Datenmigration prüfen |
| P1 | `addExpense` gibt auch bei fehlgeschlagener Guthabenprüfung `true` zurück und schreibt eine fehlgeschlagene Transaktion; UX/Vertrag prüfen | Z. 549–570 | Erfolgs-/Fehlschlag- und Buchungsregeln fachlich definieren |
| P1 | Feedback zeigt „gesendet“, speichert aber nur im lokalen Speicher | Z. 1665–1680 | UI-Text/Verhalten abstimmen, keine Netzwerkannahme treffen |
| P1 | Zahlendarstellung und Berechnung erfolgen mit JS-Number; Rundungs-/Dezimal- und Datumsgrenzen nicht getestet | Z. 315–316; 537–571; 1179–1243 | Rechentests mit Beispieldaten; erwartetes Rundungsverfahren spezifizieren |
| P1 | Externe Bibliotheken über CDN; Offline-Nutzung/Supply-Chain-/Versionsstabilität prüfen | Z. 11; 31–32; 129–131 | In isoliertem Browser mit/ohne Internet testen; lokale Abhängigkeiten erst nach Freigabe |
| P2 | Balkendiagramm aggregiert Ausgaben nach Wochen-/Monats-/Jahres-Buckets; keine rollierende 30-Tage-Einnahmenkurve belegt | Z. 2104–2143 | Produktanforderung abgleichen; korrekte Datumslimits testen |
| P2 | Gauge zeigt verbrauchten Anteil in nach Schwellenwert gewählter Einzelfarbe statt permanent rot/blau | Z. 2065–2082 | Vor Änderung UI-Ziel und Überbudgetverhalten spezifizieren |

## Vorgeschlagene Smoke-Tests (nur mit synthetischen Daten)
1. Starten im eigens eingerichteten Browserprofil mit separatem Speicher.
2. Vergleich von Startseite, Diagrammen, Challenges, Rechner, Modals und Navigation mit Baseline.
3. Einzahlung und Ausgabe (inkl. ausreichendem/nicht ausreichendem Guthaben) und Saldo-/Summenänderungen.
4. Kategorie hinzufügen und löschen (inkl. Sperre bei gebuchten Ausgaben).
5. Sparziel befüllen/entnehmen; Wunsch erstellen, priorisieren, bearbeiten, abhaken.
6. Diagrammfilter Woche/Monat/Jahr; Stichtage Monatswechsel/Jahreswechsel.
7. Testbackup mit Testdaten erstellen, JSON prüfen, später in **eigener** Testumgebung importieren, falls Import explizit implementiert wird.
8. Browser-Konsole auf Laufzeitfehler prüfen; externe Bibliotheken als Laufzeitabhängigkeit dokumentieren.

**Nicht ausgeführt:** Es wurden bei der Erstellung dieses Übergabepakets keine Browser-, Unit-, Build- oder Integrations-Tests gestartet. `AGENTS.md` verlangt die saubere Trennung zwischen Codebefund und tatsächlicher Testevidenz.
