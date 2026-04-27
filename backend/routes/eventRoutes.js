const express = require("express");
const { createEvent, getEvents, getMyEvents, getEventById } = require("../controllers/eventController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getEvents).post(protect, createEvent);
router.get("/my-events", protect, getMyEvents);
router.get("/:id", getEventById);

module.exports = router;
