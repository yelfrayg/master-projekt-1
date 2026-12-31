import { db } from "../prisma/db";

export async function getStatics() {
    try {
        const statics = await db.orm.public.carpark_static
            .where((c) => c.capacity.gt(0))
            .all();

        const currentFreeSpaces = await db.orm.public.carpark_dynamic
            .where((c) =>
                c.lastUpdated.gte(new Date(Date.now() - 15 * 60 * 1000)),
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
                    occupancy !== undefined
                        ? parking.capacity - occupancy
                        : Infinity,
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

export async function getDynamics(id: string, time: string) {
  console.log("Fetching dynamics for ID:", id, "and time:", time);
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) throw new Error(`Ungültige Uhrzeit: ${time}`);

  // Auf das 15-Minuten-Raster abrunden
  const start = Number(match[1]) * 60 + Math.floor(Number(match[2]) / 15) * 15;

  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const rows = await db.orm.public.carpark_dynamic
    .where((c) => c.carparkId.eq(id))
    .where((c) => c.lastUpdated.gte(oneWeekAgo))
    .where((c) => c.status.eq("open"))
    .where((c) => c.flag.eq("SUCCESS"))
    .select("lastUpdated", "occupancy")
    .all();

  return Array.from({ length: 24 }, (_, i) => {
    const slot = (start + (i + 1) * 15) % (24 * 60);

    const values = rows
      .filter((r) => {
        const d = new Date(r.lastUpdated);
        return d.getUTCHours() * 60 + d.getUTCMinutes() === slot;
      })
      .map((r) => r.occupancy);

    const hh = String(Math.floor(slot / 60)).padStart(2, "0");
    const mm = String(slot % 60).padStart(2, "0");

    return {
      time: `${hh}:${mm}`,
      avgOccupancy: values.length
        ? Math.round(values.reduce((sum, v) => sum + v, 0) / values.length)
        : 0, // keine Daten für diese Uhrzeit
      count: values.length,
    };
  });
}

export async function writeDynamics(data: any) {
    try {
        const model = data?.d2LogicalModel;

        const currentRecords =
            model.payloadPublication?.genericPublicationExtension
                ?.parkingStatusPublication?.parkingRecordStatus;

        // console.log("Writing dynamic data:", currentRecords);

        // Letzte Viertelstunde der aktuellen Stunde. Also aus 12:43 wird 12:30. Aus 12:15 wird 12:15. Aus 12:00 wird 12:00. Aus 12:59 wird 12:45.
        const now = new Date();
        now.setMinutes(Math.floor(now.getMinutes() / 15) * 15, 0, 0); // Minuten, Sekunden, ms

        const rows = currentRecords.map((record: any) => ({
            carparkId: record.parkingRecordReference["@_id"],
            lastUpdated: now,
            occupancy: record.parkingOccupancy.parkingNumberOfOccupiedSpaces,
            status: record.parkingSiteOpeningStatus,
            flag: "SUCCESS",
        }));

        await db.orm.public.carpark_dynamic.createAndCount(rows);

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
