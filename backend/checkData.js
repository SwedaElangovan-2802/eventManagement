const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Club = require("./models/Club");
const Venue = require("./models/Venue");

dotenv.config();

mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/college-event-system")
    .then(async () => {
        const clubCount = await Club.countDocuments();
        const venueCount = await Venue.countDocuments();
        console.log(`Clubs: ${clubCount}, Venues: ${venueCount}`);
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
