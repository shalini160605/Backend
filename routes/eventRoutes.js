const express = require("express");
const Event = require("../models/event");

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("EVENT ROUTES WORKING");
});

router.post("/create", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
