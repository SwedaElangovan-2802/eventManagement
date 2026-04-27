const express = require("express");
const { registerForEvent, getMyRegistrations, getEventRegistrants } = require("../controllers/registrationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, registerForEvent);
router.get("/my-registrations", protect, getMyRegistrations);
router.get("/event/:eventId", protect, getEventRegistrants);

module.exports = router;
