const Appointment = require("../models/Appointment");

const createAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.create({
            ...req.body,
            createdBy: req.user.id,
        });

        res.status(201).json(appointment);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

const getAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find()
            .populate("createdBy", "name email");

        res.status(200).json(appointments);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

const getSingleAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findById(
            req.params.id
        );

        res.status(200).json(appointment);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

const updateAppointment = async (req, res) => {

    try {

        const appointment =
            await Appointment.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.status(200).json(appointment);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteAppointment = async (req, res) => {

    try {

        await Appointment.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Appointment deleted",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createAppointment,
    getAppointments,
    getSingleAppointment,
    updateAppointment,
    deleteAppointment,
};