const express = require("express");
const appointmentController = require("../controllers/appointmentController");

const appointmentRouter = express.Router();

appointmentRouter.get("/data", appointmentController.getAppointments);
appointmentRouter.get("/", appointmentController.showAppointments);
appointmentRouter.post("/", appointmentController.addAppointment);
appointmentRouter.delete("/data/:id", appointmentController.deleteAppointment);

module.exports = appointmentRouter;
