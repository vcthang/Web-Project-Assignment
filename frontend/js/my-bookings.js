// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
  const container = document.getElementById("bookings-list");

  // 1. Get the bookings, plus the rooms so we can show room names
  const bookings = await getBookings();
  const rooms = await getRooms();

  // 2. Nothing booked yet? Show a friendly message and stop here.
  if (!bookings || bookings.length === 0) {
    container.innerHTML = `<p>No bookings yet. <a href="booking.html">Book a room</a> to get started!</p>`;
    return;
  }

  // 3 + 4. Build one .booking-item per booking and put them on the page
  container.innerHTML = bookings
    .map((booking) => bookingToHtml(booking, rooms))
    .join("");

  // 5. Make every "Cancel" button call handleCancelClick with its booking id
  container.querySelectorAll(".cancel-button").forEach((button) => {
    button.addEventListener("click", () => handleCancelClick(button.dataset.id));
  });
}

function bookingToHtml(booking, rooms) {
  // Look up the room's name; fall back to its id if it isn't found
  const room = rooms.find((r) => r.id === booking.roomId);
  const roomName = room ? room.name : booking.roomId;

  return `
    <div class="booking-item">
      <div>
        <h3>${escapeHtml(roomName)}</h3>
        <p><strong>Club:</strong> ${escapeHtml(booking.clubName)}</p>
        <p><strong>When:</strong> ${booking.date}, ${booking.startTime} - ${booking.endTime}</p>
        <p><strong>Purpose:</strong> ${escapeHtml(booking.purpose || "(none given)")}</p>
      </div>
      <button class="cancel-button" data-id="${booking.id}">Cancel</button>
    </div>
  `;
}

// Club names and purposes are typed in by users. If someone types
// something like "<b>Hi</b>", we want it shown as plain text, not
// treated as HTML. This swaps the special characters for safe codes.
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function handleCancelClick(bookingId) {
  // Ask first, so a mis-click doesn't delete a booking
  if (!confirm("Cancel this booking?")) {
    return;
  }

  // 1. Delete it (mock data in Stage 1, the real server in Stage 3)
  await deleteBooking(bookingId);

  // 2. Redraw the list so the canceled booking disappears
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);