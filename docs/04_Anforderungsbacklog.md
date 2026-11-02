# Entwicklungsvorhaben – getrennt vom Iststand

**Herkunft:** Frühere explizite Nutzerwünsche im Projektgespräch (nicht als in Codex bereits implementiert oder endgültig priorisiert ausgegeben). Vor Umsetzung Detailkriterien erneut freigeben lassen.

| ID | Früher genannter Wunsch | Stand in der HTML-Baseline | Offene Fachentscheidung |
|---|---|---|---|
| NF-REQ-01 | Budget-Tacho mit **rot = benutzt** und **blau = verbleibend**, jeweils prozentual | `GaugeChart` nutzt je nach Prozentsatz eine einzelne Farbe: grün/gelb/rot (Z. 2065–2082) | Überbudget >100 %, negative/0-Budgets, Beschriftung, Animationsverhalten |
| NF-REQ-02 | **Grafischer Verlauf der letzten 30 Tage**, Einnahmen und Ausgaben | Einnahmen/Ausgaben vergleichend; Balken für **Ausgaben** gruppiert, aber kein rollierender 30-Tage-Doppelserienverlauf (Z. 2085–2206) | Tages-/Wochenwerte, Säule/Linie, rollierende inkl. heutiger Tag, Nulltage, Zeitzone |
| NF-REQ-03 | **Kompakte vertikale Kategorie-Karten**, Push-Nachrichten-ähnlich, mit Ausgaben je Kategorie | `HomePage` hat gestapelte Kategorien mit Ausgabensumme (Z. 1989–2019) | Welche optischen Unterschiede noch gewünscht sind, visuelles Referenzbild |
| NF-REQ-04 | **Neue Kategorie plus Geldbetrag/Budget hinzufügen** | `AddCategoryModal` enthält nur Name, Icon, Farbe; `categories[].amount` ist bereits Ausgabensumme (Z. 602–614; 1473–1524) | Separates `budgetLimit`-Feld statt Umdeutung von `amount`; Plan für Altbestände und UI |

## Priorisierungsregel
Dies ist ein *Anforderungs-Backlog*, kein Testprotokoll. Codex soll zunächst Iststand und offenen Änderungsumfang gegenüberstellen. Keine Anforderungen eigenmächtig als bereits erfüllt oder verbindlich priorisiert markieren. Nutzerfreigabe vor Implementierung.
