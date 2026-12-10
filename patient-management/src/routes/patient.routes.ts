import { Router } from "express";

import {
    filterPatientByCityOrGender,
    filterPatientsByCity,
    filterPatientsByCityAndAge, filterByNotGender, filterByExactlyByCity, filterPatientsByCities,
    filterPatientsExceptCities
} from "../controllers/patient.controller.js";

const router = Router();

router.get("/filter", filterPatientsByCity);
router.get("/filter/advanced", filterPatientsByCityAndAge);
router.get("/filter/or", filterPatientByCityOrGender);
router.get("/filter/exactly-city", filterByExactlyByCity);
router.get("/filter/not-gender", filterByNotGender);
router.get("/filter/in", filterByExactlyByCity);
router.get("/filter/not-in", filterPatientsExceptCities);
export default router;