import "dotenv/config";
import mongoose from "mongoose";
import express from 'express';
import cors from 'cors';
import Clinic from './models/Clinic.js';
import Doctor from './models/Doctor.js';


const app = express();
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to mongodb")
    })
    .catch((err) => {
        console.log("Failed database connection: ", err);
    })

app.get('/', (req, res) => {
    res.send("Clinic api running")
});

app.get('/api/doctors', async (req, res) => {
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
    catch (e) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

app.get('/api/doctors/:id', async (req, res) => {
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
        res.status(500).json({ message: "Server error" });
    }
})

app.listen(5000, () => {
    console.log("Listening on http://localhost:5000")
})