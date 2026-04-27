const Event = require("../models/Event");
const VenueBooking = require("../models/VenueBooking");

const createEvent = async (req, res) => {
    const { name, description, startDate, endDate, startTime, endTime, venue, club, maxSlots } = req.body;

    // Validating required fields
    if (!name || !description || !startDate || !endDate || !startTime || !endTime || !venue || !club || !maxSlots) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        // 1. Create Event (inactive/pending)
        const newEvent = await Event.create({
            name,
            description,
            startDate,
            endDate,
            startTime,
            endTime,
            venue,
            club,
            status: 'pending', // Waiting for venue approval
            maxSlots
        });

        // 2. Create Venue Booking Request
        await VenueBooking.create({
            event: newEvent._id,
            venue,
            startDate,
            endDate,
            startTime,
            endTime,
            requestedBy: req.user._id, // Club Owner
            status: 'pending'
        });

        res.status(201).json(newEvent);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEvents = async (req, res) => {
    try {
        // Only fetch approved/active events for public listing
        // Filters can be added via query params
        const { date, club, venue } = req.query;
        let query = { status: 'approved' };

        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);
            // Search for events that overlap with the targeted day
            query.startDate = { $lte: endOfDay };
            query.endDate = { $gte: startOfDay };
        }
        if (club) query.club = club;
        if (venue) query.venue = venue;

        const events = await Event.find(query)
            .populate('venue', 'name location')
            .populate('club', 'name');

        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMyEvents = async (req, res) => {
    try {
        // Assuming club owner, fetch events for their club(s)
        // Or fetch where club.owner == req.user._id (requires lookup)
        // For simplicity, assuming the frontend passes the club ID or we fetch all events where user is club owner
        // Let's filter by the user's driven bookings or events. 
        // More accurate: find clubs owned by user, then find events for those clubs.

        // Simpler approach for now:
        const events = await Event.find()
            .populate({
                path: 'club',
                match: { owner: req.user._id }
            });

        // Filter out events where club is null (didn't match owner)
        const myEvents = events.filter(event => event.club !== null);

        res.json(myEvents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
            .populate('venue', 'name location capacity')
            .populate('club', 'name');

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createEvent, getEvents, getMyEvents, getEventById };
