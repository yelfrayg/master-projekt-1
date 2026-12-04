# *Masterprojekt WiSe 2026/27*
### Parkraumdashboard für die Stadt Wiesbaden

## Motivation

Große Städte stehen vor der Aufgabe, den Verkehr effizienter zu gestalten und gleichzeitig Emissionen und den zusätzlichen Verkehr, der durch die Parkplatzsuche entsteht, zu verringern. Aktuelle Informationen über die Auslastung von Parkhäusern und Parkplätzen können dazu beitragen, weil Autofahrer schon vor der Fahrt ein passendes Ziel wählen oder auf Alternativen wie den ÖPNV umsteigen können. Die Stadt Wiesbaden betreibt im Rahmen ihrer Smart-City-Strategie eine eigene Open-Data-Plattform. Zudem veröffentlicht sie Parkdaten, statisch und in Echtzeit, über die [Mobilithek](https://mobilithek.info/), den nationalen Zugangspunkt für Mobilitätsdaten.

Ziel des Projekts ist es, offene kommunale Daten mit Web-Technologien zu verbinden und daraus eine praxisnahe Anwendung zu entwickeln. Es soll eine Anwendung gebaut werden, die die Echtzeit-Parkdaten in regelmäßigen Abständen abruft, in einer Datenbank archiviert und über eine Weboberfläche mit Karte und Auslastungsdiagramm darstellt. Die Archivierung ist wichtig, weil die Echtzeitdaten nur den aktuellen Stand abbilden und erst durch die Speicherung über längere Zeit Auswertungen zu Tagesverläufen möglich werden. Betrieben werden soll die Anwendung bevorzugt auf einer (europäischen) Cloud-Infrastruktur. Alternativ ist ein Betrieb auf einem lokalen Server möglich.
Auf Basis der archivierten Daten wird zusätzlich eine kurzfristige Auslastungsprognose entwickelt. Als Ausgangspunkt dient ein einfaches statistisches Modell, das Wochentag und Uhrzeit berücksichtigt, z. B. der Mittelwert je Wochentag und Zeitfenster.
Der Nutzen besteht in einem funktionsfähigen Prototyp, einer dokumentierten Architektur und einer Bewertung der Datenlage. 
Ein weiterer Vorteil dieses Prototyps besteht in seiner Übertragbarkeit, denn andere Städte könnten die Anwendung ebenfalls für ihr Umfeld nutzen.

## Features der Anwendung

- Aufzeichnen von Verkehrsdaten in regelmäßigen Abständen
- Auskunft über aktuelle und zukünftige Parklage in Wiesbaden
- Prognose auf Basis von Nutzerfeedback und vergleichbaren Tagen 

## Proof of Concepts

- [Verarbeitung von vollständigem Datensatz](POC/data-handling/data-handling.md)
- [Verarbeitung von unvollständigem/korrumpiertem Datensatz](POC/divergent-responses/divergent-responses.md)

## Stack

- Frontend: HTML, CSS, JS
- Backend: Node, Express, Prisma Postgres
- Deployment: Docker, Terraform
- Cloud-Provider: AWS