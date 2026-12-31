import { Request, Response } from "express";
import { getStatics, getDynamics } from "../services/parkingService";

async function getParkingData(req: Request, res: Response) {
    try {
        const data = await getStatics();
        return res.status(200).json({ success: true, data });
    } catch (error) {
        console.error("Error fetching parking data:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

async function getParkingDynamics(req: Request, res: Response) {
    try {
        const { id, time } = req.params;
        console.log("Fetching parking dynamics for ID:", id, "and time:", time);
        const dynamics = await getDynamics(id as string, time as string);
        return res.status(200).json({ success: true, data: dynamics });
    } catch (error) {
        console.error("Error fetching parking dynamics:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export { getParkingData, getParkingDynamics };
