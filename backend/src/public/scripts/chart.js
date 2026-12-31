const canvas = document.getElementById('timeChart')
const currentTimeElement = document.querySelector('.current-time')
let chartRequestId = 0

export async function renderChart(parking) {
    const requestId = ++chartRequestId

    try {
        Chart.getChart(canvas)?.destroy()

        if (!parking?.id || !Number.isFinite(parking.capacity) || parking.capacity <= 0) {
            throw new Error('Invalid parking data')
        }

        const now = new Date()
        const roundedMinutes = Math.floor(now.getMinutes() / 15) * 15
        now.setMinutes(roundedMinutes)
        now.setSeconds(0, 0)

        const timeLabel = now.toLocaleTimeString('de-DE', {
            hour: '2-digit',
            minute: '2-digit'
        })

        const response = await fetch(
            `/api/parking/d/${encodeURIComponent(parking.id)}/${encodeURIComponent(timeLabel)}`
        )
        if (!response.ok) {
            throw new Error(`Failed to fetch parking dynamics: ${response.status}`)
        }

        const result = await response.json()
        if (!Array.isArray(result?.data)) {
            throw new Error('Invalid parking dynamics response')
        }
        if (requestId !== chartRequestId) return

        const activeRange = document.querySelector('.time-btn.active')?.textContent ?? '1'
        const selectedHours = Number.parseInt(activeRange, 10)
        const forecastLength = (Number.isFinite(selectedHours) && selectedHours > 0 ? selectedHours : 1) * 4
        const forecast = result.data.slice(0, forecastLength)
        const currentFreeSpaces = Number.isFinite(parking.currentFreeSpaces)
            ? Math.round(Math.max(0, Math.min(parking.capacity, parking.currentFreeSpaces)))
            : null
        const freeSpaces = forecast.map((entry) => {
            if (
                !Number.isFinite(entry.avgOccupancy) ||
                !Number.isFinite(entry.count) ||
                entry.count <= 0
            ) {
                return null
            }
            return Math.max(0, Math.min(parking.capacity, parking.capacity - entry.avgOccupancy))
        })

        currentTimeElement.textContent = timeLabel

        new Chart(canvas, {
            type: 'bar',
            data: {
                labels: [timeLabel, ...forecast.map((entry) => entry.time)],
                datasets: [
                    {
                        label: 'Freie Parkplätze',
                        data: [currentFreeSpaces, ...freeSpaces],
                        backgroundColor: [currentFreeSpaces, ...freeSpaces].map((spaces) =>
                            spaces === null
                                ? '#64748b'
                                : colorByOccupancyRate(
                                    (parking.capacity - spaces) / parking.capacity * 100
                                )
                        ),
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
                        max: parking.capacity,
                        title: { display: true, text: 'Freie Parkplätze' }
                    }
                }
            }
        });
    } catch (error) {
        if (requestId !== chartRequestId) return
        console.error('Error rendering chart:', error)
        currentTimeElement.textContent = 'Prognose nicht verfügbar'
    }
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