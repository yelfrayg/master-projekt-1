import { Router } from "express";
import { Request, Response } from "express";
import { getParkingData } from "../controllers/parkingController";
const router = Router();

router.get("/parking", getParkingData);

export default router;