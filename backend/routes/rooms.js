// Stage 2: Rooms API
//
// Endpoints to implement in this file:
//   GET  /api/rooms       -> return the full list of rooms
//   GET  /api/rooms/:id   -> return a single room by id (404 if not found)
//
// The GET /api/rooms route is done for you as a worked example.
// Your job: implement GET /api/rooms/:id using the same pattern.

const express = require("express");
const router = express.Router();
const { readData } = require("../utils/jsonStore");

// GET /api/rooms  (already implemented - study this pattern)
router.get("/", (req, res) => {
  const rooms = readData("rooms.json");
  res.json(rooms);
});

// GET /api/rooms/:id
router.get("/:id", (req, res) => {
  // 1. Read rooms.json using readData()
  const rooms = readData("rooms.json");

  // 2. Find the room whose "id" matches the id in the URL
  //    (for /api/rooms/r3, req.params.id is "r3")
  const room = rooms.find((r) => r.id === req.params.id);

  // 3. If found, send it back
  if (room) {
    res.json(room);
  } else {
    // 4. If not found, send a 404 "not found" error
    res.status(404).json({ error: "Room not found" });
  }
});

module.exports = router;