const express = require("express");
const router = express.Router();
const {
    getBills,
    createBill,
    updateBill,
    deleteBill
} = require("../controllers/billingcontroller");

router.get("/", getBills);
router.post("/", createBill);
router.put("/:id", updateBill);
router.delete("/:id", deleteBill);

module.exports = router;
