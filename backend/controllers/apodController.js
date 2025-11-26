const apodService = require("../services/apodService");

async function getToday(req, res) {
  try {
    const data = await apodService.getTodayApod();
    res.json(data);
  } catch (err) {
    console.error("Error fetching today's APOD:", err.message);
    res.status(500).json({ error: "Failed to fetch today's APOD" });
  }
}

async function getByDate(req, res) {
  try {
    const { date } = req.params;
    const data = await apodService.getApodByDate(date);
    res.json(data);
  } catch (err) {
    console.error("Error fetching APOD by date:", err.message);
    res.status(500).json({ error: "Failed to fetch APOD for the date" });
  }
}

module.exports = {
  getToday,
  getByDate
};
