const canvas = document.getElementById('timeChart')
const currentTimeElement = document.querySelector('.current-time')

export function renderChart(parking) {
    Chart.getChart(canvas)?.destroy()

    const now = new Date()
    const roundedMinutes = Math.floor(now.getMinutes() / 15) * 15
    now.setMinutes(roundedMinutes)
    now.setSeconds(0, 0)

    const timeLabel = now.toLocaleTimeString('de-DE', {
        hour: '2-digit',
        minute: '2-digit'
    })
    const hasCurrentValue = Number.isFinite(parking?.currentFreeSpaces) &&
        Number.isFinite(parking?.capacity) &&
        parking.capacity > 0
    const freeSpaces = hasCurrentValue
        ? Math.round(Math.max(0, Math.min(parking.currentFreeSpaces, parking.capacity)))
        : null
    const occupancyRate = hasCurrentValue
        ? (parking.capacity - freeSpaces) / parking.capacity * 100
        : null

    currentTimeElement.textContent = hasCurrentValue ? timeLabel : 'Keine aktuellen Daten'

    new Chart(canvas, {
        type: 'bar',
        data: {
            labels: [timeLabel],
            datasets: [
                {
                    label: 'Freie Parkplätze',
                    data: [freeSpaces],
                    backgroundColor: hasCurrentValue
                        ? colorByOccupancyRate(occupancyRate)
                        : '#64748b',
                    borderWidth: 0,
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Uhrzeit' }
                },
                y: {
                    beginAtZero: true,
                    max: hasCurrentValue ? parking.capacity : undefined,
                    title: { display: true, text: 'Freie Parkplätze' }
                }
            }
        }
    });
}

function colorByOccupancyRate(rate) {
    if (rate < 50) {
        return '#49c58b'
    } else if (rate < 80) {
        return '#f5a623'
    } else {
        return '#e74c3c'
    }
}