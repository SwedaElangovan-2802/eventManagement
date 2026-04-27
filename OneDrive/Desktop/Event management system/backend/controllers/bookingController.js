const VenueBooking = require("../models/VenueBooking");
const Event = require("../models/Event");

const getBookingsForApprover = async (req, res) => {
    try {
        const bookings = await VenueBooking.find()
            .populate('venue')
            .populate('requestedBy', 'name email')
            .populate('event', 'name date startTime endTime');

        // For development/testing: Allow ANY logged-in faculty to see ALL booking requests.
        // Previously, this was restricted to: booking.venue.approver === req.user._id
        const myBookings = bookings;
        
        res.json(myBookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBookingStatus = async (req, res) => {
    const { bookingId } = req.params;
    const { status, remarks } = req.body; // status: 'approved' or 'rejected'

    if (!['approved', 'rejected'].includes(status)) {
        return res.status(400).json({ message: "Invalid status update" });
    }

    try {
        const booking = await VenueBooking.findById(bookingId);
        if (!booking) {
            throw new Error("Booking not found");
        }

        // Optional: Check for conflicts *again* before approving
        if (status === 'approved') {
            // ... (conflict check logic would go here, reusing venueController logic)
        }

        booking.status = status;
        if (remarks) booking.remarks = remarks;
        await booking.save();

        // Update associated event status
        const event = await Event.findById(booking.event);
        if (event) {
            event.status = status === 'approved' ? 'approved' : 'rejected';
            await event.save();
        }

        res.json({ message: `Booking ${status}`, booking });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getBookingsForApprover, updateBookingStatus };
