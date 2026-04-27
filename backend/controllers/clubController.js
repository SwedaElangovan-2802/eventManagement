const Club = require("../models/Club");

const createClub = async (req, res) => {
    const { name, description, members, owner } = req.body;
    try {
        const club = await Club.create({
            name,
            description,
            owner: owner || req.user._id,
            members
        });
        res.status(201).json(club);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getClubs = async (req, res) => {
    try {
        const clubs = await Club.find().populate('owner', 'name email');
        res.json(clubs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createClub, getClubs };
