const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-destination]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#planner-destination").value = link.dataset.destination;
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const tripIdeas = {
  italy: {
    name: "Italy",
    weekend: "Choose one city as your base, leave time for its local market, and take an easy day trip nearby.",
    week: "Pair a few nights in a city with a slower coastal or countryside stay. Leave travel days unhurried.",
    fortnight: "Explore two regions at a relaxed pace, using trains where practical and allowing time between stops."
  },
  japan: {
    name: "Japan",
    weekend: "Settle into one neighborhood, explore on foot, and plan one cultural visit rather than racing between sights.",
    week: "Combine a few days in a major city with a smaller nearby destination. Check rail routes before choosing your base.",
    fortnight: "Follow a simple city-to-city route, balancing well-known places with quieter days and local neighborhoods."
  },
  morocco: {
    name: "Morocco",
    weekend: "Stay close to the medina, take time to get your bearings, and arrange any longer excursions with a local operator.",
    week: "Combine a city stay with one nearby region, checking seasonal conditions and transport before setting out.",
    fortnight: "Build in rest days between regions and confirm the current route, weather, and local travel advice as you plan."
  },
  portugal: {
    name: "Portugal",
    weekend: "Pick one walkable base, explore its historic center, and leave an afternoon open for the waterfront or a café.",
    week: "Pair time in a city with a few nights in a nearby coastal town, checking transport options for your dates.",
    fortnight: "Travel between two or three regions without rushing, leaving room for local stops and changing plans."
  }
};

const durationNames = {
  weekend: "A long-weekend idea",
  week: "A one-week idea",
  fortnight: "A two-week idea"
};

document.querySelector("#planner-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const destination = tripIdeas[formData.get("destination")];
  const duration = formData.get("length");
  const result = document.querySelector("#plan-result");

  if (!destination || !durationNames[duration]) return;

  result.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = `${durationNames[duration]} in ${destination.name}`;
  const description = document.createElement("p");
  description.textContent = destination[duration];
  const note = document.createElement("p");
  note.textContent = "A sample starting point only. Confirm current transport, opening times, entry requirements, and local guidance before booking.";
  result.append(heading, description, note);
  result.hidden = false;
});
