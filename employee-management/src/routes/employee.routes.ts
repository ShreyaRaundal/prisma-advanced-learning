import { Router } from "express";

import { addEmployee } from "../controllers/employee.controller";
const router = Router();
router.post("/", addEmployee);
export default router;
