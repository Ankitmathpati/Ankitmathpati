const venues = [
  {
    name: "Syed Convention Hall",
    locality: "Naubad, Bidar",
    type: "Convention Hall",
    capacity: 1200,
    price: 350000,
    rating: 4.4,
    amenities: ["AC Hall", "Parking", "Stage Decor", "Catering Space"],
    booking: {
      advance: "40% advance",
      documents: "ID proof + address proof",
      cancellation: "25% refundable if cancelled 60 days before",
      timing: "6 AM - 11 PM"
    }
  },
  {
    name: "Navajeevan Banquet",
    locality: "KEB Road, Bidar",
    type: "Banquet Hall",
    capacity: 500,
    price: 180000,
    rating: 4.2,
    amenities: ["Generator", "Bridal Room", "Sound System"],
    booking: {
      advance: "30% advance",
      documents: "Aadhaar/PAN",
      cancellation: "50% refundable if cancelled 45 days before",
      timing: "8 AM - 10:30 PM"
    }
  },
  {
    name: "Fort View Wedding Lawn",
    locality: "Basavakalyan Road, Bidar",
    type: "Lawn + Hall",
    capacity: 1500,
    price: 420000,
    rating: 4.5,
    amenities: ["Open Lawn", "Valet", "Kitchen", "DJ Space"],
    booking: {
      advance: "50% advance",
      documents: "ID proof + booking form",
      cancellation: "Non-refundable on peak dates",
      timing: "Flexible with prior approval"
    }
  },
  {
    name: "Royal Palace Function Hall",
    locality: "Humnabad Ring Road, Bidar",
    type: "Banquet Hall",
    capacity: 700,
    price: 240000,
    rating: 4.1,
    amenities: ["AC", "Lift", "Dining Hall", "Guest Rooms"],
    booking: {
      advance: "35% advance",
      documents: "Government photo ID",
      cancellation: "30% deduction on cancellation",
      timing: "7 AM - 11 PM"
    }
  },
  {
    name: "Gurukrupa Function Hall",
    locality: "Old City, Bidar",
    type: "Banquet Hall",
    capacity: 350,
    price: 120000,
    rating: 3.9,
    amenities: ["Basic Decor", "Dining Area", "Power Backup"],
    booking: {
      advance: "25% advance",
      documents: "Aadhaar copy",
      cancellation: "20% processing fee",
      timing: "7 AM - 10 PM"
    }
  },
  {
    name: "Deccan Crown Convention Center",
    locality: "Udgir Road, Bidar",
    type: "Convention Hall",
    capacity: 950,
    price: 300000,
    rating: 4.3,
    amenities: ["Central AC", "Parking", "LED Wall", "Catering"],
    booking: {
      advance: "40% advance",
      documents: "ID + contact details",
      cancellation: "40% refundable if 30 days before",
      timing: "6 AM - Midnight"
    }
  }
];

const accessories = {
  "Bride Essentials": [
    "Wedding saree/lehengas",
    "Reception outfit",
    "Jewellery set (necklace, bangles, earrings)",
    "Footwear + extra pair",
    "Makeup kit and bridal touch-up kit"
  ],
  "Groom Essentials": [
    "Sherwani/suit",
    "Reception outfit",
    "Shoes + mojari",
    "Safa/turban",
    "Watch and grooming kit"
  ],
  "Ceremony Materials": [
    "Mangalasutra and toe rings",
    "Garlands and flower accessories",
    "Haldi/Mehendi essentials",
    "Pooja samagri",
    "Invitation cards / e-invite links"
  ],
  "Venue & Guest Logistics": [
    "Stage decoration",
    "Seating and table setup",
    "Photography and videography team",
    "Guest welcome kit",
    "Return gifts"
  ]
};

const events = [
  { when: "3-6 Months Before", item: "Finalize budget, guest count, and function hall booking" },
  { when: "2-3 Months Before", item: "Book caterer, decor, photographer, makeup and music" },
  { when: "45 Days Before", item: "Finalize invitation list and send invite cards" },
  { when: "30 Days Before", item: "Plan Mehendi, Haldi, Sangeet event flow and outfits" },
  { when: "15 Days Before", item: "Trial makeup, dance rehearsals, and vendor payment review" },
  { when: "Wedding Week", item: "Confirm guest stay, transport, food menu, and event sequence" }
];

function initializeApp() {
  const searchInput = document.querySelector("#searchInput");
  const capacityInput = document.querySelector("#capacityInput");
  const budgetInput = document.querySelector("#budgetInput");
  const typeInput = document.querySelector("#typeInput");
  const capacityValue = document.querySelector("#capacityValue");
  const venueList = document.querySelector("#venueList");
  const resultCount = document.querySelector("#resultCount");
  const accessoriesRoot = document.querySelector("#accessories");
  const eventsRoot = document.querySelector("#eventsTimeline");

  if (
    !searchInput ||
    !capacityInput ||
    !budgetInput ||
    !typeInput ||
    !capacityValue ||
    !venueList ||
    !resultCount ||
    !accessoriesRoot ||
    !eventsRoot
  ) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<p style="margin:1rem;color:#b00020;font-weight:700;">UI failed to initialize. Please open index.html directly or run a local server with: python3 -m http.server 8000</p>'
    );
    return;
  }

  function renderVenues() {
    const query = searchInput.value.trim().toLowerCase();
    const minCapacity = Number(capacityInput.value);
    const maxBudget = Number(budgetInput.value) || Number.MAX_SAFE_INTEGER;
    const type = typeInput.value;

    const filtered = venues.filter((venue) => {
      const matchesQuery =
        venue.name.toLowerCase().includes(query) || venue.locality.toLowerCase().includes(query);
      const matchesCapacity = venue.capacity >= minCapacity;
      const matchesBudget = venue.price <= maxBudget;
      const matchesType = type === "all" || venue.type === type;
      return matchesQuery && matchesCapacity && matchesBudget && matchesType;
    });

    resultCount.textContent = `${filtered.length} halls match your filters`;

    if (!filtered.length) {
      venueList.innerHTML =
        '<p class="empty-state">No halls match current filters. Try lowering capacity or increasing budget.</p>';
      return;
    }

    venueList.innerHTML = filtered
      .map(
        (venue) => `
      <article class="venue-card">
        <h3>${venue.name}</h3>
        <div class="meta">
          <span>📍 ${venue.locality}</span>
          <span>👥 Capacity: ${venue.capacity}</span>
          <span>💰 Approx price: ₹${venue.price.toLocaleString("en-IN")}</span>
          <span>⭐ Rating: ${venue.rating}</span>
        </div>
        <div class="badges">
          ${venue.amenities.map((item) => `<span class="badge">${item}</span>`).join("")}
        </div>
        <div class="booking">
          <strong>Booking Criteria</strong>
          <div>Advance: ${venue.booking.advance}</div>
          <div>Documents: ${venue.booking.documents}</div>
          <div>Cancellation: ${venue.booking.cancellation}</div>
          <div>Timing: ${venue.booking.timing}</div>
        </div>
      </article>
      `
      )
      .join("");
  }

  function renderAccessories() {
    accessoriesRoot.innerHTML = Object.entries(accessories)
      .map(
        ([group, items]) => `
      <article class="checklist-box">
        <h3>${group}</h3>
        <ul>
          ${items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
      `
      )
      .join("");
  }

  function renderEvents() {
    eventsRoot.innerHTML = events
      .map(
        ({ when, item }) => `
      <article class="timeline-item">
        <h3>${when}</h3>
        <p>${item}</p>
      </article>
      `
      )
      .join("");
  }

  [searchInput, capacityInput, budgetInput, typeInput].forEach((input) => {
    input.addEventListener("input", renderVenues);
  });

  capacityInput.addEventListener("input", () => {
    capacityValue.textContent = `${capacityInput.value}+ guests`;
  });

  renderVenues();
  renderAccessories();
  renderEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
