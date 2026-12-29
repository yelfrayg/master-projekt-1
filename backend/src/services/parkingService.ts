import { db } from "../prisma/db";

export async function getStatics() {
    try {
        const statics = await db.orm.public.carpark_static
            .where((c) => c.capacity.gt(0))
            .all();
        console.log("Fetched static data:", statics);

        return {
            success: true,
            statics,
        };
    } catch (error) {
        return {
            success: false,
            error: "Failed to fetch static parking data",
        };
    }
}

export async function getDynamics(id: string) {
    try {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const dynamics = await db.orm.public.carpark_dynamic
            .where((c) => c.carparkId.eq(id))
            .where((c) => c.lastUpdated.gte(oneWeekAgo))
            .aggregate((a) => ({
                occupancy: a.avg("occupancy"),
                count: a.count(),
            }))
        return {
            success: true,
            data: dynamics,
        };
    } catch (error) {
        return {
            success: false,
            error: "Failed to fetch dynamic parking data.",
        };
    }
}

export async function writeDynamics(data: any) {
    try {
        const model = data?.d2LogicalModel;

        const currentRecords =
            model.payloadPublication?.genericPublicationExtension
                ?.parkingStatusPublication?.parkingRecordStatus;

        console.log("Writing dynamic data:", currentRecords);

        // Letzte ViertelStunde der aktuellen Stunde. Also aus 12:43 wird 12:30. Aus 12:15 wird 12:15. Aus 12:00 wird 12:00. Aus 12:59 wird 12:45.
        const now = new Date();
        now.setMinutes(Math.floor(now.getMinutes() / 15) * 15, 0, 0); // Minuten, Sekunden, ms

        const rows = currentRecords.map((record: any) => ({
            carparkId: record.parkingRecordReference["@_id"],
            lastUpdated: now,
            occupancy: record.parkingOccupancy.parkingNumberOfOccupiedSpaces,
            status: record.parkingSiteOpeningStatus,
            flag: "SUCCESS",
        }));

        const count = await db.orm.public.carpark_dynamic.createAndCount(rows);

        return {
            success: true,
            message: "Dynamic parking data written successfully.",
        };
    } catch (error) {
        console.error("Error writing dynamic data:", error);
        return {
            success: false,
            error: "Failed to write dynamic parking data.",
        };
    }
}
