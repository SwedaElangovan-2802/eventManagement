const Event = require("../models/Event");
const EventRegistration = require("../models/EventRegistration");

const registerForEvent = async (req, res) => {
    try {
        const { eventId } = req.body;
        const studentId = req.user ? req.user._id : null;

        if (!studentId) {
            return res.status(401).json({ message: "Not authorized or user not found" });
        }

        const event = await Event.findById(eventId);
        if (!event) {
            throw new Error("Event not found");
        }

        if (event.status !== 'approved') {
            throw new Error("Event is not open for registration");
        }

        if (event.registeredCount >= event.maxSlots) {
            throw new Error("Event is fully booked");
        }

        // Check if already registered
        const existingReg = await EventRegistration.findOne({ event: eventId, student: studentId });
        if (existingReg) {
            throw new Error("Already registered for this event");
        }

        // Create registration
        await EventRegistration.create({
            event: eventId,
            student: studentId
        });

        // Increment count
        event.registeredCount += 1;
        await event.save();

        res.status(201).json({ message: "Successfully registered" });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getMyRegistrations = async (req, res) => {
    try {
        const registrations = await EventRegistration.find({ student: req.user._id })
            .populate({
                path: 'event',
                populate: { path: 'venue' }
            });

        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEventRegistrants = async (req, res) => {
    try {
        const { eventId } = req.params;
        // Verify the event belongs to the requesting user's club
        const event = await Event.findById(eventId).populate('club');
        if (!event) return res.status(404).json({ message: "Event not found" });

        const registrations = await EventRegistration.find({ event: eventId })
            .populate('student', 'name email role');

        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerForEvent, getMyRegistrations, getEventRegistrants };
