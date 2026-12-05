// booking.js
//
// Handles the "Book a Room" form on booking.html.
// Use rooms.js as your reference for how to fetch data and build
// HTML with template strings.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");

  // 1. Get the list of rooms from api.js
  const rooms = await getRooms();

  // 2. Turn each room into an <option> tag
  const optionsHtml = rooms
    .map((room) => `<option value="${room.id}">${room.name} (seats ${room.capacity})</option>`)
    .join("");

  // 3. Add them after the "-- Select a room --" option already in the HTML
  select.insertAdjacentHTML("beforeend", optionsHtml);
}

async function handleBookingSubmit(event) {
  event.preventDefault(); // stop the browser from reloading the page

  const statusEl = document.getElementById("form-status");

  // 1 + 2. Read each form field into one bookingData object
  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value.trim(),
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value.trim(),
  };

  try {
    // 3. Save it (mock data in Stage 1, the real server in Stage 3)
    const newBooking = await createBooking(bookingData);
    console.log("Booking created:", newBooking);

    // 4. Show a success message and clear the form
    statusEl.textContent = `Booked! ${bookingData.clubName} on ${bookingData.date}, ${bookingData.startTime}-${bookingData.endTime}.`;
    statusEl.className = "status-message success";
    event.target.reset();
  } catch (error) {
    // 5. Something went wrong: show an error message
    console.error(error);
    statusEl.textContent = "Sorry, the booking could not be saved. Please try again.";
    statusEl.className = "status-message error";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
