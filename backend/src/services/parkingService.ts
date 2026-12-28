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
        const dynamics = await db.orm.public.carpark_dynamic
            .where((c) => c.carparkId.eq(id))
            .where((c) => c.lastUpdated.lte(oneWeekAgo))
            .all();
    } catch (error) {
        return {
            success: false,
            error: "Failed to fetch dynamic parking data.",
        };
    }
}
