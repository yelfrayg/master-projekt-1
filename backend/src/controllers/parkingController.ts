import { Request, Response } from "express";
import { getData } from "../services/parkingService";

async function getParkingData(req: Request, res: Response) {
    try {
        const data = await getData();
        res.status(200).json({ success: true, data });
    } catch (error) {
        console.error("Error fetching parking data:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export { getParkingData };
