
import express from "express";
import cors from "cors";
import helmet from "helmet";
import patientRoutes from "./routes/patient.routes.js";

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Patient Management API is running"
    });
});

app.use("/api/patient", patientRoutes);
app.use("/api/patients", patientRoutes);
export default app;
