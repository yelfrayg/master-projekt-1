export function getData() {
    const parkingData = {
        carparks: [
            {
                id: "PH01",
                name: "TG RMCC",
                location: {
                    latitude: 50.075996,
                    longitude: 8.244657,
                },
                maximumCapacity: 700,
                occupiedSpaces: 159,
                status: "open",
                occupancyRate: 22.714,
                lastUpdated: "2026-12-07T18:59:41.980Z",
            },
            {
                id: "PH02",
                name: "TG Luisenplatz",
                location: {
                    latitude: 50.078163,
                    longitude: 8.239902,
                },
                maximumCapacity: 700,
                occupiedSpaces: 605,
                status: "open",
                occupancyRate: 86.429,
                lastUpdated: "2026-12-07T18:59:41.980Z",
            },
            {
                id: "PH07",
                name: "PH Coulinstraße",
                location: {
                    latitude: 50.083057,
                    longitude: 8.237955,
                },
                maximumCapacity: 201,
                occupiedSpaces: 61,
                status: "open",
                occupancyRate: 30.348,
                lastUpdated: "2026-12-07T18:59:41.980Z",
            },
        ],
    };
    return {
        success: true,
        data: parkingData,
    };
}
