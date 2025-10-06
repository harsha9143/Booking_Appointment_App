const express = require("express");
const path = require("path");
const appointmentRouter = require("./routes/appointmentsRouter");

const db = require("./utils/databaseUtil");
const Appointment = require("./models/appointment");

const app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use(express.static(path.join(__dirname, "public")));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use((req, res, next) => {
  console.log("Middleware 1");
  if (req.url === "/") {
    return res.send("Welcome to home page");
  }
  next();
});

app.use("/book", appointmentRouter);

app.use((req, res, next) => {
  res.status(404).send("404 - page not found");
});

const PORT = 4000;

db.sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `connection eshtablished successfully http://localhost:${PORT}`
      );
    });
  })
  .catch((err) => {
    console.log("Server Error!!!");
  });
