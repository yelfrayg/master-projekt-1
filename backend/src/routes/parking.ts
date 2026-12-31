import { Router } from "express";
import { Request, Response } from "express";
import { getParkingData, getParkingDynamics } from "../controllers/parkingController";
const router = Router();

router.get("/parking", getParkingData);
router.get("/parking/d/:id/:time", getParkingDynamics);

export default router;