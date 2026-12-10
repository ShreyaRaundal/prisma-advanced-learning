
import { Router } from "express";

import {
    createPatient,
    getPatients,
    getPatientSummary,
    updatePtient,
    updateMultipleAppointments,
    updatePatientAppointment,
    deleteAppointment,
    deleteCancelledAppointment,
    getPatientWithCompletedAppointmenta,
    getPatientsWithAllCompletedAppointments,
    getPatientsWithoutCancelledAppointmensts,
    getPatiensFromPune,
    connectDoctor,
    disconnectDoctor,
    createPatientWithDoctor
} from "../controllers/patient.controller.js";
import { connect } from "node:http2";

const router = Router();

router.get("/", getPatients);
router.get("/summary", getPatientSummary);
router.post("/", createPatient);

router.put("/:id", updatePtient);

router.patch("/:id/appointments/:appointmentId", updatePatientAppointment);
router.patch("/:id/appointments", updateMultipleAppointments);

router.delete("/:id/appointments/:appointmentId", deleteAppointment);
router.delete("/:id/appointments/cancelled", deleteCancelledAppointment);
router.get("/complete", getPatientWithCompletedAppointmenta);
router.get("/all-completed", getPatientsWithAllCompletedAppointments);
router.get("/no-cancelled", getPatientsWithoutCancelledAppointmensts);
router.get("/city/pune", getPatiensFromPune);
router.get("/city/not-pune", getPatiensFromPune)
router.post("/:id/doctors/:doctorId", connectDoctor);
router.delete("/:id/doctors/:doctorId", disconnectDoctor);
router.post("/with-doctor", createPatientWithDoctor);

export default router;
