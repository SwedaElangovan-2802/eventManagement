const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const clubRoutes = require("./routes/clubRoutes");
const venueRoutes = require("./routes/venueRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes"); // Venue booking approval
const registrationRoutes = require("./routes/registrationRoutes"); // Student registration

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/registrations", registrationRoutes);

mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/college-event-system")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("Error: ", err));

app.get("/", (req, res) => {
    res.send("Event Management Backend API is running successfully");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});