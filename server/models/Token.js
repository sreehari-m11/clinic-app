import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true
    },
    tokenDate: { type: String, required: true },
    tokenNumber: { type: Number, required: true },
    tokenState: { type: String, enum: ['available', 'locked', 'confirmed', 'cancelled'], default: "available" },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    tokenExpiryTime: { type: Date, default: null }
})

tokenSchema.index({ doctorId: 1, tokenDate: 1, tokenNumber: 1 }, { unique: true });

const Token = mongoose.model("Token", tokenSchema);
export default Token;