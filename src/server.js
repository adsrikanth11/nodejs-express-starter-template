// import "dotenv/config";
import env from "./configs/env.config.js";
import app from "./app.js";
import logger from "./configs/logger.config.js";

// Handle uncaught exceptions
process.on("uncaughtException", err => {
   logger.error("Uncaught Exception:", err);
   process.exit(1); // Exit the process after logging the error
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
   logger.error("Unhandled Rejection at:", promise, "reason:", reason);
   process.exit(1); // Exit the process after logging the error
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
   logger.info("🚀 Server started successfully", {
      url: `http://localhost:${PORT}`,
      env: env.nodeEnv || "development",
      pid: process.pid,
      node: process.version,
   });
});
