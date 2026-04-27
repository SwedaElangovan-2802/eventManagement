const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Club = require("./models/Club");
const Venue = require("./models/Venue");
const bcrypt = require("bcryptjs");

dotenv.config();

mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/college-event-system")
    .then(() => console.log("MongoDB Connected for Seeding"))
    .catch((err) => {
        console.error(err);
        process.exit(1);
    });

const seedData = async () => {
    try {
        // Clear existing data
        await Club.deleteMany();
        await Venue.deleteMany();
        await User.deleteMany();

        console.log("Data Destroyed...");

        // 1. Create Users
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash("123456", salt);

        const adminUser = await User.create({
            name: "Admin User",
            email: "admin@college.edu",
            password: hashPassword,
            role: "admin"
        });

        const facultyUser = await User.create({
            name: "Dr. Faculty",
            email: "faculty@college.edu",
            password: hashPassword,
            role: "faculty",
            department: "CSE"
        });

        const studentUser = await User.create({
            name: "Student User",
            email: "student@college.edu",
            password: hashPassword,
            role: "student"
        });

        // Club Owners for requested clubs
        const cseaOwner = await User.create({ name: "CSEA Rep", email: "csea@college.edu", password: hashPassword, role: "club_owner" });
        const cccOwner = await User.create({ name: "CCC Rep", email: "ccc@college.edu", password: hashPassword, role: "club_owner" });
        const itAssocOwner = await User.create({ name: "IT Assoc Rep", email: "itassoc@college.edu", password: hashPassword, role: "club_owner" });
        const csiOwner = await User.create({ name: "CSI Rep", email: "csi@college.edu", password: hashPassword, role: "club_owner" });

        console.log("Users Created...");

        // 2. Create Clubs with specific names
        const clubs = [
            {
                name: "CSE Association",
                description: "Official Association of CSE Department",
                owner: cseaOwner._id
            },
            {
                name: "CSE Coding Club",
                description: "Club for coding enthusiasts",
                owner: cccOwner._id
            },
            {
                name: "CSI",
                description: "Computer Society of India Student Chapter",
                owner: csiOwner._id
            }
        ];

        await Club.insertMany(clubs);
        console.log("Clubs Created...");

        // 3. Create Venues
        const venues = [];

        const venueNames = [
            "CC1", "CC2", "CC3", "CC4", "CC5", "CC6", "CC7", "CC8",
            "CC9", "CC10", "CC11", "CC12", "CC15", "CC16", "Maharaja Auditorium"
        ];

        // Specific venues
        venueNames.forEach(name => {
            venues.push({
                name: name,
                capacity: name === "Maharaja Auditorium" ? 500 : 60,
                location: name.includes("CC") ? "Computer Center Block" : "Main Block",
                approver: facultyUser._id,
                description: name === "Maharaja Auditorium" ? "Grand auditorium for major events" : `Computer Center Lab ${name}`
            });
        });

        await Venue.insertMany(venues);
        console.log("Venues Created...");

        // 4. Create Events and Bookings
        const insertedClubs = await Club.find();
        const insertedVenues = await Venue.find();
        const Event = require("./models/Event");
        const VenueBooking = require("./models/VenueBooking");

        await Event.deleteMany();
        await VenueBooking.deleteMany();

        const eventData = [
            { clubName: "CSE Association", name: "Tech Symposium 2026", desc: "A symposium on emerging technologies.", venueName: "Maharaja Auditorium", status: "approved" },
            { clubName: "CSE Association", name: "Code Sprint", desc: "Rapid prototyping competition.", venueName: "CC1", status: "pending" },
            { clubName: "CSE Coding Club", name: "Weekly Coding Contest", desc: "Sharpen your algorithmic skills.", venueName: "CC2", status: "approved" },
            { clubName: "CSE Coding Club", name: "Intro to Data Structures", desc: "A beginner friendly workshop.", venueName: "CC3", status: "approved" },
            { clubName: "CSI", name: "Cybersecurity Workshop", desc: "Learn ethical hacking basics.", venueName: "CC5", status: "pending" },
            { clubName: "CSI", name: "AI & ML Seminar", desc: "Current trends in Artificial Intelligence.", venueName: "CC6", status: "approved" }
        ];

        for (const data of eventData) {
            const club = insertedClubs.find(c => c.name === data.clubName);
            const venue = insertedVenues.find(v => v.name === data.venueName);

            if (club && venue) {
                // Determine a future date (e.g., +5 days from now)
                const futureDate = new Date();
                futureDate.setDate(futureDate.getDate() + Math.floor(Math.random() * 30) + 1);

                const newEvent = await Event.create({
                    name: data.name,
                    description: data.desc,
                    startDate: futureDate,
                    endDate: futureDate,
                    startTime: "10:00",
                    endTime: "12:00",
                    venue: venue._id,
                    club: club._id,
                    status: data.status,
                    maxSlots: venue.capacity,
                    registeredCount: 0
                });

                await VenueBooking.create({
                    event: newEvent._id,
                    venue: venue._id,
                    startDate: futureDate,
                    endDate: futureDate,
                    startTime: "10:00",
                    endTime: "12:00",
                    requestedBy: club.owner,
                    status: data.status,
                    remarks: data.status === 'approved' ? 'Approved automatically' : ''
                });
            }
        }

        console.log("Events and Bookings Created...");

        console.log("Data Seeded Successfully!");
        process.exit();

    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedData();
