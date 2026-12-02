import Clinic from '../models/Clinic.js';
import Doctor from '../models/Doctor.js';
import mongoose from 'mongoose';

const getDoctors = async (req, res) => {
    try {
        const { district, department } = req.query;
        let filter = {};
        if (department) {
            filter.department = department;
        }
        if (district) {
            const clinics = await Clinic.find({ district });
            const clinicIds = clinics.map((clinic) => clinic._id);
            filter.clinicId = { $in: clinicIds };
        }
        const doctors = await Doctor.find(filter).populate("clinicId");
        res.json(doctors);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
}


const getDoctorById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        const doctor = await Doctor.findById(id).populate("clinicId");

        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }
        res.json(doctor);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
}




export { getDoctors, getDoctorById }