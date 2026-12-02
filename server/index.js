import "dotenv/config";
import mongoose from "mongoose";
import express from 'express';
import cors from 'cors';
import doctorRoutes from './routes/doctorRoutes.js';
import Doctor from "./models/Doctor.js";
import Token from "./models/Token.js";


import connectDB from "./config/db.js";


const app = express();
app.use(cors());

connectDB();


app.get('/', (req, res) => {
    res.send("Clinic api running")
});

app.use('/api/doctors', doctorRoutes);


app.listen(5000, () => {
    console.log("Listening on http://localhost:5000")
})