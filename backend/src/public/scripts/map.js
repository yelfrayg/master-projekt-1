import * as L from 'leaflet'
import { maplibreGL } from 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs'

const infoPanel = document.querySelector('.sidebar')
const titleElement = document.getElementById('parking-title')
const freeCountElement = document.querySelector('.free-count-value')
const totalCountElement = document.querySelector('.total-count')
const occupancyLabelElement = document.querySelector('.occupancy-label')
const occupancyBarFillElement = document.querySelector('.occupancy-bar-fill')

const WIESBADEN_COORDS = [50.082, 8.24]
const map = L.map('map').setView(WIESBADEN_COORDS, 14)

const icon = L.icon({
    iconUrl: '/images/p-marker.svg',
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48]
})

maplibreGL({ style: 'https://tiles.openfreemap.org/styles/fiord' }).addTo(map)

document.addEventListener('DOMContentLoaded', async () => {
    const parkingData = await getParkingData()
    console.log('Parking data:', parkingData)
    console.log('Länge: ', parkingData.data.carparks.length)

    parkingData.data.carparks.forEach(parking => {
        // console.log('Parking: ', parking)
        const marker = L.marker([parking.location.latitude, parking.location.longitude], { icon: icon }).addTo(map)
        marker.on("click", () => {
            infoPanel.classList.add('visible')
            map.setView([parking.location.latitude, parking.location.longitude], 16);
            updateParkingInfo(parking)
        });
    })

    map.on('click', () => {
        infoPanel.classList.remove('visible')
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

function updateParkingInfo(parking) {
    // infoPanel.classList.remove('visible')
    console.log('Updating parking info for:', parking)
    titleElement.textContent = parking.name.replace('TG', 'Tiefgarage').replace('PG', 'Parkhaus').replace('PH', 'Parkplatz')
    freeCountElement.textContent = (parking.maximumCapacity - parking.occupiedSpaces).toString()
    totalCountElement.textContent = parking.maximumCapacity.toString()
    occupancyLabelElement.textContent = `${Math.round(parking.occupancyRate)}% belegt`
    occupancyBarFillElement.style.width = `${parking.occupancyRate}%`
    occupancyBarFillElement.classList.remove('low', 'medium', 'high')
    if (parking.occupancyRate < 50) {
        occupancyBarFillElement.classList.add('low')
    } else if (parking.occupancyRate < 80) {
        occupancyBarFillElement.classList.add('medium')
    } else {
        occupancyBarFillElement.classList.add('high')
    }
}