# Verarbeitung der Daten

## Problemstellung

Die Parkdaten der Mobilithek werden wie folgt in Form von XML Daten gesendet:

```xml
<ns3:parkingRecord id="PH07" version="848410748" xsi:type="ns3:UrbanParkingSite">
<ns3:parkingName>
   <ns3:values>
      <ns3:value lang="de">PH Mauritius</ns3:value>
   </ns3:values>
</ns3:parkingName>
<ns3:parkingRecordVersionTime>2026-11-19T14:30:00.066Z</ns3:parkingRecordVersionTime>
<ns3:parkingNumberOfSpaces>242</ns3:parkingNumberOfSpaces>
<ns3:parkingLocation xsi:type="ns3:Point">
   <ns3:pointByCoordinates>
      <ns3:pointCoordinates>
         <ns3:latitude>50.082363</ns3:latitude>
         <ns3:longitude>8.236582</ns3:longitude>
      </ns3:pointCoordinates>
   </ns3:pointByCoordinates>
</ns3:parkingLocation>
<ns3:parkingLayout>multiStorey</ns3:parkingLayout>
```

Dieser Datensatz muss Server-seitig gespeichert werden. Dafür eignet sich eine relationale Datenbank wie Postgres. Die Datenbankstruktur für die Parkdaten varriert hier:

### Statische Daten

![Statische Parkdaten, DB Schema](image.png)


### Dynamische Daten

![Dynamische Parkdaten, DB Schema](image-1.png)


Darüber hinaus ermöglicht die Speicherung der Daten in einer relationalen Datenbank mathematische Operationen wie den Durchschnittswert zu einem bestimmten Zeitpunkt und die Verbindungen unter verschiedenen Tables.

```sql
SELECT ps.parking_name, AVG(pd.available_lots) AS avg_capacity
FROM parking_dynamic AS pd
JOIN parking_static AS ps
ON pd.parking_id = ps.parking_id
WHERE pd.time = '2026-11-19T14:30:00.066Z'
AND ps.parking_name = 'PH Mauritius'
GROUP BY ps.parking_name;
```

Ein solcher Query sollte in etwa einen folgenden Response geben.

```json
{
    "parking_name": "PH Mauritius",
    "avg_capacity": 195.583
}
```