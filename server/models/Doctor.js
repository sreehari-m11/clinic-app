import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    department: { type: String, required: true },
    clinicId: { type: mongoose.Schema.Types.ObjectId, ref: "Clinic", required: true },
    visitingTime: { type: String, required: true },
    visitingDays: { type: [String], required: true },
    bookingOpenTime: String,
    totalTokens: { type: Number, required: true },
    offlineTokens: { type: Number, default: 0 },
    avgConsultMinutes: { type: Number, default: 10 },
    contactNumber: { type: String, required: true }
})

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;