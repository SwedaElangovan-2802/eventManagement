const Venue = require("../models/Venue");
const VenueBooking = require("../models/VenueBooking");

const createVenue = async (req, res) => {
    const { name, capacity, location, approver, description, imageUrl } = req.body;
    try {
        const venue = await Venue.create({
            name,
            capacity,
            location,
            approver,
            description,
            imageUrl
        });
        res.status(201).json(venue);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getVenues = async (req, res) => {
    try {
        const venues = await Venue.find().populate('approver', 'name email');
        res.json(venues);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// Check availability for a specific venue, date, and time range
const checkAvailability = async (req, res) => {
    const { venueId, date, startTime, endTime } = req.query; // date should be YYYY-MM-DD

    // Convert 24h time to minutes for comparison
    const getMinutes = (timeStr) => {
        const [hours, minutes] = timeStr.split(':').map(Number);
        return hours * 60 + minutes;
    };

    try {
        const startMin = getMinutes(startTime);
        const endMin = getMinutes(endTime);

        // Find all approved bookings for this venue on this date
        // Note: date matching needs to be precise. Assuming YYYY-MM-DD string or ISO date match.
        // Usually, date stored is ISODate. We should query range for the day.
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const bookings = await VenueBooking.find({
            venue: venueId,
            status: 'approved',
            date: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });

        const isConflict = bookings.some(booking => {
            const bStart = getMinutes(booking.startTime);
            const bEnd = getMinutes(booking.endTime);
            // Overlap condition: (StartA < EndB) and (EndA > StartB)
            return (startMin < bEnd && endMin > bStart);
        });

        if (isConflict) {
            return res.json({ available: false, message: "Venue is already booked for this time slot." });
        }

        res.json({ available: true, message: "Venue is available." });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createVenue, getVenues, checkAvailability };
