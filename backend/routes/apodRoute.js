const express = require("express");
const router = express.Router();
const apodController = require("../controllers/apodController");

// Gallery endpoint - get last 30 days
router.get("/gallery", (req, res) => {
  try {
    const gallery = require("../services/apodService").getGalleryCache();
    res.json(gallery);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch gallery cache" });
  }
});

// Cache info endpoint (for debugging)
router.get("/cache-info", (req, res) => {
  try {
    const info = require("../services/apodService").getCacheInfo();
    res.json(info);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch cache info" });
  }
});

// Today's APOD
router.get("/today", apodController.getToday);

// APOD by specific date - MUST be last
router.get("/:date", apodController.getByDate);

module.exports = router;