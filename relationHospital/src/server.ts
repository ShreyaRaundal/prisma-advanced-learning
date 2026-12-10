import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

import patientRoutes from "./routes/patient.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

// Health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Hospital API running"
    });
});

// Register patient routes
app.use("/api/patients", patientRoutes);

// 404 handler - always last
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        requestedUrl: req.originalUrl
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});