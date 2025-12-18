const API_BASE = "http://localhost:4000/api"; // change to your deployed backend

const serviceSelect = document.getElementById("service");
const searchBtn = document.getElementById("searchBtn");
const parloursDiv = document.getElementById("parlours");
const bookingSummary = document.getElementById("bookingSummary");

async function loadServices() {
  try {
    const res = await fetch(`${API_BASE}/services`);
    const services = await res.json();
    serviceSelect.innerHTML = services.map(s => `<option value="${s._id}" data-price="${s.price}">${s.name}</option>`).join("");
  } catch (e) {
    console.error(e);
    alert("Failed to load services.");
  }
}

function renderParlours(parlours, selectedServiceId, mode, date, time) {
  parloursDiv.innerHTML = "";
  if (!parlours.length) {
    parloursDiv.innerHTML = "<p>No parlours found. Try another city.</p>";
    return;
  }
  parlours.forEach(p => {
    const service = p.services.find(s => s._id === selectedServiceId);
    const basePrice = service ? service.price : 0;
    // simple discount: 10% if booked via web app
    const discount = mode === "PARLOUR" ? 0.05 : 0.10;
    const finalPrice = Math.round(basePrice * (1 - discount));

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.name} <span class="badge">${p.city}</span></h3>
      <p>${p.address}</p>
      <p><strong>Service:</strong> ${service ? service.name : "N/A"}</p>
      <p class="price">Base: ₹${basePrice} | Discount: ${Math.round(discount*100)}% | Final: ₹${finalPrice}</p>
      <button class="bookBtn">Book</button>
    `;
    card.querySelector(".bookBtn").addEventListener("click", () =>
      createBooking({
        parlourId: p._id,
        serviceId: selectedServiceId,
        mode,
        date,
        time,
        finalPrice
      })
    );
    parloursDiv.appendChild(card);
  });
}

async function searchParlours() {
  const city = document.getElementById("city").value.trim();
  const selectedServiceId = serviceSelect.value;
  const mode = document.getElementById("mode").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!city || !selectedServiceId || !date || !time) {
    alert("Please fill city, service, date, and time.");
    return;
  }
  try {
    const res = await fetch(`${API_BASE}/parlours?city=${encodeURIComponent(city)}&service=${selectedServiceId}&mode=${mode}`);
    const parlours = await res.json();
    renderParlours(parlours, selectedServiceId, mode, date, time);
  } catch (e) {
    console.error(e);
    alert("Failed to search parlours.");
  }
}

async function createBooking(payload) {
  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    bookingSummary.innerHTML = `
      <div class="card">
        <h3>Booking confirmed 🎉</h3>
        <p><strong>Booking ID:</strong> ${data._id}</p>
        <p><strong>Parlour:</strong> ${data.parlour?.name || payload.parlourId}</p>
        <p><strong>Service:</strong> ${data.service?.name || payload.serviceId}</p>
        <p><strong>Type:</strong> ${data.mode}</p>
        <p><strong>Date & Time:</strong> ${data.date} ${data.time}</p>
        <p><strong>Amount:</strong> ₹${data.amount}</p>
      </div>
    `;
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  } catch (e) {
    console.error(e);
    alert("Failed to create booking.");
  }
}

searchBtn.addEventListener("click", searchParlours);
loadServices();