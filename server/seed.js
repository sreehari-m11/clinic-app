import "dotenv/config";
import mongoose from 'mongoose';
import Clinic from './models/Clinic.js';
import Doctor from './models/Doctor.js'

await mongoose.connect(process.env.MONGO_URI);

await Clinic.deleteMany({});
await Doctor.deleteMany({});

const clinics = await Clinic.insertMany(
    [
        { name: "Anil Heart Clinic", address: "MG Road, Kochi", district: "Ernakulam", contactNumber: "9847000001" },
        { name: "Arun Bone & Joint Clinic", address: "Nagampadam, Kottayam", district: "Kottayam", contactNumber: "9847000002" },
        { name: "Meera Child Care", address: "Edappally, Kochi", district: "Ernakulam", contactNumber: "9847000003" },
        { name: "Suresh Cardiac Centre", address: "Round South, Thrissur", district: "Thrissur", contactNumber: "9847000004" },
        { name: "Latha Heart Care", address: "Aluva", district: "Ernakulam", contactNumber: "9847000005" }
    ]
)

const doctors = await Doctor.insertMany([
    {
        firstName: "Anil",
        lastName: "Kumar",
        department: "Cardiology",
        clinicId: clinics[0]._id,
        contactNumber: "9847000001",
        visitingTime: "5:00 PM - 8:00 PM",
        visitingDays: ["Mon", "Wed", "Fri"],
        bookingOpenTime: "8:00 AM",
        totalTokens: 12,
        offlineTokens: 2,
        avgConsultMinutes: 10
    },
    {
        firstName: "Arun",
        lastName: "Varghese",
        department: "Ortho",
        clinicId: clinics[1]._id,
        contactNumber: "9847000002",
        visitingTime: "10:00 AM - 1:00 PM",
        visitingDays: ["Tue", "Thu", "Sat"],
        bookingOpenTime: "7:00 AM",
        totalTokens: 15,
        offlineTokens: 2,
        avgConsultMinutes: 10
    },
    {
        firstName: "Meera",
        lastName: "Nair",
        department: "Pediatrics",
        clinicId: clinics[2]._id,
        contactNumber: "9847000003",
        visitingTime: "9:00 AM - 12:00 PM",
        visitingDays: ["Mon", "Tue", "Thu", "Fri"],
        bookingOpenTime: "6:30 AM",
        totalTokens: 20,
        offlineTokens: 2,
        avgConsultMinutes: 10
    },
    {
        firstName: "Suresh",
        lastName: "Menon",
        department: "Cardiology",
        clinicId: clinics[3]._id,
        contactNumber: "9847000004",
        visitingTime: "4:00 PM - 7:00 PM",
        visitingDays: ["Wed", "Sat"],
        bookingOpenTime: "9:00 AM",
        totalTokens: 10,
        offlineTokens: 2,
        avgConsultMinutes: 10
    },
    {
        firstName: "Latha",
        lastName: "Pillai",
        department: "Cardiology",
        clinicId: clinics[4]._id,
        contactNumber: "9847000005",
        visitingTime: "6:00 PM - 8:30 PM",
        visitingDays: ["Tue", "Thu"],
        bookingOpenTime: "10:00 AM",
        totalTokens: 8,
        offlineTokens: 2,
        avgConsultMinutes: 10
    }
])

console.log(`Clinics:${clinics.length}\nDoctors:${doctors.length}`);
await mongoose.disconnect();