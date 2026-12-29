import { Request, Response } from "express";
import { getStatics, getDynamics } from "../services/parkingService";

async function getParkingData(req: Request, res: Response) {
    try {
        const data = await getStatics();
        res.status(200).json({ success: true, data });
    } catch (error) {
        console.error("Error fetching parking data:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

async function getParkingDynamics(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const dynamics = await getDynamics(id as string);
        res.status(200).json({ success: true, data: dynamics.data });
    } catch (error) {
        console.error("Error fetching parking dynamics:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export { getParkingData, getParkingDynamics };
