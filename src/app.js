import express from "express";
import cors from "cors";

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// CORS Configuration
app.use(
   cors({
      origin: process.env.CLIENT_URL || false,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
   }),
);

// Sample route
app.get("/", (req, res) => {
   res.status(200).json({ message: "Starter template for Node.js REST API with Express.js, ESLint, Prettier, Husky, Winston Logger, and Env Logger." });
});

export default app;
