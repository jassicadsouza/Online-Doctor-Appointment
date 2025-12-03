const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 5500;

// Middleware
app.use(cors({ origin: "*" })); // Allow all origins
app.use(express.json()); // JSON parser

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/doctor_appointment", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });

// **User Schema**
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String, // Hashed password
});

const User = mongoose.model("User", userSchema);

// **Appointment Schema**
const appointmentSchema = new mongoose.Schema({
  userEmail: String,
  doctor: String,
  date: String,
  time: String,
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

// ✅ Register User (with password hashing)
app.post("/api/register", async (req, res) => {
  try {
    console.log("Incoming request:", req.body);

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "❌ Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "✅ User registered successfully" });
  } catch (err) {
    console.error("❌ Error in /api/register:", err.message);
    res
      .status(500)
      .json({ message: "❌ Error registering user", error: err.message });
  }
});

// ✅ Login User (Verify hashed password)
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "❌ Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "❌ Invalid email or password" });
    }

    res.json({
      message: "✅ Login successful",
      user: { _id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error("❌ Error in /api/login:", err.message);
    res
      .status(500)
      .json({ message: "❌ Error logging in", error: err.message });
  }
});

// ✅ Book Appointment
app.post("/api/book-appointment", async (req, res) => {
  try {
    const { userEmail, doctor, date, time } = req.body;

    if (!userEmail || !doctor || !date || !time) {
      return res.status(400).json({ message: "❌ All fields are required" });
    }

    const newAppointment = new Appointment({ userEmail, doctor, date, time });
    await newAppointment.save();

    res.status(201).json({ message: "✅ Appointment booked successfully" });
  } catch (err) {
    console.error("❌ Error in /api/book-appointment:", err.message);
    res
      .status(500)
      .json({ message: "❌ Error booking appointment", error: err.message });
  }
});

// ✅ Fetch Appointments for a User
app.get("/api/appointments/:email", async (req, res) => {
  try {
    const { email } = req.params;

    const userAppointments = await Appointment.find({ userEmail: email });
    res.json(userAppointments);
  } catch (err) {
    console.error("❌ Error in /api/appointments:", err.message);
    res
      .status(500)
      .json({ message: "❌ Error fetching appointments", error: err.message });
  }
});

// ✅ Get All Users (Excluding Password)
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error("❌ Error in /api/users:", err.message);
    res
      .status(500)
      .json({ message: "❌ Error fetching users", error: err.message });
  }
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
