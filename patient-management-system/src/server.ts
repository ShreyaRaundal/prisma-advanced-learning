
import "dotenv/config";

import app from "./app.js";
import prisma from "./config/prisma.js";

const PORT = Number(process.env.PORT) || 3000;

const startServer = async () => {
    try {
        // Verify database connection
        await prisma.$connect();

        console.log("PostgreSQL connected successfully");

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        await prisma.$disconnect();
        process.exit(1);
    }
};

startServer();
