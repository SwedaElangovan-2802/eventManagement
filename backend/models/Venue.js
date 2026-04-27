const mongoose = require("mongoose");

const venueSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true
        },
        capacity: {
            type: Number,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        approver: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true // Faculty member responsible for approval
        },
        description: String,
        imageUrl: String
    },
    { timestamps: true }
);

const Venue = mongoose.model("Venue", venueSchema);

module.exports = Venue;
