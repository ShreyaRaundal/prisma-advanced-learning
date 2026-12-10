
import express from "express";
import patientRoutes from "./routes/patient.routes.js";

const app = express();

app.use(express.json());

app.use("/api/patients", patientRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
