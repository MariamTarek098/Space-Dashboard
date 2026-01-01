const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
const toggleButton = document.getElementById("sidebar-toggle");
const sidebar = document.getElementById("sidebar");

// Toggle sidebar
toggleButton.addEventListener("click", () => {
  sidebar.classList.toggle("sidebar-mobile");
});

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
  const clickedOutside =
    !sidebar.contains(e.target) && !toggleButton.contains(e.target);
  // console.log(!sidebar.contains(e.target));
  if (clickedOutside) {
    sidebar.classList.add("sidebar-mobile"); //  close
  }
});

navLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
    // hide all sections
    sections.forEach((section) => section.classList.add("hidden"));

    // remove active from all links
    navLinks.forEach((nav) => {
      nav.classList.remove("bg-blue-500/10", "text-blue-400");
      nav.classList.add("text-slate-300");
    });

    // show matching section
    sections[index].classList.remove("hidden");

    // activate nav
    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300");
  });
});

 // TODAY IN SPACE
function showLoadingDate() {
  const dateEl = document.getElementById("apod-date");
  const title = document.getElementById("apod-title");
  const explanation = document.getElementById("apod-explanation");
  const dateDetail = document.getElementById("apod-date-detail");
  const loadingEl = document.getElementById("apod-loading");
  const imgEl = document.getElementById("apod-image");

  if (dateEl) dateEl.textContent = "Astronomy Picture of the Day – Loading...";
  if (title) title.textContent = "Loading ...";
  if (dateDetail)
    dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i> Loading ...`;
  if (explanation) explanation.textContent = "Loading Description ...";
  if (loadingEl) loadingEl.classList.remove("hidden");
  if (imgEl) imgEl.classList.add("hidden");
}

const today = new Date().toISOString().split("T")[0];

async function getInfo(date = today) {
  showLoadingDate();
  const response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=UdOLbRJLG0tirmgULGtC13dDuakK8M4oG7d9NR64&date=${date}`
  );
  const data = await response.json();
  displayDate(data);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatDateShort(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function displayDate(d) {
  const htmlMarkup = `
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 class="text-xl md:text-2xl font-space font-bold mb-1">
            Today in Space
          </h2>
          <p id="apod-date" class="text-slate-400 text-xs md:text-sm">
            Astronomy Picture of the Day - ${formatDate(d.date)}
          </p>
        </div>
        <div class="flex items-center space-x-2 md:space-x-3">
          <label for="apod-date-input" class="date-input-wrapper">
            <input
              type="date"
              id="apod-date-input"
              class="custom-date-input"
              value="${d.date}"
              max="${today}"
              min="1995-06-16"
            />
            <span id="apod-date-text" class="text-sm"></span>
          </label>
          <button id="load-date-btn" class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2">
            <i class="fas fa-search"></i>
            <span class="hidden sm:inline">Load</span>
          </button>
          <button id="today-apod-btn" class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm">
            Today
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
        <div class="xl:col-span-2">
          <div id="apod-image-container" class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center">
            <div id="apod-loading" class="text-center hidden">
              <i class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"></i>
              <p class="text-slate-400">Loading today's image...</p>
            </div>
            <img id="apod-image" class="w-full h-full object-cover" src="${
              d.url
            }" alt="Astronomy Picture of the Day" />
          </div>
        </div>

        <div class="space-y-4 md:space-y-6">
          <div class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6">
            <h3 id="apod-title" class="text-lg md:text-2xl font-semibold mb-3 md:mb-4">
              ${d.title}
            </h3>
            <div class="flex items-center space-x-4 mb-4 text-sm text-slate-400">
              <span id="apod-date-detail"><i class="far fa-calendar mr-2"></i>${formatDate(
                d.date
              )}</span>
            </div>
            <p id="apod-explanation" class="text-slate-300 leading-relaxed mb-4">
              ${d.explanation}
            </p>
            <div id="apod-copyright" class="text-xs text-slate-400 italic mb-4">
              &copy; Copyright:  ${d.copyright || "NASA"}
            </div>

          </div>
             <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-3 flex items-center">
                  <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                  Image Details
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${d.date}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">${
                      d.media_type
                    }</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>
                </div>
              </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("today-in-space").innerHTML = htmlMarkup;

  const dateInput = document.getElementById("apod-date-input");
  const dateText = document.getElementById("apod-date-text");
  const loadBtn = document.getElementById("load-date-btn");
  const todayBtn = document.getElementById("today-apod-btn");

  dateText.textContent = formatDateShort(dateInput.value);

  dateInput.addEventListener("change", () => {
    dateText.textContent = formatDateShort(dateInput.value);
  });

  // click Load button fetch selected date
  loadBtn.addEventListener("click", () => {
    getInfo(dateInput.value);
  });

  // click Today button fetch today
  todayBtn.addEventListener("click", () => {
    dateInput.value = today;
    dateText.textContent = formatDateShort(today);
    getInfo(today);
  });
}
getInfo();



// Launches
async function getUpcomingLaunches() {
  const response = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming"
  );
  const info = await response.json();
  console.log(info);

  displayInfo(info.results);
}

getUpcomingLaunches();

// FORMATTERS
function formatFullLaunchDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatLaunchTimeUTC(dateStr) {
  return (
    new Date(dateStr).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }) + " UTC"
  );
}

function calculateDaysUntil(launchDateStr) {
  const launchDate = new Date(launchDateStr);
  const today = new Date();

  // Difference in milliseconds
  const diffMs = launchDate - today;

  // Convert milliseconds to days 
  const daysLeft = Math.max(Math.ceil(diffMs / (1000 * 60 * 60 * 24)), 0);

  return daysLeft;
}
//  GRID CONTAINER

function displayInfo(launches) {
  const featured = launches[0];

  const htmlMarkup = `
    <div class="max-w-7xl mx-auto">
      <div class="mb-6 md:mb-8">
        <h2 class="text-2xl md:text-3xl font-space font-bold mb-2">
          Upcoming Launches
        </h2>
        <p class="text-slate-400 text-sm md:text-base">
          Real-time tracking of the next missions to space
        </p>
      </div>

      <div id="featured-launch" class="mb-8">
        <div
          class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
        >
          <div
            class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
          ></div>

          <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
            <div class="flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-3 mb-4">
                  <span
                    class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                  >
                    <i class="fas fa-star"></i>
                    Featured Launch
                  </span>
                  <span
                    class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                  >
                    Go
                  </span>
                </div>

                <h3 class="text-3xl font-bold mb-3 leading-tight">
                  ${featured.name}
                </h3>

                <div
                  class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                >
                  <div class="flex items-center gap-2">
                    <i class="fas fa-building"></i>
                    <span>${featured.launch_service_provider.name}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <i class="fas fa-rocket"></i>
                    <span>${featured.rocket?.configuration.name}</span>
                  </div>
                </div>
<div
  class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
>
  <i class="fas fa-clock text-2xl text-blue-400"></i>
  <div>
    <p id="days-until-launch" class="text-2xl font-bold text-blue-400">0</p>
    <p class="text-xs text-slate-400">Days Until Launch</p>
  </div>
</div>

                <div class="grid xl:grid-cols-2 gap-4 mb-6">
                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-calendar"></i>
                      Launch Date
                    </p>
                    <p class="font-semibold">
                      ${formatFullLaunchDate(featured.net)}
                    </p>
                  </div>

                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-clock"></i>
                      Launch Time
                    </p>
                    <p class="font-semibold">
                      ${formatLaunchTimeUTC(featured.net)}
                    </p>
                  </div>

                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-map-marker-alt"></i>
                      Location
                    </p>
                    <p class="font-semibold text-sm">
                      ${featured.pad.location.name}
                    </p>
                  </div>

                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-globe"></i>
                      Country
                    </p>
                    <p class="font-semibold">
                      ${featured.pad.country.name}
                    </p>
                  </div>
                </div>

                <p class="text-slate-300 leading-relaxed mb-6">
                  ${featured.mission?.description}
                </p>
              </div>
               <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
            </div>

            <div class="relative">
              <div
                class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
              >
                <img
                  src="${
                    featured.image?.image_url ||
                    "./assets/images/launch-placeholder.png"
                  }"
                  alt="Launch Image"
                  class="w-full h-full object-cover"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-6">
        <h3 class="text-xl font-semibold mb-4">All Upcoming Launches</h3>
      </div>

      <div
        id="launches-grid"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      ></div>
    </div>
  `;

  document.getElementById("launches").innerHTML = htmlMarkup;

  displayCards(launches.slice(1));

  const daysUntil = calculateDaysUntil(featured.net);

  document.getElementById("days-until-launch").textContent = daysUntil;
}
// CARDS

function displayCards(cards) {
  let htmlMarkup = "";

  cards.forEach((launch) => {
    htmlMarkup += `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <!-- Image -->
        <div class="relative h-48 overflow-hidden rounded-t-2xl bg-slate-900/50">
          <img
            src="${
              launch.image?.image_url ||
              "./assets/images/launch-placeholder.png"
            }"
            alt="${launch.image?.name || "Launch Image"}"
            class="w-full h-full object-cover"
            onerror="this.onerror=null;this.src='./assets/images/launch-placeholder.png';"
          />
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
               ${launch.status.abbrev}
            </span>
          </div>
        </div>

        <!-- Card Content -->
        <div class="p-5">
          <h4 class="font-bold text-lg mb-2 group-hover:text-blue-400">
            ${launch.name}
          </h4>

          <p class="text-sm text-slate-400 mb-3">
            ${launch.launch_service_provider?.name || "Unknown"}
          </p>

          <div class="space-y-2 text-sm text-slate-300">
            <div>
              <i class="fas fa-calendar"></i>
              ${formatDateShort(launch.net)}
            </div>
            <div>
              <i class="fas fa-clock"></i>
              ${formatLaunchTimeUTC(launch.net)}
            </div>
            <div>
              <i class="fas fa-rocket"></i>
              ${launch.rocket?.configuration?.name || "—"}
            </div>
            <div>
              <i class="fas fa-map-marker-alt"></i>
              ${launch.pad?.name || "Unknown"}
            </div>
          </div>

          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("launches-grid").innerHTML = htmlMarkup;
}

let planetsMap = {};

async function solarSystem() {
  try {
    const response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );

    const data = await response.json();
    console.log(data); 

    const planets = data.bodies;
planets.forEach((p) => {
  const key = p.englishName.toLowerCase(); 
  planetsMap[key] = p;
});

    //  tabs working Earth default
    document.querySelector('[data-planet-id="earth"]')?.click();
  } catch (err) {
    console.error("Error loading planets:", err);
  }
}

solarSystem();


const planetCards = document.querySelectorAll(".planet-card");

planetCards.forEach((card) => {
  card.addEventListener("click", () => {
    const planetId = card.dataset.planetId;
    const planet = planetsMap[planetId];
    if (!planet) return;

    // Tab active state
    planetCards.forEach((c) => c.classList.remove("ring-2", "ring-blue-500"));
    card.classList.add("ring-2", "ring-blue-500");

    // Image 
    const img = document.getElementById("planet-detail-image");
    img.src = `./assets/images/${planetId}.png`;
    img.alt = planet.englishName;

    // Basic info
    document.getElementById("planet-detail-name").textContent =
      planet.englishName;

    document.getElementById("planet-detail-description").textContent =
      planet.description ;

    // Stats mapping
    document.getElementById("planet-distance").textContent =
      planet.semimajorAxis
        ? `${(planet.semimajorAxis / 1_000_000).toFixed(1)}M km`
        : "N/A";

    document.getElementById("planet-radius").textContent = planet.meanRadius
      ? `${planet.meanRadius.toLocaleString()} km`
      : "N/A";

    document.getElementById("planet-mass").textContent = planet.mass?.massValue
      ? `${planet.mass.massValue} × 10^25 kg`
      : "N/A";

    document.getElementById("planet-density").textContent = planet.density
      ? `${planet.density} g/cm³`
      : "N/A";

    document.getElementById("planet-orbital-period").textContent =
      planet.sideralOrbit ? `${planet.sideralOrbit} days` : "N/A";

    document.getElementById("planet-rotation").textContent =
      planet.sideralRotation ? `${planet.sideralRotation} hours` : "N/A";

    document.getElementById("planet-moons").textContent = planet.moons
      ? planet.moons.length
      : "0";

    document.getElementById("planet-gravity").textContent = planet.gravity
      ? `${planet.gravity} m/s²`
      : "N/A";

    // Discovery info
    document.getElementById("planet-discoverer").textContent =
      planet.discoveredBy || "Known since antiquity";

    document.getElementById("planet-discovery-date").textContent =
      planet.discoveryDate || "Ancient times";

    document.getElementById("planet-body-type").textContent =
      planet.bodyType || "Planet";

    document.getElementById("planet-volume").textContent = planet.vol?.volValue
      ? `${planet.vol.volValue} × 10^${planet.vol.volExponent}  km³`
      : "N/A";

    // Quick facts 
    const factsEl = document.getElementById("planet-facts");
    factsEl.innerHTML = `
      <li class="flex items-start">
        <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
        <span class="text-slate-300">
          Mass: ${planet.mass.massValue || "N/A"} × 10^${
      planet.mass.massExponent
    } kg
        </span>
      </li>
      <li class="flex items-start">
        <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
        <span class="text-slate-300">
          Surface gravity: ${planet.gravity || "N/A"}  m/s²
        </span>
      </li>
      <li class="flex items-start">
        <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
        <span class="text-slate-300">
          Density: ${planet.density}  g/cm³
        </span>
      </li>
      <li class="flex items-start">
        <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
        <span class="text-slate-300">
          Axial tilt: ${planet.axialTilt}°
        </span>
      </li>
    `;
    //  Orbital  

    document.getElementById("planet-perihelion").textContent = planet.perihelion
      ? `${(planet.perihelion / 1_000_000).toFixed(1)}M km`
      : "N/A";

    document.getElementById("planet-aphelion").textContent = planet.aphelion
      ? `${(planet.aphelion / 1_000_000).toFixed(1)}M km`
      : "N/A";

    document.getElementById("planet-eccentricity").textContent =
      planet.eccentricity != null ? planet.eccentricity.toFixed(4) : "N/A";

    document.getElementById("planet-inclination").textContent =
      planet.inclination != null ? `${planet.inclination}°` : "N/A";

    document.getElementById("planet-axial-tilt").textContent =
      planet.axialTilt != null ? `${planet.axialTilt}°` : "N/A";

    document.getElementById("planet-temp").textContent =
      planet.avgTemp != null
        ? `${(planet.avgTemp)}°C`
        : "N/A";

    document.getElementById("planet-escape").textContent =
      planet.escape != null
        ? `${(planet.escape / 1000)} km/s`
        : "N/A";

  });
});

