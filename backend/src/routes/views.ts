import { Router } from "express";
import { Request, Response } from "express";
import path from "path";
const router = Router();

function filePath(relativePath: string): string {
    return path.join(__dirname, "../public", relativePath);
}

router.get("/", (req: Request, res: Response) => {
    // console.log(`Request received: ${req.url}`);
    res.sendFile(filePath("index.html"));
});

router.get("/map", (req: Request, res: Response) => {
    // console.log(`Request received: ${req.url}`);
    res.sendFile(filePath("map.html"));
});

export default router;