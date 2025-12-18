import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Basic config
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "";

// Middleware
app.use(cors());
app.use(express.json());

// Healthcheck route
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "riftbound-api",
    database: MONGO_URI ? "connected" : "not connected"
  });
});

// Main start function
async function start() {
  try {
    if (!MONGO_URI) {
      console.warn("⚠️ No MONGO_URI found – server starting without database connection.");
      
      app.listen(PORT, () => {
        console.log(`🚀 API running at http://localhost:${PORT}`);
      });

      return;
    }

    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`🚀 API running at http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

start();
