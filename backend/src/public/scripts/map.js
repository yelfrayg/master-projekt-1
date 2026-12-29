import * as L from 'leaflet'
import { maplibreGL } from 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs'

const infoPanel = document.querySelector('.sidebar')
const titleElement = document.getElementById('parking-title')
const freeCountElement = document.querySelector('.free-count-value')
const totalCountElement = document.querySelector('.total-count')
const occupancyLabelElement = document.querySelector('.occupancy-label')
const occupancyBarFillElement = document.querySelector('.occupancy-bar-fill')
const nearbyList = document.querySelector('.nearby-list')
const sideBarCloseBtn = document.querySelector('.sidebar-close')

const WIESBADEN_COORDS = [50.082, 8.24]
const map = L.map('map').setView(WIESBADEN_COORDS, 14)

const icon = L.icon({
    iconUrl: '/images/p-marker.svg',
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48]
})

const iconActive = L.icon({
    iconUrl: '/images/p-marker-active.svg',
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48]
})

maplibreGL({ style: 'https://tiles.openfreemap.org/styles/fiord' }).addTo(map)

document.addEventListener('DOMContentLoaded', async () => {
    const parkingData = await getParkingData()
    console.log('Parking data:', parkingData)
    const markers = []

    parkingData.data.statics.forEach(parking => {
        // console.log('Parking: ', parkingData.data.statics)
        // if (!parking.location || !parking.location.coordinates) return;
        const marker = L.marker([parking.location.coordinates[0], parking.location.coordinates[1]], { icon: icon }, { id: parking.id }).addTo(map)
        markers.push(marker)
        marker.on("click", async () => {
            infoPanel.classList.add('visible')
            markers.forEach(marker => marker.setIcon(icon))
            marker.setIcon(iconActive)
            map.setView([parking.location.coordinates[0], parking.location.coordinates[1]], 16);
            
            const d = await getParkingDynamics(parking.id)
            console.log('Free spaces for ', parking.id, ':', d.data.occupancy)
            updateParkingInfo(parking, d.data.occupancy)
            updateNearbyList(parkingData.data.statics, parking)
        });
    })

    map.on('click', () => {
        infoPanel.classList.remove('visible')
        document.title = 'Karte'
        markers.forEach(marker => marker.setIcon(icon))
    })
    sideBarCloseBtn.addEventListener('click', () => {
        infoPanel.classList.remove('visible')
        document.title = 'Karte'
        markers.forEach(marker => marker.setIcon(icon))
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

function updateParkingInfo(parking, occupancy) {
    // infoPanel.classList.remove('visible')
    console.log('Updating parking info for:', parking)
    document.title = 'Info: ' + parking.name.replace('TG', 'Tiefgarage').replace('PG', 'Parkhaus').replace('PH', 'Parkhaus')
    const rate = Math.round(occupancy / parking.capacity * 100)
    console.log(rate)
    titleElement.textContent = parking.name.replace('TG', 'Tiefgarage').replace('PG', 'Parkhaus').replace('PH', 'Parkhaus')
    freeCountElement.textContent = Math.round(parking.capacity - occupancy).toString()
    totalCountElement.textContent = parking.capacity.toString()
    occupancyLabelElement.textContent = `${rate}% belegt`
    occupancyBarFillElement.style.width = `${rate}%`
    occupancyBarFillElement.classList.remove('low', 'medium', 'high')
    if (rate < 50) {
        occupancyBarFillElement.classList.add('low')
    } else if (rate < 80) {
        occupancyBarFillElement.classList.add('medium')
    } else {
        occupancyBarFillElement.classList.add('high')
    }
}

function updateNearbyList(parkingData, selectedParking) {
    nearbyList.innerHTML = ''
    const nearbyParkings = parkingData
        // .filter(parking => parking.id !== selectedParking.id)
        .map(parking => ({
            parking,
            distance: calculateDistance(
                selectedParking.location.coordinates[0],
                selectedParking.location.coordinates[1],
                parking.location.coordinates[0],
                parking.location.coordinates[1]
            )
        }))
        .sort((a, b) => a.distance - b.distance)
        .map((parking, index) => ({ ...parking, index }))

    nearbyParkings.forEach(({ parking, distance, index }) => {
        if (parking.id === selectedParking.id) return;
        if (index >= 4) return;
        const rate = Math.round(50 / parking.capacity * 100)
        const li = document.createElement('li')
        li.classList.add('nearby-card')
        li.innerHTML = `
            <div class="nearby-card-heading">
                <h4>${parking.name.replace('TG', 'Tiefgarage').replace('PG', 'Parkhaus').replace('PH', 'Parkhaus')}</h4>
                <span>${distance.toFixed(0)} m</span>
            </div>
            <p>${parking.capacity - 50} frei</p>
            <div class="occupancy-bar occupancy-bar-high" role="progressbar" aria-label="96 Prozent belegt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${rate}">
                <span class="occupancy-bar-fill" style="width: 0%"></span>
            </div>
        `;
        nearbyList.appendChild(li)
        const fill = li.querySelector('.occupancy-bar-fill')
        void fill.offsetWidth
        fill.style.width = `${rate}%`
        fill.classList.remove('low', 'medium', 'high')
        if (rate < 50) {
            fill.classList.add('low')
        } else if (rate < 80) {
            fill.classList.add('medium')
        } else {
            fill.classList.add('high')
        }
    })
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

async function getParkingDynamics(parkingId) {
    try {
        const response = await fetch(`/api/parking/d/${parkingId}`)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        return await response.json()
    }
    catch (error) {
        console.error('Error fetching parking dynamics:', error)
    }
}