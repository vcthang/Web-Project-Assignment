// Stage 2: Bookings API
//
// Endpoints in this file:
//   GET    /api/bookings       -> return the full list of bookings
//   POST   /api/bookings       -> create a new booking, save it to bookings.json
//   DELETE /api/bookings/:id   -> remove a booking by id

const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// GET /api/bookings
router.get("/", (req, res) => {
  // 1. Read bookings.json  2. Send it back
  const bookings = readData("bookings.json");
  res.json(bookings);
});

// POST /api/bookings
router.post("/", (req, res) => {
  // 1. Pull the fields out of the JSON the browser sent us
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body;

  // 2. Make sure the required fields are there (purpose is optional)
  if (!roomId || !clubName || !date || !startTime || !endTime) {
    return res
      .status(400)
      .json({ error: "roomId, clubName, date, startTime and endTime are required" });
  }

  // Also make sure the room actually exists
  const rooms = readData("rooms.json");
  if (!rooms.some((room) => room.id === roomId)) {
    return res.status(400).json({ error: "That room does not exist" });
  }

  // 3. Read the current bookings
  const bookings = readData("bookings.json");

  // 4. Build the new booking with a unique id
  const newBooking = {
    id: Date.now().toString(),
    roomId,
    clubName,
    date,
    startTime,
    endTime,
    purpose: purpose || "",
  };

  // 5. Add it to the list and save the file
  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  // 6. Send back the new booking with status 201 ("Created")
  res.status(201).json(newBooking);
});

// DELETE /api/bookings/:id
router.delete("/:id", (req, res) => {
  // 1. Read the current bookings
  const bookings = readData("bookings.json");

  // 2. Keep every booking EXCEPT the one with this id
  const remaining = bookings.filter((booking) => booking.id !== req.params.id);

  // 3. If the list didn't get shorter, that id didn't exist
  if (remaining.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  // 4. Save the shorter list
  writeData("bookings.json", remaining);

  // 5. Confirm it worked
  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;