// Import Express
const cors = require("cors");
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const userRoutes = require("./routes/userRoutes");
const billingRoutes = require("./routes/billingRoutes");
const express = require("express");
const connectDB = require("./config/db");
// Create Express application
const app = express();
app.use(cors());
app.use(express.json());
connectDB();
// Use the routes
app.use("/doctors", doctorRoutes);
app.use("/patients", patientRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/api/users",userRoutes);
app.use("/billings", billingRoutes);
// Port number
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("Hospital Management System is Running...");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});