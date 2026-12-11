import { Router } from "express";
import taskRoutes from "./tasks.js";

const router = Router();

//#### Api routes are connected here <3
router.use("/tasks", taskRoutes);

export default router;
