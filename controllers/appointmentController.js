const path = require("path");

const Appointment = require("../models/appointment");

exports.getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.findAll();

    //appointments = appointments.map((item) => item.get({ plain: true }));

    res.status(200).json({ data: appointments });
    //await res.sendFile(path.join(__dirname, "../views", "booking.html"));
  } catch (error) {
    res.status(500).send("Appointments cannot be fetched at the moment");
  }
};

exports.showAppointments = (req, res, next) => {
  res.sendFile(path.join(__dirname, "../views/", "booking.html"));
};

exports.addAppointment = async (req, res, next) => {
  const { username, phone, email } = req.body;

  try {
    const appointment = await Appointment.create({
      username,
      phone,
      email,
    });

    if (!appointment) {
      return res.status(404).send("Error adding the appointment");
    }

    //res.status(201).send("Appointment added successfully");
    res.sendFile(path.join(__dirname, "../views/", "booking.html"));
  } catch (error) {
    res.status(500).send("Appointment not added");
  }
};

exports.deleteAppointment = (req, res, next) => {
  try {
    const del = Appointment.destroy({
      where: {
        id: req.params.id,
      },
    });

    if (!del) {
      console.log("Deletion failed");
      return;
    }

    console.log("data deleted");
  } catch (error) {
    console.log("Deletion failed");
  }
};
