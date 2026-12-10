import { Router } from "express";
import {
    registerPatient, registerManyPatients, getPatientByEmail, getFirstPatientByCity, getPatients, editPatient, editManyPatients,
    savePatient
} from "../controllers/patient.controller.js";

const router = Router();
router.post("/", registerPatient);
router.post("/bulk", registerManyPatients);

router.get("/", getPatients);
router.get("/:email/:email", getPatientByEmail);
router.get("/:city/:city/first", getFirstPatientByCity);
router.patch("/:id", editPatient);
router.patch("/bulk/city", editManyPatients);

router.put("/upsert", savePatient);
router.delete("/:id,removePatient");
export default router;