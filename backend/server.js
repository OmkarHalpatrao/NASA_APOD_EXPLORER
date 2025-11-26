require("dotenv").config();
const express = require("express");
const cors = require("cors");

const apodRoutes = require("./routes/apodRoute");
const apodService = require("./services/apodService");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/apod", apodRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log("🚀 Starting NASA APOD Explorer Server...");
    
    // Initialize caches before starting server
    
    await Promise.all([
      apodService.initializeGalleryCache(),
      apodService.initializeDateCache()
    ]);
    
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();