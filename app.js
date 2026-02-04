console.log("APP.JS IS RUNNING");

const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Event = require("./models/event");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;

// Root test
app.get("/", (req, res) => {
  res.send("GeethsConnect Backend is Running");
});

// Test route (for sanity check)
app.get("/api/events/test", (req, res) => {
  res.send("EVENT ROUTES WORKING");
});

// CREATE event
app.post("/api/events/create", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET active events (announcement logic)
app.get("/api/events", async (req, res) => {
  try {
    const today = new Date();

    const events = await Event.find({
      startDate: { $lte: today },
      endDate: { $gte: today },
    });

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
