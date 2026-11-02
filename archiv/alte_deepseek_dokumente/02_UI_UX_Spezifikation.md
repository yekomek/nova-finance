# 02_UI_UX_Spezifikation.md

| | |
|---|---|
| **Dokumenttitel** | UI-/UX-Spezifikation – PWC-/Nova-Finance-App |
| **Dokument-ID** | 02 |
| **Version** | 0.1 (Entwurf / Gerüst) |
| **Status** | Unvollständig – keine belegbaren UI-/UX-Daten vorhanden |
| **Erstellungsdatum** | 2026-10-24 |
| **Erstellt durch** | KI-Assistenz (Dokumentationsauftrag) |
| **Sprache** | Deutsch |
| **Grundlage** | Projektauftrag (Gesamtauftrag) + Auftrag 2/6 (UI-/UX-Spezifikation) |

---

## 0. Dokumentationsgrundlage und zugängliche Quellen

| Quelle | Typ | Zugriff | Inhalt |
|---|---|---|---|
| `Projektauftrag Vollständige Dokumentation und.txt` | Hochgeladene Datei | Vollständig | Gesamt-Dokumentationsauftrag, Regeln, Dokumentenstruktur |
| `Auftrag 26 Vollständige UI-UX-Spezifikation.txt` | Hochgeladene Datei | Vollständig | Auftrag 2/6: Anforderungen an dieses Dokument |
| Frühere DeepSeek-Unterhaltungen | Chatverläufe | **Kein Zugriff** | Nicht einsehbar |
| Quellcode der App (UI-Komponenten) | Dateien | **Kein Zugriff** | Nicht vorhanden |
| Screenshots / Mockups / Figma-Dateien | Dateien | **Kein Zugriff** | Nicht vorhanden |
| Design-Tokens / Stylesheets / Theme-Dateien | Dateien | **Kein Zugriff** | Nicht vorhanden |
| `01_Funktionale_Spezifikation.md` | Schwesterdokument | Vorhanden, aber **inhaltlich leer** (0 % befüllt, keine Funktions-IDs vergeben) | Keine verknüpfbaren Anforderungen |

**Zentrale Feststellung:** Die beiden zugänglichen Dateien enthalten ausschließlich **Auftragsbeschreibungen** und **keine einzige inhaltliche Aussage über die tatsächliche Benutzeroberfläche** der PWC-/Nova-Finance-App. Es liegen weder Screens noch Farben, Komponenten, Routen, Breakpoints oder Design-Tokens vor.

Daraus folgt: In diesem Dokument kann **kein Screen, keine Komponente, kein Farbwert und keine Interaktion als VERIFIZIERT oder DOKUMENTIERT ausgewiesen werden**, ohne gegen die verbindliche Regel „Erfinde keine Screens, Farben, Komponenten oder Interaktionen“ zu verstoßen. Das Dokument ist daher ein **strukturiertes, belegbares Gerüst**.

**Ausdrücklicher Hinweis gemäß Auftrag Abschnitt 10:** Auf frühere Unterhaltungen, Screenshots und Quelldateien besteht **kein Zugriff**. Dies wird hiermit ausdrücklich festgehalten.

---

## 1. Zweck, Geltungsbereich und Abgrenzung

### 1.1 Zweck

Dokumentation sämtlicher bekannter Screens, Designvorgaben, Komponenten, Navigationsstrukturen, responsiven Verhaltensweisen, Datenvisualisierungen, UI-Zustände und Barrierefreiheitsaspekte der PWC-/Nova-Finance-App, so detailliert, dass eine andere KI die UI nachvollziehen, reproduzieren und weiterentwickeln kann (Auftrag 2/6, Abschnitt 1–11).

### 1.2 Geltungsbereich

- Visuelle und interaktive Schicht der App.
- Verknüpfung zu funktionalen Anforderungen aus `01_Funktionale_Spezifikation.md` (derzeit nicht möglich, siehe Abschnitt 9).

### 1.3 Abgrenzung

Nicht enthalten: funktionale Spezifikation (→ 01), Quellcode-Dokumentation (→ 03), technische Architektur (→ 04), Datenmodell (→ 05), Entwicklungsstand (→ 06).

### 1.4 Aktueller Befüllungsgrad

**0 %** – siehe Abschnitt 12.

---

## 2. Kennzeichnungs- und ID-Schema

### 2.1 Statuskennzeichnung (gemäß Gesamt-Projektauftrag Abschnitt 3)

| Kennzeichnung | Bedeutung |
|---|---|
| **VERIFIZIERT** | Direkt durch verfügbaren Quellcode oder eindeutige Quellen belegt. |
| **DOKUMENTIERT** | In der bisherigen Unterhaltung beschrieben, aber nicht technisch überprüft. |
| **GEPLANT** | Besprochen, aber nicht nachweislich implementiert. |
| **UNBEKANNT** | Nicht ausreichend belegbar. |

### 2.2 ID-Schema (Konvention für die künftige Befüllung)

| Präfix | Bedeutung | Beispiel |
|---|---|---|
| `SCR-` | Screen / Seite / Ansicht | `SCR-001` |
| `DLG-` | Dialog / Modal / Overlay | `DLG-001` |
| `CMP-` | UI-Komponente | `CMP-001` |
| `NAV-` | Navigationsknoten / Route | `NAV-001` |
| `VIZ-` | Datenvisualisierung / Diagramm | `VIZ-001` |
| `TOK-` | Design-Token (Farbe, Typo, Abstand) | `TOK-001` |
| `STA-` | UI-Zustand | `STA-001` |
| `A11Y-` | Barrierefreiheitsregel | `A11Y-001` |
| `BP-` | Breakpoint | `BP-001` |
| `OQ-` | Offene Frage | `OQ-001` |
| `L-` | Dokumentationslücke | `L-01` |

> Reine Namenskonvention. Es wird **keine** ID mit tatsächlichem Inhalt belegt, solange keine Quelle vorliegt.

### 2.3 Konsistenz mit Dokument 01

Die in `01_Funktionale_Spezifikation.md` festgelegten Präfixe (`F-`, `BR-`, `VAL-`, `ERR-`, `DEP-`, `OQ-`) werden unverändert übernommen. Da Dokument 01 **keine** Funktions-IDs enthält, können in Abschnitt 9 keine Verknüpfungen hergestellt werden.

---

## 3. Screen- und Seitenübersicht

### 3.1 Übersichtstabelle aller Screens/Dialoge/Overlays

| Screen-ID | Bezeichnung | Typ | Zweck | Status | Quelle |
|---|---|---|---|---|---|
| — | — | — | **Kein Screen belegbar** | UNBEKANNT | Auftragsdateien enthalten keine Screenbeschreibung |

**Ergebnis:** Es kann kein Screen dokumentiert werden.

### 3.2 Steckbrief-Vorlage je Screen (für spätere Befüllung)

Gemäß Auftrag 2/6 Abschnitt 1 wird pro Screen folgendes Schema festgelegt:

```markdown
### SCR-XXX – <Bezeichnung>

| Feld | Inhalt |
|---|---|
| Screen-ID | SCR-XXX |
| Typ | Seite / Ansicht / Dialog / Overlay |
| Status | VERIFIZIERT / DOKUMENTIERT / GEPLANT / UNBEKANNT |
| Quelle | Datei + Pfad / Screenshot-ID / Nachrichtenreferenz |

**Zweck und Funktionsumfang**
<…>

**Aufbau und visuelle Hierarchie**
<…>

**Enthaltene UI-Komponenten**
- CMP-XXX: <…>

**Angezeigte Informationen und Kennzahlen**
| Kennzahl | Datenquelle | Format | Quelle |
|---|---|---|---|

**Benutzeraktionen und Interaktionen**
| Aktion | Auslöser | Reaktion | Quelle |
|---|---|---|---|

**Navigation zu anderen Screens**
- NAV-XXX: <…>

**Abhängigkeiten zu Daten und Funktionen**
- F-XXX / DEP-XXX: <…>

**Responsive Verhalten**
| Viewport | Verhalten | Quelle |
|---|---|---|

**Implementierungsstatus**
<…>
```

> Dies ist eine Strukturvorlage, **keine** Screenbeschreibung.

---

## 4. Layout und Designsystem

### 4.1 Farbschema

| Token-ID | Name | HEX | RGB | Verwendung | Status | Quelle |
|---|---|---|---|---|---|---|
| — | — | — | — | **Kein Farbwert belegbar** | UNBEKANNT | — |

### 4.2 Typografie

| Token-ID | Element | Schriftart | Größe | Stärke | Zeilenhöhe | Status | Quelle |
|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | **Keine Typografie belegbar** | UNBEKANNT |

### 4.3 Abstände, Raster, Container

| Token-ID | Eigenschaft | Wert | Status | Quelle |
|---|---|---|---|---|
| — | — | **Keine Abstands-/Rasterwerte belegbar** | UNBEKANNT | — |

### 4.4 Rahmen, Rundungen, Schatten

| Token-ID | Eigenschaft | Wert | Status | Quelle |
|---|---|---|---|---|
| — | — | **Keine Werte belegbar** | UNBEKANNT | — |

### 4.5 Icons und Icon-Bibliothek

| Aspekt | Wert | Status | Quelle |
|---|---|---|---|
| Verwendete Bibliothek | **Nicht belegbar** | UNBEKANNT | — |

### 4.6 Buttons, Eingabefelder, Karten, Listen

| Elementtyp | Varianten | Status | Quelle |
|---|---|---|---|
| — | **Keine Varianten belegbar** | UNBEKANNT | — |

### 4.7 Dark Mode / Light Mode

| Modus | Vorhanden? | Status | Quelle |
|---|---|---|---|
| Light Mode | **Nicht belegbar** | UNBEKANNT | — |
| Dark Mode | **Nicht belegbar** | UNBEKANNT | — |

### 4.8 Design-Tokens und globale Styles

| Aspekt | Wert | Status | Quelle |
|---|---|---|---|
| Token-Datei / Theme-Datei | **Nicht belegbar** | UNBEKANNT | — |

> **Wichtiger Hinweis:** Es wird bewusst **kein** plausibler Finance-App-Standard (z. B. Blautöne, Tabellen-Layouts, „typische“ Dashboard-Karten) angenommen. Jeder Farbwert, jede Schriftgröße und jeder Abstand wäre ohne Quelle erfunden.

---

## 5. Komponenten-Spezifikation

### 5.1 Komponentenübersicht

| Komponenten-ID | Name | Zweck | Status | Quelle |
|---|---|---|---|---|
| — | — | **Keine Komponente belegbar** | UNBEKANNT | — |

> Der Auftrag (Abschnitt 3) nennt beispielhaft „Dashboard-, Finanz-, Budget-, Kategorien-, Transaktions- und Visualisierungskomponenten“. Diese Aufzählung ist eine **Auftragsformulierung**, kein Beleg dafür, dass solche Komponenten tatsächlich existieren. Sie werden daher **nicht** als Komponenten dokumentiert.

### 5.2 Komponenten-Steckbrief-Vorlage

```markdown
### CMP-XXX – <Name>

| Feld | Inhalt |
|---|---|
| Komponenten-ID | CMP-XXX |
| Status | VERIFIZIERT / DOKUMENTIERT / GEPLANT / UNBEKANNT |
| Quelle | Datei + Pfad |

**Zweck**
<…>

**Aufbau und enthaltene Elemente**
<…>

**Eigenschaften / Parameter**
| Parameter | Typ | Pflicht | Default | Quelle |
|---|---|---|---|---|

**Datenquellen**
<…>

**Darstellung und Styling**
<…>

**Benutzerinteraktionen**
<…>

**Zustände und Varianten**
<…>

**Validierungen und Fehlermeldungen**
<…>

**Zugehörige Quellcodedateien**
<…>
```

---

## 6. Navigation und Benutzerführung

### 6.1 Navigationsstruktur

**Keine Navigationsstruktur belegbar.** Es sind keine Routen, Menüs, Seitenwechsel oder Dialoge dokumentiert.

### 6.2 Mermaid-Diagramm (Platzhalter, nicht belegt)

Der Auftrag fordert „nach Möglichkeit“ ein Mermaid-Diagramm. Da keine Navigation belegbar ist, wird **keine** erfundene Struktur gezeichnet. Das folgende Diagramm enthält ausschließlich einen expliziten Nicht-Beleg-Knoten:

```mermaid
flowchart TD
    A["Navigation: UNBEKANNT<br/>keine Quelle vorhanden"]:::unknown
    classDef unknown fill:#eee,stroke:#999,stroke-dasharray: 5 5,color:#555
```

> Dieses Diagramm ist **kein** Navigationsmodell der App, sondern der belegbare Nachweis, dass keine Navigation dokumentierbar ist. Es wird nach Quellenvorlage durch das tatsächliche Modell ersetzt.

### 6.3 Menüführung, Routen, Formulare, Dialoge, Feedback

| Aspekt | Belegbarkeit | Status |
|---|---|---|
| Menüstruktur | keine Quelle | UNBEKANNT |
| Routen / URLs | keine Quelle | UNBEKANNT |
| Benutzerabläufe | keine Quelle | UNBEKANNT |
| Formulare | keine Quelle | UNBEKANNT |
| Dialoge / Bestätigungen | keine Quelle | UNBEKANNT |
| Zurück-Navigation | keine Quelle | UNBEKANNT |
| Feedback nach Aktionen | keine Quelle | UNBEKANNT |

---

## 7. Responsive Design

### 7.1 Breakpoints

| Breakpoint-ID | Breite | Zielgerät | Status | Quelle |
|---|---|---|---|---|
| — | — | **Kein Breakpoint belegbar** | UNBEKANNT | — |

Gemäß Auftrag (Abschnitt 5) werden **keine** nicht belegten Breakpoints erfunden.

### 7.2 Darstellung je Geräteklasse

| Geräteklasse | Layout | Navigation | Interaktionsmuster | Status |
|---|---|---|---|---|
| Desktop | **Nicht belegbar** | — | — | UNBEKANNT |
| Tablet | **Nicht belegbar** | — | — | UNBEKANNT |
| Smartphone | **Nicht belegbar** | — | — | UNBEKANNT |

---

## 8. Diagramme und Datenvisualisierungen

### 8.1 Visualisierungsübersicht

| Visualisierungs-ID | Diagrammtyp | Datenquelle | Status | Quelle |
|---|---|---|---|---|
| — | — | **Keine Visualisierung belegbar** | UNBEKANNT | — |

### 8.2 Steckbrief-Vorlage je Visualisierung

```markdown
### VIZ-XXX – <Name>

| Feld | Inhalt |
|---|---|
| Visualisierungs-ID | VIZ-XXX |
| Status | VERIFIZIERT / DOKUMENTIERT / GEPLANT / UNBEKANNT |
| Quelle | Datei + Pfad |

**Diagrammtyp**
<…>

**Datenquelle und Datenzuordnung**
<…>

**Berechnungsgrundlage**
<…>

**Farben und Legenden**
<…>

**Beschriftungen und Zahlenformate**
<…>

**Aktualisierungsverhalten**
<…>

**Benutzerinteraktionen**
<…>

**Verhalten bei fehlenden Daten**
<…>

**Responsive Darstellung**
<…>
```

> Der Auftrag nennt „vorhandene Datenvisualisierungen“. Es ist **keine** vorhanden belegbar. Es werden keine Diagrammtypen (Balken, Linie, Donut, …) angenommen.

---

## 9. UI-Zustände und Fehlerbehandlung

### 9.1 Zustandsübersicht je Komponente

| Komponenten-ID | Initial | Normal | Laden | Leer | Fehler | Deaktiviert | Erfolg | Status |
|---|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | — | **Kein Zustand belegbar** (UNBEKANNT) |

### 9.2 Eingabevalidierung und visuelles Feedback

| Aspekt | Belegbarkeit | Status |
|---|---|---|
| Feldvalidierung | keine Quelle | UNBEKANNT |
| Fehlermeldungstexte | keine Quelle | UNBEKANNT |
| Visuelles Feedback (Hover/Focus/Active) | keine Quelle | UNBEKANNT |
| Erfolgs-/Bestätigungsmeldungen | keine Quelle | UNBEKANNT |

---

## 10. Barrierefreiheit und Bedienbarkeit

| A11Y-ID | Aspekt | Vorhanden / vereinbart? | Status | Quelle |
|---|---|---|---|---|
| A11Y-001 | Tastaturbedienung | **Nicht belegbar** | UNBEKANNT | — |
| A11Y-002 | Fokuszustände | **Nicht belegbar** | UNBEKANNT | — |
| A11Y-003 | Screenreader-Unterstützung | **Nicht belegbar** | UNBEKANNT | — |
| A11Y-004 | Kontrast / Lesbarkeit | **Nicht belegbar** | UNBEKANNT | — |
| A11Y-005 | Touch-Bedienung | **Nicht belegbar** | UNBEKANNT | — |
| A11Y-006 | Verständlichkeit von Icons/Meldungen | **Nicht belegbar** | UNBEKANNT | — |

> Nicht implementierte oder nicht überprüfbare Eigenschaften werden gemäß Auftrag ausdrücklich als **UNBEKANNT** gekennzeichnet.

---

## 11. Bezug zur funktionalen Spezifikation

### 11.1 Verknüpfung Screens/Komponenten ↔ Anforderungen

| UI-Element | Zugehörige Anforderung aus 01 | Status |
|---|---|---|
| — | **Keine Verknüpfung möglich** | UNBEKANNT |

**Begründung:** `01_Funktionale_Spezifikation.md` enthält **keine** Funktions-IDs (0 % befüllt). Es können daher keine IDs „unverändert übernommen“ werden.

### 11.2 UI-Elemente ohne dokumentierte Funktion

**Nicht bestimmbar** – es sind keine UI-Elemente belegbar.

### 11.3 Funktionen ohne bekannte Benutzeroberfläche

**Nicht bestimmbar** – es sind keine Funktionen belegbar.

---

## 12. Widersprüche, Lücken und offene Fragen

### 12.1 Widersprüche

| Thema | Widerspruch | Belegbarkeit |
|---|---|---|
| — | **Keine Widersprüche belegbar** | — |

### 12.2 Bekannte Lücken

| Lücke | Beschreibung | Auswirkung |
|---|---|---|
| L-01 | Kein Zugriff auf frühere DeepSeek-Unterhaltungen | Frühere Designentscheidungen nicht berücksichtigbar |
| L-02 | Kein Zugriff auf UI-Quellcode | Keine Komponente/Farbe/Route als VERIFIZIERT belegbar |
| L-03 | Kein Zugriff auf Screenshots/Mockups | Kein Screen, kein Layout belegbar |
| L-04 | Kein Zugriff auf Design-Tokens/Theme | Keine Farben, Typografie, Abstände belegbar |
| L-05 | Dokument 01 inhaltlich leer | Keine Verknüpfung UI ↔ Funktion möglich |
| L-06 | Auftragsdateien enthalten keine App-Inhalte | Keine inhaltliche Grundlage |

### 12.3 Offene Fragen (OQ)

| ID | Frage | Erforderliche Quelle |
|---|---|---|
| OQ-001 | Welche Screens existieren? | Screenshots / UI-Code |
| OQ-002 | Welches Farbschema und welche Typografie gelten? | Theme-Datei / Stylesheet / Screenshots |
| OQ-003 | Welche Komponenten existieren und wie sind sie aufgebaut? | UI-Quellcode |
| OQ-004 | Wie ist die Navigation strukturiert? | Routing-Dateien / Screenshots |
| OQ-005 | Welche Breakpoints gelten? | CSS/Media-Queries |
| OQ-006 | Welche Datenvisualisierungen existieren? | UI-Code / Screenshots |
| OQ-007 | Welche UI-Zustände (Laden/Leer/Fehler) sind implementiert? | UI-Code |
| OQ-008 | Welche Barrierefreiheitsregeln gelten? | A11y-Dokument / Code |
| OQ-009 | Gibt es Dark Mode? | Theme-Datei |
| OQ-010 | Welche Designentscheidungen wurden in früheren Chats getroffen? | Zitate/Nachrichten-IDs |

---

## 13. Verweise auf andere Dokumente

| Dokument | Beziehung |
|---|---|
| `01_Funktionale_Spezifikation.md` | Funktionale Anforderungen (derzeit ohne IDs) |
| `03_Quellcode_Dokumentation.md` | Belege für UI-Code |
| `04_Technische_Architektur.md` | Technischer Rahmen, Routing |
| `05_Datenmodell.md` | Datenquellen für Anzeigen/Visualisierungen |
| `06_Entwicklungsstand.md` | Implementierungsstatus je Screen/Komponente |

> Alle Verweise derzeit **inhaltlich leer**.

---

## 14. Anleitung zur Vervollständigung

Zur Befüllung dieses Dokuments werden benötigt (jeweils mit Quellenangabe):

1. **Screenshots oder Mockups** aller Screens/Dialoge/Overlays.
2. **UI-Quellcode** (Komponenten, Styles, Theme-Dateien).
3. **Routing-/Navigationsdefinitionen**.
4. **Design-Tokens / Stylesheets** (Farben, Typografie, Abstände, Breakpoints).
5. **Diagramm-/Visualisierungscode** inkl. Datenzuordnung.
6. **A11y-Dokumentation** oder entsprechende Codeattribute.
7. **Chat-Zitate/IDs** zu Designentscheidungen.
8. **Befülltes Dokument 01** für die Verknüpfung in Abschnitt 11.

---

## 15. Vollständigkeits- und Unsicherheitsbewertung

### 15.1 Vollständigkeit

| Kriterium | Bewertung |
|---|---|
| Screens dokumentiert | **0 %** |
| Designsystem dokumentiert | **0 %** |
| Komponenten dokumentiert | **0 %** |
| Navigation dokumentiert | **0 %** |
| Responsive Design dokumentiert | **0 %** |
| Visualisierungen dokumentiert | **0 %** |
| UI-Zustände dokumentiert | **0 %** |
| Barrierefreiheit dokumentiert | **0 %** |
| Verknüpfung zu Dokument 01 | **0 %** |
| **Gesamtvollständigkeit** | **0 %** |

### 15.2 Unsicherheit

| Aspekt | Bewertung |
|---|---|
| Sicherheit der Aussage „keine UI belegbar“ | **Hoch** – durch Quellenlage gedeckt |
| Sicherheit über tatsächliche UI der App | **Nicht bewertbar** |
| Risiko der Erfindung von UI-Elementen | **Vermieden** – bewusst keine Annahmen getroffen |

### 15.3 Erklärung

Das Dokument erfüllt die **Formvorgaben** aus Auftrag 2/6 (alle geforderten Kapitel, Tabellen, Statuskennzeichnung, Mermaid-Platzhalter, Lücken, offene Fragen, Verweise, Abschlussbewertung). Es erfüllt **nicht** die inhaltliche Erwartung, weil keine UI-/UX-Quellen zugänglich sind. Eine inhaltliche Befüllung ohne Quellen würde gegen die verbindlichen Regeln (Auftrag 2/6, Abschnitt 10) verstoßen.

**Empfehlung:** Gerüst nach Bereitstellung der in Abschnitt 14 genannten Materialien befüllen. Erst dann ist dieses Dokument als eigenständige technische UI-/UX-Spezifikation gemäß Auftrag verwendbar.

---

**Ende des Dokuments `02_UI_UX_Spezifikation.md` (Version 0.1, Entwurf).**