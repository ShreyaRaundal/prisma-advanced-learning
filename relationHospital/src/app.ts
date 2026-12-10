
import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

import patientRoutes from "./routes/patient.routes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Relation Hospital API is running"
    });
});

// Patient routes
app.use("/api/patients", patientRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
