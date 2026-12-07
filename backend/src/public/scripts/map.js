import * as L from 'leaflet'
import { maplibreGL } from 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs'

const WIESBADEN_COORDS = [50.082, 8.24]

const map = L.map('map').setView(WIESBADEN_COORDS, 14)

maplibreGL({ style: 'https://tiles.openfreemap.org/styles/fiord' }).addTo(map)



document.addEventListener('DOMContentLoaded', async () => {
    const parkingData = await getParkingData()
    console.log('Parking data:', parkingData)
    console.log('Länge: ', parkingData.data.carparks.length)
    parkingData.data.carparks.forEach(parking => {
        console.log('Parking: ', parking)
        L.marker([parking.location.latitude, parking.location.longitude]).addTo(map).bindPopup(`<b>${parking.name}</b><br>${parking.occupancyRate}%</br>`)
    })
})

async function getParkingData() {
    try {
        const response = await fetch('/api/parking')
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        return await response.json()
    }
    catch (error) {
        console.error('Error fetching parking data:', error)
    }
}