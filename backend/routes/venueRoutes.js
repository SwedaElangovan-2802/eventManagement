const express = require("express");
const { createVenue, getVenues, checkAvailability } = require("../controllers/venueController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getVenues).post(protect, createVenue);
router.get("/check-availability", checkAvailability);

module.exports = router;
