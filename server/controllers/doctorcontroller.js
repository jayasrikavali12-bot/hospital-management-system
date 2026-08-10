
const Doctor = require("../models/doctor");
// Get all doctors
const getDoctors = async (req, res) => {
    try {
        const doctor = await Doctor.find();
        res.json(doctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new doctor
const createDoctor = async (req, res) => {
    try {
        const doctor = new Doctor(req.body);
        await doctor.save();
        res.status(201).json(doctor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
const updateDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        res.json(doctor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
const deleteDoctor = async (req, res) => {
    try {
        console.log(req.params.id);
        const doctor = await Doctor.findByIdAndDelete(req.params.id);

        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        res.json({ message: "Doctor deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = {
    getDoctors,
    createDoctor,
    updateDoctor,
    deleteDoctor
};