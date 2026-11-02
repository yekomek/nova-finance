# Technik, Datenmodell und Datensicherung

## Laufzeittechnologien – QUELLCODE-BELEGT
- Eine HTML-Datei mit eingebettetem CSS sowie `script type="text/babel"` (Z. 1–136).
- React 18.3.1, ReactDOM 18.3.1 via unpkg, Babel Standalone 7.24.7, Tailwind CDN (Z. 11, 129–136).
- Inter aus Google Fonts, optionales Avatar-Bild von externem Dienst (Z. 31–32, 229).
- React Hooks, Context (`AppCtx`, `AppProvider`), Inline-Daten und JSX; kein Modul-Buildsystem im erhaltenen HTML belegt (Z. 136–140, 384–388, 3502–3508).
- Mobile-first Container mit Maximalbreite 430px und optional dunkler Darstellung (Z. 133–134).

## Speicherung – QUELLCODE-BELEGT
- Zentrale Daten: `localStorage['nova_v23_testdata']` (Z. 220–228, 412–432, 525–529).
- Speicherschicht `store`: bei Ausnahme Memory-Fallback (Z. 220–225). Eine erfolgreiche In-Memory-Speicherung beweist keine dauerhafte Persistenz.
- Datenexport `downloadBackup` erzeugt JSON-Download (Z. 793–806). `darkMode` und `ready` sind ausdrücklich vom Export ausgeschlossen. Separates Feedback unter `localStorage['nova_feedback']` (Z. 1665–1680) ist nicht im App-Datenexport.
- `resetAll` setzt Standarddaten und Speicher zurück (Z. 808). Der ErrorBoundary-Reset ruft `localStorage.clear()` auf (Z. 139–151); siehe Risiken.

## Felder des `INITIAL`-Objekts (Z. 248–295)

| Feld | Datenform / Bedeutung |
|---|---|
| `balance`, `totalIncome`, `totalExpenses`, `budgetTotal` | JavaScript Number; Saldo, Summen, Monatsbudget |
| `transactions[]` | `id`, `type`, `amount`, `merchant`, `category`, `icon`, `date`, optional `failed` |
| `categories[]` | `id`, `name`, `amount`, `color`, `icon`; `amount` steht gegenwärtig für **Ausgaben**, nicht für ein individuelles Budget |
| `weeklyLimit` | `{ amount }` |
| `gamingLimit` | `{ category, amount }` (kategorienbasiertes Ausgabenlimit) |
| `limitStatus` | `weekly`/`gaming`: `{ warned, exceeded }` |
| `savingsGoal` | `{ name, target, current }` |
| `wishlist[]` | `id`, `name`, `amount`, `completed`, `createdAt`, `icon`, `category`, `priority`, `image` |
| `streakDays`, `lastLoginDate`, `graceExpiresAt` | Aktivitäts-/Streakdaten |
| `completedChallenges[]` | Abgeschlossene Challenge-Level |
| `profilePic`, `bgColor`, `userName`, `userTag` | Profildaten / Darstellung |
| `notifications[]`, `unreadCount` | Benachrichtigungen / Ungelesen-Zähler |

## Unverzichtbare Migrationsregeln – EMPFEHLUNG
1. Schlüssel `nova_v23_testdata` und seine Struktur nicht stillschweigend verändern.
2. Private Backups keinesfalls automatisch laden, committen, in Chat-Nachrichten kopieren oder in einen neuen Entwicklungs-Ursprung importieren.
3. Wenn die neue Version eine andere Browser-URL/Origin erhält, wird Local Storage nicht automatisch übernommen; hierfür später einen **gesonderten, genehmigten und isoliert getesteten** Export-/Importpfad entwerfen. Diese Importfunktion ist bislang nicht vorhanden.
4. Testdaten klar von Echtdaten trennen; für alle Rechenänderungen Tests mit Dezimalwerten, Grenzwerten und mehreren Zeitperioden definieren.
5. Das verifizierte Backup vom 2026-10-24 gehört dem Nutzer und befindet sich **nicht** im Paket. Der SHA-256-Wert allein ersetzt keinen isolierten Wiederherstellungstest.
