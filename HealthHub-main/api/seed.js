const mongoose = require('mongoose');
const DoctorModel = require('./models/Doctors');
require('dotenv').config();

const sampleDoctors = [
    {
        name: "Dr. John Doe",
        specializeIn: "Cardiologist",
        exp: 15,
        pay: 500,
        fromTime: 9,
        toTime: 17,
        photo: "cardiologist.jpg",
        ratings: 4.5,
        availability: true,
        languagesSpoken: ["English", "Spanish"]
    },
    {
        name: "Dr. Jane Smith",
        specializeIn: "Dermatologist",
        exp: 10,
        pay: 400,
        fromTime: 10,
        toTime: 16,
        photo: "dermatologist.jpg",
        ratings: 4.8,
        availability: true,
        languagesSpoken: ["English", "German"]
    },
    {
        name: "Dr. Emily Brown",
        specializeIn: "Pediatrician",
        exp: 8,
        pay: 350,
        fromTime: 8,
        toTime: 14,
        photo: "pediatrician.jpg",
        ratings: 4.7,
        availability: true,
        languagesSpoken: ["English", "French"]
    },
    {
        name: "Dr. Michael Chen",
        specializeIn: "ENT Specialist",
        exp: 12,
        pay: 450,
        fromTime: 9,
        toTime: 15,
        photo: "ent.jpg",
        ratings: 4.6,
        availability: true,
        languagesSpoken: ["English", "Chinese"]
    },
    {
        name: "Dr. Sarah Wilson",
        specializeIn: "Gynecologist",
        exp: 14,
        pay: 600,
        fromTime: 11,
        toTime: 19,
        photo: "gynecologist.jpg",
        ratings: 4.9,
        availability: true,
        languagesSpoken: ["English"]
    },
     {
        name: "Dr. David Lee",
        specializeIn: "Cardiologist", 
        exp: 5,
        pay: 300,
        fromTime: 8,
        toTime: 12,
        photo: "cardiologist1.jpg",
        ratings: 4.2,
        availability: true,
        languagesSpoken: ["English"]
    }
];

mongoose.connect(process.env.MONGO_URL)
    .then(async () => {
        console.log("MongoDB connected for seeding");
        
        try {
            // Optional: Clear existing doctors if needed
            // await DoctorModel.deleteMany({}); 
            
            const docs = await DoctorModel.insertMany(sampleDoctors);
            console.log(`Successfully added ${docs.length} doctors`);
        } catch (e) {
            console.error("Error seeding data:", e);
        } finally {
            mongoose.disconnect();
        }
    })
    .catch(err => console.error("Connection error", err));
