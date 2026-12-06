import * as L from 'leaflet'
import { maplibreGL } from 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs'

const WIESBADEN_COORDS = [50.082, 8.24]

const map = L.map('map').setView(WIESBADEN_COORDS, 14)

maplibreGL({ style: 'https://tiles.openfreemap.org/styles/fiord' }).addTo(map)

const parking1 = L.marker([50.083, 8.24]).addTo(map)
