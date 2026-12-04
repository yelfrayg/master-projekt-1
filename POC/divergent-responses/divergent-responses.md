# Verarbeitung von abweichenden Responses

## Ursachen

- [Serverausfall](#serverausfall)
- [Fehlende Daten](#fehlendefehlerhafte-daten)
- [Fehlerhafte Daten](#fehlendefehlerhafte-daten)

## Behandlung

### Serverausfall

Bei einem Serverausfall gibt der ```fetch```-Call einen ```500```-Fehler zurück. In diesem Fall bestehen vier verschiedene Möglichkeiten um mit dieser Situation umzugehen:

#### 1. Eintrag überspringen

#### 2. Parkplatz-Wert mit ```null``` oder  ```0``` und ```success: false``` setzen

#### 3. Letzten Parkwert übernehmen

#### 4. Durchschnittlichen Parkwert für Parkhaus x zu Zeitpunkt y übernehmen

### Fehlende/Fehlerhafte Daten

Jeder DB Eintrag sollte mit einem ```success```-Feld gekennzeichnet werden. Dieses wird bei erfolgreichem und validierten Erhalt der Mobilitheksdaten mit ```true``` und andernfalls mit ```false``` gekennzeichnet:

```typescript

let success

if(available_lots > capacity || available_lots == null) {
    success = false
} else success = true

```


- Dazu Joins unterhalb der Tables dafür sorgen, dass die Validierung der Daten korrekt stattfindet.