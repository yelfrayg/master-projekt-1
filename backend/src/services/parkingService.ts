import { db } from "../prisma/db";

export async function getData() {
    try {

        const statics = await db.orm.public.carpark_static.all();
        console.log("Fetched static data:", statics);
        // const parkingData = {
        //     carparks: [
        //         {
        //             id: "PH01",
        //             name: "TG RMCC",
        //             location: {
        //                 latitude: 50.075996,
        //                 longitude: 8.244657,
        //             },
        //             maximumCapacity: 700,
        //             occupiedSpaces: 159,
        //             status: "open",
        //             lastUpdated: "2026-12-07T18:59:41.980Z",
        //             expectedValues: [
        //                 {
        //                     offsetMinutes: 15,
        //                     probability: 0.8,
        //                     e_occupiedSpaces: 560,
        //                 },
        //                 {
        //                     offsetMinutes: 30,
        //                     probability: 0.6,
        //                     e_occupiedSpaces: 420,
        //                 },
        //             ],
        //         },
        //         {
        //             id: "PH02",
        //             name: "TG Luisenplatz",
        //             location: {
        //                 latitude: 50.078163,
        //                 longitude: 8.239902,
        //             },
        //             maximumCapacity: 700,
        //             occupiedSpaces: 605,
        //             status: "open",
        //             lastUpdated: "2026-12-07T18:59:41.980Z",
        //             expectedValues: {
        //                 "14:45": {
        //                     probability: 0.8,
        //                     e_occupiedSpaces: 560,
        //                 },
        //                 "15:00": {
        //                     probability: 0.6,
        //                     e_occupiedSpaces: 420,
        //                 },
        //             },
        //         },
        //         {
        //             id: "PH07",
        //             name: "PH Coulinstraße",
        //             location: {
        //                 latitude: 50.083057,
        //                 longitude: 8.237955,
        //             },
        //             maximumCapacity: 201,
        //             occupiedSpaces: 61,
        //             status: "open",
        //             lastUpdated: "2026-12-07T18:59:41.980Z",
        //             expectedValues: {
        //                 "14:45": {
        //                     probability: 0.9,
        //                     e_occupiedSpaces: 56,
        //                 },
        //                 "15:00": {
        //                     probability: 0.8,
        //                     e_occupiedSpaces: 42,
        //                 },
        //             },
        //         },
        //     ],
        // };
        // const mergedData = {
        //     ...parkingData,
        //     statics: statics,
        // };
        return {
            success: true,
            statics,
        };
    } catch (error) {
        return {
            success: false,
            error: "Failed to fetch parking data",
        }
    }
}
