import mongoose from "mongoose";
import Token from "../models/Token.js";
import Doctor from "../models/Doctor.js";

const getDoctorTokens = async (req, res) => {
    try {
        const { id } = req.params;
        const { date } = req.query;

        if (!mongoose.isValidObjectId(id) || !date) {
            return res.status(404).json({ message: "Doctor id and date is not valid" });
        }
        const doctor = await Doctor.findById(id);

        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        const existing = await Token.countDocuments({ doctorId: id, tokenDate: date });

        if (existing === 0) {
            const onlineTokens = doctor.totalTokens - doctor.offlineTokens;
            const tokenArray = Array.from({ length: onlineTokens }, (_, i) => ({
                doctorId: id,
                tokenDate: date,
                tokenNumber: doctor.offlineTokens + 1 + i,
                tokenState: "available"
            }))
            await Token.insertMany(tokenArray)
        }
        const tokens = await Token.find({ doctorId: id, tokenDate: date }).sort({ tokenNumber: 1 });
        res.status(200).json(tokens);
    } catch (err) {
        res.status(500).json({ message: `Server error, ${err}` });
    }
}

export { getDoctorTokens }