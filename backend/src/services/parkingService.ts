import { db } from "../prisma/db";


export async function getStatics() {
  try {
    const statics = await db.orm.public.carpark_static
      .where((c) => c.capacity.gt(0))
      .all();

    const currentFreeSpaces = await db.orm.public.carpark_dynamic
      .where((c) =>
        c.lastUpdated.gte(new Date(Date.now() - 15 * 60 * 1000))
      )
      .all();

    const latestByCarparkId = new Map<string, number>();
    for (const entry of currentFreeSpaces) {
      if (!latestByCarparkId.has(entry.carparkId)) {
        latestByCarparkId.set(entry.carparkId, entry.occupancy);
      }
    }

    const enrichedStatics = statics.map((parking) => {
      const occupancy = latestByCarparkId.get(parking.id);
      return {
        ...parking,
        currentFreeSpaces:
          occupancy !== undefined ? parking.capacity - occupancy : Infinity,
      };
    });

    return {
      success: true,
      statics: enrichedStatics,
    };
  } catch (error) {
    console.error("Failed to fetch static parking data:", error);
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
        // const response = {
        //     currently: {
        //         occupancy: dynamics.occupancy, // Letzter Eintrag für die aktuelle Stunde
        //     }
        // }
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
