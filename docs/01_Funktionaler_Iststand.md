# Funktionaler Iststand aus der HTML-Datei

**Status:** Nur statische Codeprüfung; keine Funktionsgarantie und keine Browser-Testprotokolle.

| Funktion / Modul | Direkt belegte Implementierung | Codefundstelle (Baseline/Arbeitskopie) |
|---|---|---|
| Einstieg, 3 Hauptansichten | `AppShell` mit Start, Diagramme und Challenges | Z. 3300–3350; 3390 ff. |
| Kontostand und Transaktionen | `HomePage`, Listen, Einzahlen, Ausgabe, Löschdialoge | Z. 1888–2019; 537–600 |
| Einzahlung | Validierung positiver Beträge, neue Einnahmetransaktion, Saldo + Summe, Benachrichtigung | Z. 537–547 |
| Ausgabe | Validierung, Guthabenprüfung, fehlgeschlagene Transaktion möglich, Kategoriesummen | Z. 549–571 |
| Kategorieverwaltung | Anlegen (Name/Farbe/Icon), Löschschutz bei Ausgaben | Z. 602–630; 1473–1524 |
| Budget und Limits | Monatsbudget sowie Wochen-/Kategorienlimit; Hinweise bei 75 % und 100 % | Z. 751–774; 476–511; 1795–1809 |
| Diagramme | Einnahmen-Ausgaben-Vergleich, Donut, Halbkreis-Budget-Tacho, Balken | Z. 2023–2206; 2208–2570 |
| Ausgaben-Kategorien | Kompakte, vertikale Karten auf Startseite; dort bisher nur ausgegebene Summe | Z. 1989–2019 |
| Sparziele | Setzen/aktualisieren, Einzahlen in Sparziel, Entnahme | Z. 632–666 |
| Wunschliste | Hinzufügen, ändern, löschen, Priorität, erfüllte Wünsche | Z. 668–749; 2650 ff. |
| Challenges/Streak | 10 Challenge-Stufen und Streak-/Grace-Period-Berechnung | Z. 296–313; 357–382; 435–474 |
| Benachrichtigungen | Liste (max. 50), ungelesener Zähler, Pop-up | Z. 403–410; 1076–1123 |
| Taschenrechner | Grundrechenarten, Teilung, einfache Zinsrechnung | Z. 1126–1387 |
| Profil & Design | Profilname/Avatar, Dark Mode, Hintergrundfarben | Z. 776–790; 1563–1886 |
| Datenbackup | JSON-Export, aber keine gefundene JSON-Importfunktion | Z. 793–806; 1811–1825 |

## Bestehende vs. neue Anforderungen
Das Vorhandensein einer Funktion bedeutet **nicht**, dass alle zukünftigen Wünsche umgesetzt sind. Zum Beispiel ist die bestehende Gauge-Komponente schwellenwertfarbig (grün/gelb/rot, Z. 2065–2082), nicht als zweifarbiges Segment *genutzt rot/übrig blau* umgesetzt. Die Balkenkomponente aggregiert Ausgaben nach Woche/Monat/Jahr, ist aber kein rollierender 30-Tage-Einnahmen-Ausgaben-Verlauf (Z. 2104–2143). Kategorie-Anlegen kennt in der aktuellen Datenstruktur keinen separat vorgesehenen Kategorie-Budgetbetrag (`addCategory`, Z. 602–614).

## Unverifiziert
Laufzeitstabilität, präzise mobile Darstellung, Verhalten bei leerem/überlaufendem Speicher, Accessibility, Testdeckung, externes Backend und Eignung für produktive Finanzdaten sind **nicht** durch dieses Paket getestet.
