# 05_Datenmodell.md

| | |
|---|---|
| **Dokumenttitel** | Datenmodell – PWC-/Nova-Finance-App |
| **Dokument-ID** | 05 |
| **Version** | 0.1 (Entwurf / Gerüst) |
| **Status** | Unvollständig – keine belegbaren Datenmodellinformationen vorhanden |
| **Erstellungsdatum** | 2026-10-24 |
| **Erstellt durch** | KI-Assistenz (Dokumentationsauftrag) |
| **Sprache** | Deutsch |
| **Grundlage** | Gesamt-Projektauftrag + Auftrag 5/6 (Datenmodell) |

---

## 0. Dokumentationsgrundlage und zugängliche Quellen

| Quelle | Typ | Zugriff | Inhalt |
|---|---|---|---|
| `Projektauftrag Vollständige Dokumentation und.txt` | Datei | Vollständig | Gesamt-Dokumentationsauftrag, Regeln |
| `Auftrag 26 Vollständige UI-UX-Spezifikation.txt` | Datei | Vollständig | Auftrag 2/6 |
| `Auftrag 36 Vollständige Quellcode-.txt` | Datei | Vollständig | Auftrag 3/6 |
| `Auftrag 46 Vollständige technische Architektur.txt` | Datei | Vollständig | Auftrag 4/6 |
| `Auftrag 56 Vollständiges Datenmodell der PWC-.txt` | Datei | Vollständig | Auftrag 5/6: Anforderungen an dieses Dokument |
| Frühere DeepSeek-Unterhaltungen | Chatverläufe | **Kein Zugriff** | Nicht einsehbar |
| Quellcode / Projektstruktur | Dateien | **Kein Zugriff** | Nicht vorhanden |
| Datenbankschemata / Migrationen | Dateien | **Kein Zugriff** | Nicht vorhanden |
| Typdefinitionen / Modelldateien | Dateien | **Kein Zugriff** | Nicht vorhanden |
| `01_Funktionale_Spezifikation.md` | Schwesterdokument | Vorhanden, aber **inhaltlich leer** (keine Funktions-IDs) | Keine Verknüpfung möglich |
| `02_UI_UX_Spezifikation.md` | Schwesterdokument | Vorhanden, aber **inhaltlich leer** (keine Komponenten-IDs) | Keine Verknüpfung möglich |
| `03_Quellcode_Dokumentation.md` | Schwesterdokument | Vorhanden, aber **inhaltlich leer** (0 Quelldateien) | Keine Verknüpfung möglich |
| `04_Technische_Architektur.md` | Schwesterdokument | Vorhanden, aber **inhaltlich leer** (keine ARCH-/MOD-IDs) | Keine Verknüpfung möglich |

**Zentrale Feststellung:** Die zugänglichen Dateien enthalten ausschließlich **Auftragsbeschreibungen**. Es sind **keine** Quellcode-, Datenmodell-, Schemadefinitions-, Typ- oder Migrationsdateien der PWC-/Nova-Finance-App zugänglich. Die Schwesterdokumente 01–04 haben **keine** verknüpfbaren IDs belegt.

Daraus folgt zwingend: In diesem Dokument kann **keine** Entität, **kein** Attribut, **keine** Beziehung, **keine** Speichertechnologie und **keine** Berechnungsformel als VERIFIZIERT, DOKUMENTIERT oder REKONSTRUIERT ausgewiesen werden. Eine inhaltliche Befüllung würde gegen die verbindlichen Qualitätsregeln (Auftrag 5/6, Abschnitt 18) verstoßen.

---

## 1. Zweck, Geltungsbereich und Abgrenzung

### 1.1 Zweck

Vollständige, technisch präzise und nachvollziehbare Dokumentation des aktuellen Datenmodells, damit ChatGPT Entitäten, Beziehungen, Speicherung, Berechnungsgrundlagen, Datenintegrität und Erweiterungsrisiken verstehen und kontrolliert weiterentwickeln kann (Auftrag 5/6, Zielsetzung, Abschnitte 1–20).

### 1.2 Geltungsbereich

Datenmodellkonzept, Entitätenkatalog, Attributdefinitionen, finanzielle Datenstrukturen, Geldbeträge/Währungen, Beziehungen, Persistenz, Lebenszyklus, berechnete Daten, Zeit-/Datumsmodell, Validierung, Konsistenz/Transaktionen, Migration, Datenschutz, Beispieldaten, Quellcodezuordnung, Abgleich mit Spezifikationen, Abschlussübersicht.

### 1.3 Abgrenzung

Funktionale Spezifikation (→ 01), UI/UX (→ 02), Quellcode-Inventar (→ 03), Technische Architektur (→ 04), Entwicklungsstand (→ 06).

### 1.4 Aktueller Befüllungsgrad

**0 %** – siehe Abschnitt 19.

---

## 2. Kennzeichnungs- und ID-Schema

### 2.1 Statuskennzeichnung (Auftrag 5/6, Abschnitt 18)

| Kennzeichnung | Bedeutung |
|---|---|
| **VERIFIZIERT** | Im zugänglichen Originalcode nachweisbar. |
| **DOKUMENTIERT** | In zugänglichen Unterhaltungen beschrieben. |
| **REKONSTRUIERT** | Aus nachweisbaren Fragmenten zusammengesetzt. |
| **GEPLANT** | Besprochen, aber nicht implementiert. |
| **UNBEKANNT** | Nicht verfügbar oder nicht überprüfbar. |

### 2.2 ID-Schema (Konvention)

| Präfix | Bedeutung | Beispiel |
|---|---|---|
| `ENT-` | Entität | `ENT-001` |
| `ATTR-` | Attribut (pro Entität fortlaufend) | `ATTR-001` |
| `REL-` | Beziehung | `REL-001` |
| `STORE-` | Speichermechanismus | `STORE-001` |
| `OP-` | Datenoperation | `OP-001` |
| `CALC-` | Berechnete/aggregierte Daten | `CALC-001` |
| `VAL-` | Datenvalidierungsregel (konsistent zu Dokument 01) | `VAL-001` |
| `MIG-` | Migration | `MIG-001` |
| `PRIV-` | Datenschutz-/Sicherheitsaspekt | `PRIV-001` |
| `TC-` | Testfall | `TC-001` |
| `SRC-` | Quelldatei (konsistent zu Dokument 03) | `SRC-001` |
| `OQ-` | Offene Frage | `OQ-001` |
| `L-` | Dokumentationslücke | `L-01` |

> Reine Namenskonvention. Es wird **keine** ID mit tatsächlichem Inhalt belegt, solange keine Quelle vorliegt.

---

## 3. Gesamtübersicht des Datenmodells (Auftrag 5/6, Abschnitt 1)

### 3.1 Datenmodellkonzept

| Aspekt | Belegbarer Wert | Status |
|---|---|---|
| Verwendetes Datenmodell (relational, dokumentorientiert, key-value, in-memory, …) | **Nicht belegbar** | UNBEKANNT |
| Grundlegendes Konzept | **Nicht belegbar** | UNBEKANNT |

### 3.2 Bereichsübersicht

| Bereich | Belegbarkeit | Status |
|---|---|---|
| Vorhandene Entitäten | keine Quelle | UNBEKANNT |
| Beziehungen | keine Quelle | UNBEKANNT |
| Primäre Daten | keine Quelle | UNBEKANNT |
| Abgeleitete Daten | keine Quelle | UNBEKANNT |
| Temporäre Daten | keine Quelle | UNBEKANNT |
| Persistierte Daten | keine Quelle | UNBEKANNT |
| Datenquellen | keine Quelle | UNBEKANNT |
| Datenverantwortlichkeiten | keine Quelle | UNBEKANNT |
| Technische Grenzen der Datenhaltung | keine Quelle | UNBEKANNT |

### 3.3 Entitätenübersicht

| ENT-ID | Entitätsname | Fachliche Bedeutung | Technischer Name | Status | Quelle |
|---|---|---|---|---|---|
| — | — | — | **Keine Entität belegbar** | UNBEKANNT | — |

**Ergebnis:** Es kann keine Entität dokumentiert werden.

### 3.4 Steckbrief-Vorlage je Entität (für spätere Befüllung)

```markdown
### ENT-XXX – <Entitätsname>

| Feld | Inhalt |
|---|---|
| ENT-ID | ENT-XXX |
| Status | VERIFIZIERT / DOKUMENTIERT / REKONSTRUIERT / GEPLANT / UNBEKANNT |
| Quelle | Datei + Pfad / Nachrichtenreferenz |

**Fachliche Bedeutung**
<…>

**Technischer Name**
<…>

**Zugehörige Quelldateien**
- SRC-XXX: <…>

**Attribute und Datentypen**
siehe Attributtabelle

**Pflicht-/optionale Felder**
<…>

**Standardwerte**
<…>

**Eindeutigkeitsregeln**
<…>

**Identifikatoren / Schlüssel**
<…>

**Beziehungen zu anderen Entitäten**
- REL-XXX: <…>

**Validierungsregeln**
- VAL-XXX: <…>

**Lebenszyklus**
<…>

**Speicherort**
- STORE-XXX: <…>

**Implementierungsstatus**
<…>
```

> Strukturvorlage, **keine** Entität.

---

## 4. Vollständiger Entitätenkatalog (Auftrag 5/6, Abschnitt 2)

### 4.1 Katalog

**Es ist keine Entität belegbar.** Der Katalog ist leer.

### 4.2 Attributdefinitionen (Auftrag 5/6, Abschnitt 3)

**Es sind keine Attribute belegbar.** Die Attributtabelle ist leer.

| ATTR-ID | ENT-ID | Attributname | Datentyp | Beschreibung | Pflicht | Default | Wertebereich | Status | Quelle |
|---|---|---|---|---|---|---|---|---|---|
| — | — | — | — | **Kein Attribut belegbar** | — | — | — | UNBEKANNT | — |

### 4.3 Vorlage Attributtabelle (für spätere Befüllung)

```markdown
### Attribute von ENT-XXX – <Entitätsname>

| ATTR-ID | Attributname | Datentyp | Beschreibung | Pflicht | Default | Zulässige Werte | Wertebereich | Format | Validierung | Null-Behandlung | Fachliche Bedeutung | Verwendung in Berechnungen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ATTR-XXX | <name> | <typ> | <…> | ja/nein | <…> | <…> | <…> | <…> | VAL-XXX | <…> | <…> | CALC-XXX |
```

> Unterscheidung „technisch erzwungen“ (z. B. Not-Null-Constraint) vs. „fachlich dokumentiert“ (z. B. Fachkonzept) wird bei tatsächlicher Befüllung ergänzt.

---

## 5. Finanzielle Datenstrukturen (Auftrag 5/6, Abschnitt 4)

Der Auftrag nennt **beispielhaft** mögliche Strukturen. Dies ist **kein Beleg** für deren Existenz. Es wird **keine** der folgenden Strukturen dokumentiert, solange keine Quelle vorliegt.

| Struktur | Vorhanden? | Status | Quelle |
|---|---|---|---|
| Konten | **Nicht belegbar** | UNBEKANNT | — |
| Buchungen | **Nicht belegbar** | UNBEKANNT | — |
| Transaktionen | **Nicht belegbar** | UNBEKANNT | — |
| Einnahmen | **Nicht belegbar** | UNBEKANNT | — |
| Ausgaben | **Nicht belegbar** | UNBEKANNT | — |
| Einzahlungen | **Nicht belegbar** | UNBEKANNT | — |
| Auszahlungen | **Nicht belegbar** | UNBEKANNT | — |
| Kategorien | **Nicht belegbar** | UNBEKANNT | — |
| Budgets | **Nicht belegbar** | UNBEKANNT | — |
| Budgetgrenzen | **Nicht belegbar** | UNBEKANNT | — |
| Salden | **Nicht belegbar** | UNBEKANNT | — |
| Finanzielle Auswertungen | **Nicht belegbar** | UNBEKANNT | — |
| Sparziele | **Nicht belegbar** | UNBEKANNT | — |
| Wiederkehrende Buchungen | **Nicht belegbar** | UNBEKANNT | — |

> Insbesondere wird **nicht** angenommen, dass eine „Transaktion“ existiert, dass ein „Saldo“ berechnet wird oder dass „Budgets“ und „Kategorien“ in einer bestimmten Beziehung stehen. Solche Aussagen wären ohne Quelle erfunden.

---

## 6. Geldbeträge, Währungen und numerische Genauigkeit (Auftrag 5/6, Abschnitt 5)

| Aspekt | Belegbarkeit | Status |
|---|---|---|
| Verwendete numerische Datentypen (Integer, Float, Decimal, string) | keine Quelle | UNBEKANNT |
| Währungscodes | keine Quelle | UNBEKANNT |
| Speicherung von Beträgen (Cents, Dezimal, String) | keine Quelle | UNBEKANNT |
| Verwendung von Dezimalzahlen oder Ganzzahlen | keine Quelle | UNBEKANNT |
| Behandlung von Nachkommastellen | keine Quelle | UNBEKANNT |
| Rundungsregeln | keine Quelle | UNBEKANNT |
| Vorzeichenkonventionen | keine Quelle | UNBEKANNT |
| Negative/positive Werte | keine Quelle | UNBEKANNT |
| Behandlung von Nullbeträgen | keine Quelle | UNBEKANNT |
| Grenzwerte | keine Quelle | UNBEKANNT |
| Formatierung von Währungswerten | keine Quelle | UNBEKANNT |
| Währungsumrechnung | keine Quelle | UNBEKANNT |

> Gemäß Auftrag 5/6 Abschnitt 5 werden **keine** Rundungsregeln oder Währungsmechanismen erfunden. Es wird **keine** Aussage über Risiken bei Geldbeträgen getroffen, da ohne Quelle keine Risiken belegbar sind.

---

## 7. Beziehungen und referenzielle Integrität (Auftrag 5/6, Abschnitt 6)

### 7.1 Beziehungsübersicht

| REL-ID | Von ENT- | Zu ENT- | Typ (1:1, 1:n, n:m) | Fremdschlüssel/Referenz | Löschregel | Status | Quelle |
|---|---|---|---|---|---|---|---|
| — | — | — | **Keine Beziehung belegbar** | — | — | UNBEKANNT | — |

### 7.2 ER-Diagramm

Da keine Entitäten und Beziehungen belegbar sind, wird **kein** erfundenes ER-Diagramm gezeichnet. Das folgende Diagramm enthält ausschließlich einen Nicht-Beleg-Knoten:

```mermaid
erDiagram
    UNBEKANNT {
        string hinweis "Keine Entität belegbar"
    }
```

> Platzhalter, kein Datenmodell.

### 7.3 Alternative Referenzierungsmechanismen

Falls keine relationale Datenbank verwendet wird, so sind auch **keine** alternativen Referenzierungs- oder Verschachtelungsmechanismen belegbar (UNBEKANNT).

---

## 8. Speicherung und Persistenz (Auftrag 5/6, Abschnitt 7)

| STORE-ID | Aspekt | Belegbarkeit | Status |
|---|---|---|---|
| STORE-001 | Datenbanktechnologie | keine Quelle | UNBEKANNT |
| STORE-002 | Tabellen/Collections | keine Quelle | UNBEKANNT |
| STORE-003 | Browser-Speicher | keine Quelle | UNBEKANNT |
| STORE-004 | Lokale Dateien | keine Quelle | UNBEKANNT |
| STORE-005 | Serialisierung/Deserialisierung | keine Quelle | UNBEKANNT |
| STORE-006 | Persistierte Anwendungszustände | keine Quelle | UNBEKANNT |
| STORE-007 | Speicherformate | keine Quelle | UNBEKANNT |
| STORE-008 | Schlüsselstrukturen | keine Quelle | UNBEKANNT |
| STORE-009 | Datenzugriffsmethoden | keine Quelle | UNBEKANNT |
| STORE-010 | Speicherinitialisierung | keine Quelle | UNBEKANNT |
| STORE-011 | Datenaktualisierung | keine Quelle | UNBEKANNT |
| STORE-012 | Datenlöschung | keine Quelle | UNBEKANNT |
| STORE-013 | Fehlerbehandlung | keine Quelle | UNBEKANNT |

> Es werden **keine** konkreten Speichernamen, Schlüssel, Dateipfade oder Schemata genannt (Auftrag 5/6, Abschnitt 7).

---

## 9. Datenlebenszyklus und Datenoperationen (Auftrag 5/6, Abschnitt 8)

### 9.1 Operationenübersicht

| OP-ID | Entität | Operation (Create/Read/Update/Delete) | Auslöser | Status | Quelle |
|---|---|---|---|---|---|
| — | — | — | **Keine Operation belegbar** | UNBEKANNT | — |

### 9.2 Lebenszyklus-Vorlage je Entität

```markdown
### Lebenszyklus ENT-XXX – <Entitätsname>

1. **Erstellung:** <…>
2. **Initialisierung:** <…>
3. **Validierung:** <VAL-…>
4. **Speicherung:** <STORE-…>
5. **Abruf:** <…>
6. **Verarbeitung:** <…>
7. **Aktualisierung:** <…>
8. **Löschung:** <…>
9. **Fehlerbehandlung:** <…>
10. **Auswirkungen auf abhängige Daten:** <REL-…>
```

### 9.3 Sequenzdiagramme

**Keine Sequenzdiagramme belegbarer Operationen möglich.** Es wird kein erfundenes Sequenzdiagramm gezeichnet.

```mermaid
sequenceDiagram
    participant A as "Unbekannt"
    Note over A: Keine belegbare Datenoperation vorhanden (UNBEKANNT)
```

---

## 10. Berechnete und aggregierte Daten (Auftrag 5/6, Abschnitt 9)

### 10.1 Berechnungsübersicht

| CALC-ID | Zweck | Eingabedaten | Formel | Status | Quelle |
|---|---|---|---|---|---|
| — | — | — | **Keine Berechnung belegbar** | UNBEKANNT | — |

### 10.2 Kategorien

| Kategorie | Belegbarkeit | Status |
|---|---|---|
| Kontostände | keine Quelle | UNBEKANNT |
| Summierte Einnahmen | keine Quelle | UNBEKANNT |
| Summierte Ausgaben | keine Quelle | UNBEKANNT |
| Budgetverbrauch | keine Quelle | UNBEKANNT |
| Verbleibendes Budget | keine Quelle | UNBEKANNT |
| Prozentuale Budgetauslastung | keine Quelle | UNBEKANNT |
| Kategoriebezogene Auswertungen | keine Quelle | UNBEKANNT |
| Zeitbasierte Finanzstatistiken | keine Quelle | UNBEKANNT |

### 10.3 Steckbrief-Vorlage je Berechnung

```markdown
### CALC-XXX – <Zweck>

| Feld | Inhalt |
|---|---|
| CALC-ID | CALC-XXX |
| Status | VERIFIZIERT / DOKUMENTIERT / REKONSTRUIERT / GEPLANT / UNBEKANNT |
| Quelle | Datei + Pfad |

**Eingabedaten**
<…>

**Datenquellen**
<…>

**Filterregeln**
<…>

**Berechnungsformel**
<…>

**Rundungsverhalten**
<…>

**Behandlung fehlender Daten**
<…>

**Rückgabewert**
<…>

**Aktualisierungsmechanismus**
<…>

**Zugehörige Quelldatei**
<SRC-…>

**Fachliche Anforderungs-ID**
<F-… aus 01, sofern vorhanden>
```

> Gemäß Auftrag 5/6 Abschnitt 9 werden **nicht belegte Formeln und Regeln ausdrücklich als UNBEKANNT** gekennzeichnet. Es werden **keine** Formeln wie Summen, Durchschnitte, Prozentwerte oder Rundungsregeln angenommen.

---

## 11. Zeit- und Datumsmodell (Auftrag 5/6, Abschnitt 10)

| Aspekt | Belegbarkeit | Status |
|---|---|---|
| Datums-/Zeitformate | keine Quelle | UNBEKANNT |
| Zeitstempel | keine Quelle | UNBEKANNT |
| Zeitzonen | keine Quelle | UNBEKANNT |
| Datumsvalidierung | keine Quelle | UNBEKANNT |
| Speicherung | keine Quelle | UNBEKANNT |
| Sortierung | keine Quelle | UNBEKANNT |
| Filterung nach Zeiträumen | keine Quelle | UNBEKANNT |
| Monats-/Jahresgrenzen | keine Quelle | UNBEKANNT |
| Zeitbasierte Aggregationen | keine Quelle | UNBEKANNT |
| Verhalten bei fehlenden Zeitwerten | keine Quelle | UNBEKANNT |

> Es werden **keine** zeitbasierten Finanzberechnungsregeln dokumentiert (UNBEKANNT).

---

## 12. Datenvalidierung und Geschäftsregeln (Auftrag 5/6, Abschnitt 11)

| VAL-ID | Typ | Regel | Verknüpfung zu 01 (F-/BR-/VAL-) | Status | Quelle |
|---|---|---|---|---|---|
| — | — | **Keine Validierungsregel belegbar** | — | UNBEKANNT | — |

**Kategorien:**

| Kategorie | Belegbarkeit | Status |
|---|---|---|
| Pflichtfelder | keine Quelle | UNBEKANNT |
| Formatprüfungen | keine Quelle | UNBEKANNT |
| Wertebereiche | keine Quelle | UNBEKANNT |
| Duplikatvermeidung | keine Quelle | UNBEKANNT |
| Eindeutigkeit | keine Quelle | UNBEKANNT |
| Konsistenzbedingungen | keine Quelle | UNBEKANNT |
| Zulässige Zustandsübergänge | keine Quelle | UNBEKANNT |
| Referenzprüfungen | keine Quelle | UNBEKANNT |
| Fehlerreaktionen | keine Quelle | UNBEKANNT |
| Benutzerseitige Fehlermeldungen | keine Quelle | UNBEKANNT |

> Verknüpfung zu `01_Funktionale_Spezifikation.md` **nicht möglich** – Dokument 01 enthält keine IDs.

---

## 13. Datenkonsistenz und Transaktionsverhalten (Auftrag 5/6, Abschnitt 12)

| Aspekt | Belegbarkeit | Status |
|---|---|---|
| Atomare Änderungen | keine Quelle | UNBEKANNT |
| Reihenfolge zusammenhängender Schreibvorgänge | keine Quelle | UNBEKANNT |
| Behandlung unterbrochener Operationen | keine Quelle | UNBEKANNT |
| Konkurrierende Änderungen | keine Quelle | UNBEKANNT |
| Synchronisation | keine Quelle | UNBEKANNT |
| Wiederholte Verarbeitung | keine Quelle | UNBEKANNT |
| Duplikate | keine Quelle | UNBEKANNT |
| Datenaktualisierung | keine Quelle | UNBEKANNT |
| Konsistenz gespeicherter vs. berechneter Werte | keine Quelle | UNBEKANNT |

> Unterscheidung „vorhandene Schutzmechanismen“ vs. „empfohlene Verbesserungen“ ist ohne Quelle nicht möglich. Es werden **keine** Empfehlungen als Ist-Zustand dargestellt.

---

## 14. Datenmigration und Versionsverwaltung (Auftrag 5/6, Abschnitt 13)

| MIG-ID | Beschreibung | Von-Version | Zu-Version | Status | Quelle |
|---|---|---|---|---|---|
| — | — | — | — | **Keine Migration belegbar** | UNBEKANNT |

> Gemäß Auftrag 5/6 Abschnitt 13 wird ausdrücklich festgehalten: **Es sind keine Migrationen nachgewiesen.** Es werden **keine** ursprünglichen Datenstrukturen, Schemaänderungen oder Abwärtskompatibilitätsaussagen angenommen.

---

## 15. Datenschutz und Datensicherheit (Auftrag 5/6, Abschnitt 14)

| PRIV-ID | Aspekt | Belegbarkeit | Status |
|---|---|---|---|
| PRIV-001 | Personenbezogene Daten | keine Quelle | UNBEKANNT |
| PRIV-002 | Finanzbezogene Daten | keine Quelle | UNBEKANNT |
| PRIV-003 | Zugriffskontrollen | keine Quelle | UNBEKANNT |
| PRIV-004 | Authentifizierung/Autorisierung | keine Quelle | UNBEKANNT |
| PRIV-005 | Verschlüsselung | keine Quelle | UNBEKANNT |
| PRIV-006 | Sichere Speicherung | keine Quelle | UNBEKANNT |
| PRIV-007 | Backup/Wiederherstellung | keine Quelle | UNBEKANNT |
| PRIV-008 | Datenexport/-import | keine Quelle | UNBEKANNT |
| PRIV-009 | Löschmechanismen | keine Quelle | UNBEKANNT |
| PRIV-010 | Protokollierung | keine Quelle | UNBEKANNT |
| PRIV-011 | Technische Datenschutzrisiken | keine Quelle | UNBEKANNT |

**Hinweis:** Es werden **keine** echten Finanzdaten, Passwörter, Tokens oder geheimen Konfigurationswerte ausgegeben. Da keine Quellen vorliegen, sind **keine** sicherheitsbedingten Auslassungen erforderlich.

> Es wird **nicht** behauptet, die App sei datenschutzkonform oder nicht. Alle Aspekte sind **UNBEKANNT**.

---

## 16. Beispieldaten und Testfälle (Auftrag 5/6, Abschnitt 15)

### 16.1 Belegbare Beispieldatensätze

**Keine belegbaren Beispieldatensätze vorhanden.**

### 16.2 Testfälle

**Es wurden keine Testfälle ausgeführt.** Es wird ausdrücklich **nicht** behauptet, Tests ausgeführt zu haben.

| TC-ID | Beschreibung | Ausgangsdaten | Operation | Erwartetes Ergebnis | Status | Quelle |
|---|---|---|---|---|---|---|
| — | — | — | — | **Kein Testfall belegbar** | UNBEKANNT | — |

### 16.3 Synthetische Testdaten

**Es werden keine synthetischen Testdaten erstellt**, da ohne Datenmodell keine sinnvollen Testdaten ableitbar sind. Sollten später Testdaten benötigt werden, werden sie ausdrücklich als **neu erstellte Testdaten** gekennzeichnet (nicht als Originaldaten).

---

## 17. Datenmodell und Quellcode (Auftrag 5/6, Abschnitt 16)

| ENT-ID | Datenstruktur | Verantwortliches Modul | SRC-ID | Datenoperationen | Geschäftsregeln | UI-Komponenten |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | **Keine Zuordnung möglich** (UNBEKANNT) |

**Begründung:** `03_Quellcode_Dokumentation.md` enthält **keine** `SRC-`-IDs (0 Dateien). Dokument 01 enthält keine `F-`-IDs. Dokument 02 enthält keine `CMP-`-IDs.

---

## 18. Abgleich mit den bisherigen Spezifikationen (Auftrag 5/6, Abschnitt 17)

| Prüfpunkt | Ergebnis |
|---|---|
| Fehlende Entitäten | **Nicht prüfbar** – weder 01/02/03/04 noch 05 enthalten belegbare Entitäten |
| Widersprüchliche Datentypen | **Nicht prüfbar** – keine Datentypen belegbar |
| Unterschiedliche Attributnamen | **Nicht prüfbar** – keine Attribute belegbar |
| Nicht dokumentierte Berechnungsgrundlagen | **Nicht prüfbar** – keine Berechnungen belegbar |
| Fachliche Anforderungen ohne Datenstruktur | **Nicht prüfbar** – keine Anforderungen belegbar |
| Datenstrukturen ohne fachliche Verwendung | **Nicht prüfbar** – keine Datenstrukturen belegbar |
| Widersprüche Spezifikation ↔ Implementierung | **Keine belegbar** |

> Es wurden **keine** bestehenden Dokumente oder Quelldateien verändert.

---

## 19. Abschließende Datenmodellübersicht (Auftrag 5/6, Abschnitt 19)

### 19.1 Kompakte Übersicht

| Nr. | Aspekt | Belegbarer Stand |
|---|---|---|
| 1 | Vollständiger Entitätenkatalog | **0 Entitäten** (UNBEKANNT) |
| 2 | Übersicht der Datenbeziehungen | **0 Beziehungen** (UNBEKANNT) |
| 3 | Übersicht der Speichersysteme | **0 Systeme** (UNBEKANNT) |
| 4 | Liste bekannter Datenoperationen | **0 Operationen** (UNBEKANNT) |
| 5 | Katalog der Datenvalidierungsregeln | **0 Regeln** (UNBEKANNT) |
| 6 | Übersicht belegbarer Berechnungsformeln | **0 Formeln** (UNBEKANNT) |
| 7 | Übersicht der Migrationen | **0 Migrationen** (keine nachgewiesen) |
| 8 | Bekannte Konsistenzrisiken | **keine belegbar** |
| 9 | Bekannte Datenschutz-/Sicherheitsrisiken | **keine belegbar** |
| 10 | Fehlende/unklare Datenmodellinformationen | siehe 19.4 |

### 19.2 Nachvollziehbarkeitstabelle Entitäten ↔ Geschäftsregeln ↔ UI-Komponenten ↔ Quelldateien

| ENT-ID | Geschäftsregel (aus 01) | UI-Komponente (aus 02) | Quelldatei (aus 03) | Status |
|---|---|---|---|---|
| — | — | — | — | **Keine Zuordnung möglich** (UNBEKANNT) |

### 19.3 Offene Fragen (OQ)

| ID | Frage | Erforderliche Quelle |
|---|---|---|
| OQ-001 | Welche Entitäten existieren? | Quellcode / Datenbankschema / Typdefinitionen |
| OQ-002 | Welche Attribute und Datentypen haben die Entitäten? | Quellcode / Modelldateien |
| OQ-003 | Wie sind Geldbeträge gespeichert und gerundet? | Quellcode / Typdefinitionen |
| OQ-004 | Welche Währungen werden unterstützt? | Quellcode / Konfiguration |
| OQ-005 | Welche Beziehungen bestehen (1:1, 1:n, n:m)? | Quellcode / Schema |
| OQ-006 | Welche Speichertechnologie wird verwendet? | Konfiguration / Quellcode |
| OQ-007 | Welche Datenoperationen existieren (CRUD)? | Quellcode |
| OQ-008 | Welche Berechnungen werden durchgeführt? | Quellcode |
| OQ-009 | Wie werden Datum/Zeit behandelt? | Quellcode / Typdefinitionen |
| OQ-010 | Welche Validierungsregeln gelten? | Quellcode / Tests |
| OQ-011 | Welche Konsistenz-/Transaktionsmechanismen bestehen? | Quellcode / DB-Konfiguration |
| OQ-012 | Gab es Migrationen? | Migrationsdateien / Versionsverlauf |
| OQ-013 | Welche Datenschutz-/Sicherheitsmaßnahmen bestehen? | Quellcode / Konfiguration |
| OQ-014 | Welche Beispieldaten/Tests existieren? | Testdateien / Seed-Daten |

### 19.4 Fehlende/unklare Datenmodellinformationen – Lücken

| Lücke | Beschreibung | Auswirkung |
|---|---|---|
| L-01 | Kein Zugriff auf frühere DeepSeek-Unterhaltungen | Keine Datenmodellentscheidungen aus Chats |
| L-02 | Kein Zugriff auf Quellcode | Keine Entität/Attribut als VERIFIZIERT belegbar |
| L-03 | Kein Zugriff auf Datenbankschema/Migrationen | Kein Datenmodell ableitbar |
| L-04 | Kein Zugriff auf Typdefinitionen/Modelldateien | Keine Entitäten/Attribute belegbar |
| L-05 | Dokumente 01–04 inhaltlich leer | Keine Verknüpfung möglich |
| L-06 | Dokument 06 nicht vorhanden | Keine Verknüpfung möglich |
| L-07 | Keine Datei-/ZIP-Bereitstellung möglich | Übergabe nur als Text |
| L-08 | Auftragsdateien enthalten keine Datenmodellinhalte | Keine inhaltliche Grundlage |

### 19.5 Vollständigkeits- und Unsicherheitsbewertung

| Kriterium | Bewertung |
|---|---|
| Gesamtübersicht Datenmodell | **0 %** |
| Entitätenkatalog | **0 %** |
| Attributdefinitionen | **0 %** |
| Finanzielle Datenstrukturen | **0 %** |
| Geldbeträge/Währungen | **0 %** |
| Beziehungen | **0 %** |
| Persistenz | **0 %** |
| Lebenszyklus/Operationen | **0 %** |
| Berechnete Daten | **0 %** |
| Zeit-/Datumsmodell | **0 %** |
| Validierung | **0 %** |
| Konsistenz/Transaktionen | **0 %** |
| Migrationen | **0 %** (keine nachgewiesen) |
| Datenschutz/Sicherheit | **0 %** |
| Beispieldaten/Testfälle | **0 %** |
| Quellcodezuordnung | **0 %** |
| Abgleich Spezifikationen | **0 %** |
| **Gesamtvollständigkeit** | **0 %** |

| Aspekt | Bewertung |
|---|---|
| Sicherheit der Aussage „kein Datenmodell belegbar“ | **Hoch** – durch Quellenlage gedeckt |
| Sicherheit über tatsächliches Datenmodell | **Nicht bewertbar** |
| Risiko der Erfindung von Entitäten/Attributen | **Vermieden** – bewusst keine Annahmen getroffen |
| Risiko falscher Datenschutzaussagen | **Vermieden** – alle PRIV-Punkte UNBEKANNT |

### 19.6 Erklärung

Das Dokument erfüllt die **Formvorgaben** aus Auftrag 5/6 (alle 20 geforderten Bereiche, Tabellen, Statuskennzeichnung, Mermaid-Nicht-Beleg-Nachweise, offene Fragen, Lücken, Abschlussbewertung). Es erfüllt **nicht** die inhaltliche Erwartung, weil keine Datenmodellquellen zugänglich sind. Eine inhaltliche Befüllung ohne Quellen würde gegen die verbindlichen Qualitätsregeln (Auftrag 5/6, Abschnitt 18) verstoßen.

**Empfehlung:** Gerüst nach Bereitstellung der in Abschnitt 19.3 genannten Quellen befüllen. Erst dann ist dieses Dokument als Datenmodellreferenz gemäß Auftrag verwendbar.

---

**Ende des Dokuments `05_Datenmodell.md` (Version 0.1, Entwurf).**