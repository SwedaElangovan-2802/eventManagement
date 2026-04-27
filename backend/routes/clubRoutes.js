const express = require("express");
const { createClub, getClubs } = require("../controllers/clubController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getClubs).post(protect, createClub);

module.exports = router;
