const express = require("express");
const router = express.Router();

const {
  getDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor
} = require("../controllers/doctorcontroller");

router.get("/", getDoctors);
router.put("/:id",updateDoctor);
router.post("/", createDoctor);
router.delete("/:id", deleteDoctor);

module.exports = router;