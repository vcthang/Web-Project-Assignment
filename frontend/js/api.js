// api.js
//
// This file is the ONLY place that talks to the backend.
// rooms.js / booking.js / my-bookings.js all call the functions below -
// they never use fetch() directly.
//
// STAGE 3 (Integration): every function now uses fetch() to talk to
// the Express server. Start it with "npm start" (or "npm.cmd start")
// and open http://localhost:3000.

// ---------- Rooms ----------

async function getRooms() {
  const response = await fetch("/api/rooms");
  return await response.json();
}

async function getRoomById(id) {
  const response = await fetch(`/api/rooms/${id}`);
  return await response.json();
}

// ---------- Bookings ----------

async function getBookings() {
  const response = await fetch("/api/bookings");
  return await response.json();
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
  const data = await response.json();

  // If the server said no (for example 400 Bad Request), throw an error
  // so booking.js shows its red error message instead of "Booked!"
  if (!response.ok) {
    throw new Error(data.error || "Booking failed");
  }
  return data;
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error("Could not cancel booking");
  }
}