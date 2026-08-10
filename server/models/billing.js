const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema({
    patient: {
        type: String,
        required: true
    },
    consultationFee: {
        type: Number,
        required: true
    },
    medicineFee: {
        type: Number,
        required: true
    },
    testFee: {
        type: Number,
        required: true
    },
    total: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model("Billing", billingSchema);