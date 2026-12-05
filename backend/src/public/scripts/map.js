import { LeafletMap, TileLayer } from 'https://cdn.jsdelivr.net/npm/leaflet@2.0.0-beta.6/+esm';

const COORDINATES = [50.0713997, 8.2405118];
const ZOOM = 13;

const map = new LeafletMap('map').setView(COORDINATES, ZOOM);


new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

