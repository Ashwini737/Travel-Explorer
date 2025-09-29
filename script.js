// ====== CONFIG ======
const accessKey = "siFYHrdqcHVEcRltdcDcKx3pdX7Xed9FDX1S_3kBNZI"; 
const weatherApiKey = "a9c63c7e1439ac3a057b5de121745673";

// ====== DOM ELEMENTS ======
const sourceInput = document.getElementById("source-input");
const destinationInput = document.getElementById("destination-input");
const searchBtn = document.getElementById("search-btn");
const destinationGrid = document.getElementById("destinationGrid");
const hotelsGrid = document.getElementById("hotelsGrid");
const attractionsGrid = document.getElementById("attractionsGrid");
const restaurantsGrid = document.getElementById("restaurantsGrid");
const travelOptionsDiv = document.getElementById("travelOptions");
const filterType = document.getElementById("filterType");
const sortBy = document.getElementById("sortBy");

let travelData = [];
let countdownIntervals = {};

// ====== Fetch Destination Images ======
async function fetchImages(query) {
  destinationGrid.innerHTML = `<p class="no-results">Searching for "${query}" ...</p>`;
  try {
    const url = `https://api.unsplash.com/search/photos?page=1&query=${encodeURIComponent(query)}&client_id=${accessKey}&per_page=6`;
    const response = await fetch(url);
    const data = await response.json();

    destinationGrid.innerHTML = "";
    if (!data.results || data.results.length === 0) {
      destinationGrid.innerHTML = `<p class="no-results">No results found for "${query}"</p>`;
      return;
    }

    data.results.forEach(photo => {
      const card = document.createElement("div");
      card.classList.add("destination-card");
      const weatherId = `weather-${photo.id}`;
      card.innerHTML = `
        <img src="${photo.urls.small}" alt="${query}">
        <h3>${query}</h3>
        <div class="weather-info" id="${weatherId}">Loading weather...</div>
      `;
      destinationGrid.appendChild(card);
      fetchWeather(query, weatherId);
    });
  } catch (error) {
    console.error("Error fetching images:", error);
    destinationGrid.innerHTML = `<p class="no-results">Error fetching images</p>`;
  }
}

// ====== Fetch Hotels ======
async function fetchHotels(destination) {
  hotelsGrid.innerHTML = `<p class="no-results">Searching hotels in "${destination}" ...</p>`;
  try {
    const url = `https://api.unsplash.com/search/photos?page=1&query=${encodeURIComponent(destination + " hotel")}&client_id=${accessKey}&per_page=6`;
    const response = await fetch(url);
    const data = await response.json();

    hotelsGrid.innerHTML = "";
    if (!data.results || data.results.length === 0) {
      hotelsGrid.innerHTML = `<p class="no-results">No hotels found in "${destination}"</p>`;
      return;
    }

    data.results.forEach(photo => {
      const card = document.createElement("div");
      card.classList.add("destination-card");
      card.innerHTML = `
        <img src="${photo.urls.small}" alt="Hotel in ${destination}">
        <h3>Hotel</h3>
      `;
      hotelsGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching hotels:", error);
    hotelsGrid.innerHTML = `<p class="no-results">Error fetching hotels</p>`;
  }
}

// ====== Fetch Attractions ======
async function fetchAttractions(destination) {
  attractionsGrid.innerHTML = `<p class="no-results">Searching attractions in "${destination}" ...</p>`;
  try {
    const url = `https://api.unsplash.com/search/photos?page=1&query=${encodeURIComponent(destination + " attractions")}&client_id=${accessKey}&per_page=6`;
    const response = await fetch(url);
    const data = await response.json();

    attractionsGrid.innerHTML = "";
    if (!data.results || data.results.length === 0) {
      attractionsGrid.innerHTML = `<p class="no-results">No attractions found in "${destination}"</p>`;
      return;
    }

    data.results.forEach(photo => {
      const card = document.createElement("div");
      card.classList.add("destination-card");
      card.innerHTML = `
        <img src="${photo.urls.small}" alt="Attraction in ${destination}">
        <h3>Attraction</h3>
      `;
      attractionsGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching attractions:", error);
    attractionsGrid.innerHTML = `<p class="no-results">Error fetching attractions</p>`;
  }
}

// ====== Fetch Restaurants ======
async function fetchRestaurants(destination) {
  restaurantsGrid.innerHTML = `<p class="no-results">Searching restaurants in "${destination}" ...</p>`;
  try {
    const url = `https://api.unsplash.com/search/photos?page=1&query=${encodeURIComponent(destination + " restaurants")}&client_id=${accessKey}&per_page=6`;
    const response = await fetch(url);
    const data = await response.json();

    restaurantsGrid.innerHTML = "";
    if (!data.results || data.results.length === 0) {
      restaurantsGrid.innerHTML = `<p class="no-results">No restaurants found in "${destination}"</p>`;
      return;
    }

    data.results.forEach(photo => {
      const card = document.createElement("div");
      card.classList.add("destination-card");
      card.innerHTML = `
        <img src="${photo.urls.small}" alt="Restaurant in ${destination}">
        <h3>Restaurant</h3>
      `;
      restaurantsGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    restaurantsGrid.innerHTML = `<p class="no-results">Error fetching restaurants</p>`;
  }
}

// ====== Fetch Weather ======
async function fetchWeather(city, elementId) {
  try {
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${weatherApiKey}`;
    const res = await fetch(weatherUrl);
    const data = await res.json();
    const el = document.getElementById(elementId);

    if (data.main) {
      el.innerHTML = `🌡 ${data.main.temp}°C | ${data.weather[0].main} | 💧 ${data.main.humidity}%`;
    } else {
      el.innerText = "Weather unavailable";
    }
  } catch {
    document.getElementById(elementId).innerText = "Weather unavailable";
  }
}

// ====== Countdown Timer ======
function startCountdown(time, elementId, label) {
  const targetTime = new Date(time).getTime();
  const countdownElement = document.getElementById(elementId);

  if (countdownIntervals[elementId]) clearInterval(countdownIntervals[elementId]);

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetTime - now;
    if (diff <= 0) {
      countdownElement.textContent = `${label}: Departed/Arrived`;
      clearInterval(countdownIntervals[elementId]);
      return;
    }
    const h = Math.floor(diff / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    countdownElement.textContent = `${label}: ${h}h ${m}m ${s}s`;
  }

  updateCountdown();
  countdownIntervals[elementId] = setInterval(updateCountdown, 1000);
}

// ====== Load Travel Options ======
function loadTravelOptions(source, destination) {
  travelData = [
    { type: "Bus", emoji: "🚌", operator: "VRL Travels", departure: "2025-09-29T06:00:00", arrival: "2025-09-29T11:00:00", cost: 450, duration: "5 hours" },
    { type: "Bus", emoji: "🚌", operator: "KSRTC Non-AC Seater", departure: "2025-09-29T09:30:00", arrival: "2025-09-29T14:30:00", cost: 400, duration: "5 hours" },
    { type: "Train", emoji: "🚆", operator: "Rani Chennamma Express", departure: "2025-09-29T07:30:00", arrival: "2025-09-29T12:15:00", cost: 320, duration: "4h 45m" },
    { type: "Flight", emoji: "✈", operator: "IndiGo 6E-245", departure: "2025-09-29T08:15:00", arrival: "2025-09-29T09:05:00", cost: 3500, duration: "50m" },
    { type: "Cab", emoji: "🚖", operator: "Ola Prime Sedan", departure: "On Demand", arrival: "5 hours approx", cost: 3000, duration: "5 hours" }
  ];
  renderTravelOptions();
}

// ====== Render Travel Options ======
function renderTravelOptions() {
  travelOptionsDiv.innerHTML = "";

  let filtered = [...travelData];
  if (filterType.value !== "all") filtered = filtered.filter(t => t.type === filterType.value);

  if (sortBy.value === "costLowHigh") filtered.sort((a, b) => a.cost - b.cost);
  if (sortBy.value === "costHighLow") filtered.sort((a, b) => b.cost - a.cost);
  if (sortBy.value === "departureEarly") filtered.sort((a, b) => new Date(a.departure) - new Date(b.departure));
  if (sortBy.value === "departureLate") filtered.sort((a, b) => new Date(b.departure) - new Date(a.departure));

  filtered.forEach(option => {
    const card = document.createElement("div");
    card.classList.add("travel-card");
    const depCountdownId = `dep-${option.operator.replace(/\s+/g, '')}`;

    card.innerHTML = `
      <h3>${option.emoji} ${option.type}</h3>
      <p><strong>Operator:</strong> ${option.operator}</p>
      <p><strong>Departure:</strong> ${option.departure !== "On Demand" ? new Date(option.departure).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "On Demand"}</p>
      <p><strong>Arrival:</strong> ${option.arrival !== "5 hours approx" ? new Date(option.arrival).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "5 hours approx"}</p>
      ${option.departure !== "On Demand" ? `<p id="${depCountdownId}" class="countdown"></p>` : ""}
      <p><strong>Duration:</strong> ${option.duration}</p>
      <p><strong>Cost:</strong> ₹${option.cost}</p>
    `;
    travelOptionsDiv.appendChild(card);

    if (option.departure !== "On Demand") startCountdown(option.departure, depCountdownId, "Departure in");
  });
}

// ====== EVENTS ======
searchBtn.addEventListener("click", () => {
  const source = sourceInput.value.trim();
  const destination = destinationInput.value.trim();
  if (!source || !destination) {
    alert("Please enter both source and destination!");
    return;
  }
  fetchImages(destination);
  fetchHotels(destination);
  fetchAttractions(destination);
  fetchRestaurants(destination);
  loadTravelOptions(source, destination);
});

filterType.addEventListener("change", renderTravelOptions);
sortBy.addEventListener("change", renderTravelOptions);

sourceInput.addEventListener("keypress", e => { if (e.key === "Enter") searchBtn.click(); });
destinationInput.addEventListener("keypress", e => { if (e.key === "Enter") searchBtn.click(); });
