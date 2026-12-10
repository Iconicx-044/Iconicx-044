import "dotenv/config";

import app from "./src/app.js";
import prisma from "./src/config/database/prisma.js";
import { connectRedis } from "./src/config/database/redis.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect PostgreSQL
    await prisma.$connect();
    console.log("Database: Connected");

    // Connect Redis
    await connectRedis();

    // Start Express
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);

    await prisma.$disconnect().catch(() => {});

    process.exit(1);
  }
};

startServer();
