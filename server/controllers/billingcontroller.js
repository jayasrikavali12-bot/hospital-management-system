const Billing = require("../models/billing");
const getBills = async (req, res) => {
    try {
        const bills = await Billing.find();
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createBill = async (req, res) => {
    try {
        const bill = new Billing(req.body);
        await bill.save();
        res.status(201).json(bill);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateBill = async (req, res) => {
    try {
        const bill = await Billing.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!bill) {
            return res.status(404).json({ message: "Bill not found" });
        }

        res.json(bill);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteBill = async (req, res) => {
    try {
        const bill = await Billing.findByIdAndDelete(req.params.id);

        if (!bill) {
            return res.status(404).json({ message: "Bill not found" });
        }

        res.json({ message: "Bill deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getBills,
    createBill,
    updateBill,
    deleteBill
};