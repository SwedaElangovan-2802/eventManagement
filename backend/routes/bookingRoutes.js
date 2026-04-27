const express = require("express");
const { getBookingsForApprover, updateBookingStatus } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getBookingsForApprover);
router.put("/:bookingId", protect, updateBookingStatus);

module.exports = router;
