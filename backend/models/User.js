const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['admin', 'club_owner', 'faculty', 'student'],
            default: 'student'
        },
        department: {
            type: String,
            required: function () { return this.role === 'faculty'; }
        }
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;