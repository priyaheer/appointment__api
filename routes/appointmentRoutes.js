const express = require("express");

const {
    createAppointment,
    getAppointments,
    getSingleAppointment,
    updateAppointment,
    deleteAppointment,
} = require("../controllers/appointmentController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createAppointment);

router.get("/", getAppointments);

router.get("/:id", getSingleAppointment);

router.put("/:id", protect, updateAppointment);

router.delete("/:id", protect, deleteAppointment);

module.exports = router;