// ==============================
// WIKIMEDIA COMMONS IMAGE HELPER
// All images are real, freely-licensed BMW photos hosted on
// Wikimedia Commons (CC BY-SA / CC BY). Special:FilePath is the
// official stable direct-link redirect for Commons files.
// ==============================
function wiki(filename) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${filename}`;
}

// ==============================
// CAR DATA
// ==============================
const cars = [
  {
    id: "m3", series: "3", badge: "SEDAN", tag: "PETROL",
    name: "M3 Competition",
    desc: "The benchmark sport sedan. Rear-wheel drive purity, 3.0L twin-turbo six.",
    img: wiki("BMW_G80_M3_Competition_Alpine_White_(7).jpg"),
    power: "550` HP", zero: "3.5 s", top: "290 km/h"
  },
  {
    id: "m2", series: "2", badge: "COUPÉ", tag: "PETROL",
    name: "M2",
    desc: "The smallest, most agile M. A pure driver's coupé built for back roads.",
    img: wiki("BMW_M2_Competition_(51083639537).jpg"),
    power: "460 HP", zero: "4.1 s", top: "250 km/h"
  },
  {
    id: "m4", series: "4", badge: "COUPÉ", tag: "PETROL",
    name: "M4 Competition",
    desc: "Two doors, one mission: carve corners with the M3's heart in a lighter shell.",
    img: wiki("BMW_G82_M4_Competition_Aventurin_Red_Metallic_(5).jpg"),
    power: "503 HP", zero: "3.4 s", top: "290 km/h"
  },
  {
    id: "m5", series: "5", badge: "SEDAN", tag: "PLUG-IN HYBRID",
    name: "M5 Competition",
    desc: "Executive express with all-wheel drive traction and supercar pace.",
    img: wiki("BMW_M5_F90_black_3.jpg"),
    power: "617 HP", zero: "3.1 s", top: "305 km/h"
  },
  {
    id: "i5", series: "5", badge: "SEDAN", tag: "100% ELECTRIC",
    name: "i5 M60 Sedan",
    desc: "All-electric, M-tuned. Instant torque with zero tailpipe emissions.",
    img: wiki("2023_BMW_i5_M60.jpg"),
    power: "601 HP", zero: "3.8 s", top: "230 km/h"
  },
  {
    id: "z4", series: "Z", badge: "ROADSTER", tag: "PETROL",
    name: "Z4 M40i",
    desc: "Top down, straight-six howling. Weekend therapy on four wheels.",
    img: wiki("2019_BMW_Z4_M40i_Front.jpg"),
    power: "382 HP", zero: "4.4 s", top: "250 km/h"
  },
  {
    id: "x5m", series: "X", badge: "SUV", tag: "PETROL",
    name: "X5 M Competition",
    desc: "Full-size SUV, sports-car reflexes. Family-hauling and track-capable.",
    img: wiki("2023_BMW_X5_M_(G05)_1X7A0891.jpg"),
    power: "617 HP", zero: "3.8 s", top: "290 km/h"
  },
  {
    id: "x7", series: "X", badge: "SUV", tag: "PETROL",
    name: "X7 M60i",
    desc: "Three rows, M Performance power. Presence without compromise.",
    img: wiki("2024_BMW_X7_M60.jpg"),
    power: "530 HP", zero: "4.7 s", top: "250 km/h"
  },
  {
    id: "xm", series: "X", badge: "SUV", tag: "PLUG-IN HYBRID",
    name: "XM Label",
    desc: "BMW M's first standalone model in a generation. Bold, hybrid, unapologetic.",
    img: wiki("2023_BMW_XM_front_view.jpg"),
    power: "735 HP", zero: "3.8 s", top: "290 km/h"
  },
  {
    id: "i8", series: "8", badge: "COUPÉ", tag: "HYBRID",
    name: "i8 Roadster",
    desc: "Plug-in performance with scissor doors and a spaceship silhouette.",
    img: wiki("2016_BMW_i8.jpg"),
    power: "369 HP", zero: "4.4 s", top: "250 km/h"
  }
];

// ==============================
// MAGAZINE ARTICLES (demo copy)
// ==============================
const articles = [
  {
    topic: "Heritage",
    title: "The E30: How the First M3 Rewrote the Rulebook.",
    excerpt: "Homologation special, touring car legend, and the template every M car since has followed.",
    img: wiki("BMW_M3_E30_Evolution_Front_2025-06-28.jpg")
  },
  {
    topic: "Motorsport",
    title: "Inside the M Hybrid V8's Le Mans Debut.",
    excerpt: "What it takes to bring a factory prototype from simulator to the Circuit de la Sarthe.",
    img: wiki("BMW_M2_Competition_(51083639537).jpg")
  },
  {
    topic: "Electrified",
    title: "Torque Without a Tailpipe: Driving the i5 M60.",
    excerpt: "How BMW M tuned an EV to still feel like an M car — and where the differences show.",
    img: wiki("2023_BMW_i5_M60.jpg")
  },
  {
    topic: "Cars",
    title: "XM: The Case for M's Boldest Model Yet.",
    excerpt: "A standalone M model for the first time since the M1. We ask why now, and why like this.",
    img: wiki("2023_BMW_XM_front_view.jpg")
  },
  {
    topic: "How to",
    title: "Reading a Spec Sheet Like an Engineer.",
    excerpt: "0-100 times only tell part of the story. Here's what else to look at before you buy.",
    img: wiki("2019_BMW_Z4_M40i_Front.jpg")
  },
  {
    topic: "Culture",
    title: "Why the M2 Still Matters in an SUV World.",
    excerpt: "The smallest M is also the one enthusiasts argue about the most. We find out why.",
    img: wiki("BMW_M2_Competition_(51083639537).jpg")
  }
];

// ==============================
// HERITAGE TIMELINE
// ==============================
const timeline = [
  {
    year: "1972",
    title: "BMW Motorsport GmbH Founded",
    desc: "The division that would become BMW M starts life building race cars in Munich.",
    img: null
  },
  {
    year: "1986",
    title: "E30 M3",
    desc: "Built to homologate a touring car racer, it became the most successful touring car of its era on track — and the blueprint for every M3 since.",
    img: wiki("BMW_M3_E30_Evolution_Front_2025-06-28.jpg")
  },
  {
    year: "1998",
    title: "E39 M5",
    desc: "A 400-horsepower V8 sedan with no outward drama. Understated performance becomes an M signature.",
    img: null
  },
  {
    year: "2014",
    title: "i8",
    desc: "M's performance philosophy meets a plug-in hybrid powertrain and a carbon-fibre passenger cell.",
    img: wiki("2016_BMW_i8.jpg")
  },
  {
    year: "2022",
    title: "XM Label",
    desc: "The first standalone M model since the M1 in 1978 — a plug-in hybrid SUV with 735 horsepower.",
    img: wiki("2023_BMW_XM_front_view.jpg")
  },
  {
    year: "2024",
    title: "G80 M3 / Today",
    desc: "Six generations later, the M3 still runs the formula the E30 started: light, quick, rear-driven, honest.",
    img: wiki("BMW_G80_M3_Competition_Alpine_White_(7).jpg")
  }
];

// ==============================
// RENDER: MODEL CARD (reused in Home + Models)
// ==============================
function carCard(car) {
  return `
    <article class="card">
      <div class="card__imgwrap">
        <img src="${car.img}" alt="${car.name}, BMW ${car.badge.toLowerCase()}" loading="lazy">
        <span class="card__tag">${car.tag}</span>
      </div>
      <div class="card__body">
        <span class="card__series">SERIES ${car.series}</span>
        <h3 class="card__name">${car.name}</h3>
        <p class="card__desc">${car.desc}</p>
        <div class="card__specs">
          <div class="card__spec"><b>${car.power}</b><span>Power</span></div>
          <div class="card__spec"><b>${car.zero}</b><span>0–100</span></div>
          <div class="card__spec"><b>${car.top}</b><span>Top Speed</span></div>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedStrip() {
  const el = document.getElementById("featuredStrip");
  if (!el) return;
  const featured = cars.slice(0, 5);
  el.innerHTML = featured.map(car => `
    <a href="#models" data-tab="models" class="feat">
      <img src="${car.img}" alt="${car.name}" loading="lazy">
      <div class="feat__label">
        <span>${car.name}</span>
        <span class="feat__tag">${car.tag}</span>
      </div>
    </a>
  `).join("");
}

function renderLineup(filter) {
  const grid = document.getElementById("lineupGrid");
  if (!grid) return;
  const list = filter && filter !== "all" ? cars.filter(c => c.series === filter) : cars;
  grid.innerHTML = list.length
    ? list.map(carCard).join("")
    : `<p class="empty">No models in this series right now — try another filter.</p>`;
}

function renderFilterBar() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;
  const seriesList = ["all", "X", "8", "7", "5", "4", "3", "2", "Z"];
  bar.innerHTML = seriesList.map((s, i) => `
    <button class="filter-chip ${i === 0 ? "active" : ""}" data-series="${s}">${s === "all" ? "All" : s}</button>
  `).join("");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    bar.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderLineup(btn.dataset.series);
  });
}

// ==============================
// RENDER: MAGAZINE
// ==============================
function renderArticles() {
  const grid = document.getElementById("articlesGrid");
  if (!grid) return;
  grid.innerHTML = articles.map(a => `
    <article class="article-card">
      <div class="article-card__imgwrap">
        <img src="${a.img}" alt="${a.title}" loading="lazy">
      </div>
      <span class="article-card__topic">${a.topic}</span>
      <h3>${a.title}</h3>
      <p>${a.excerpt}</p>
    </article>
  `).join("");
}

// ==============================
// RENDER: HERITAGE TIMELINE
// ==============================
function renderTimeline() {
  const el = document.getElementById("timeline");
  if (!el) return;
  el.innerHTML = timeline.map(t => `
    <div class="tl-item ${t.img ? "" : "tl-item--noimg"}">
      <div class="tl-item__year">${t.year}</div>
      <div class="tl-item__line" aria-hidden="true"></div>
      <div class="tl-item__body">
        ${t.img ? `<div class="tl-item__imgwrap"><img src="${t.img}" alt="${t.title}" loading="lazy"></div>` : ""}
        <div class="tl-item__text">
          <h3>${t.title}</h3>
          <p>${t.desc}</p>
        </div>
      </div>
    </div>
  `).join("");
}

// ==============================
// RENDER: INQUIRE FORM MODEL LIST
// ==============================
function renderModelSelect() {
  const select = document.getElementById("model");
  if (!select) return;
  select.innerHTML = cars.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
}

// ==============================
// TAB ROUTING
// Clicking any [data-tab] link/button switches the visible
// <section class="tab-panel" data-tab="..."> and updates the
// active state in the nav. Home is the default tab on load.
// ==============================
function showTab(tabName) {
  const panels = document.querySelectorAll(".tab-panel");
  panels.forEach(p => {
    p.hidden = p.dataset.tab !== tabName;
  });

  document.querySelectorAll(".nav__links a").forEach(a => {
    a.classList.toggle("active", a.dataset.tab === tabName);
  });

  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  // close mobile menu after navigating
  const navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.classList.remove("open");
}

function initTabRouting() {
  document.body.addEventListener("click", (e) => {
    const link = e.target.closest("[data-tab]");
    if (!link) return;
    e.preventDefault();
    const tab = link.dataset.tab;
    history.pushState(null, "", `#${tab}`);
    showTab(tab);
  });

  window.addEventListener("popstate", () => {
    const tab = (location.hash || "#home").replace("#", "");
    showTab(tab);
  });

  // initial tab from URL hash, defaulting to Home
  const initial = (location.hash || "#home").replace("#", "");
  const validTabs = ["home", "models", "magazine", "motorsport", "heritage", "inquire"];
  showTab(validTabs.includes(initial) ? initial : "home");
}

// ==============================
// MOBILE NAV TOGGLE
// ==============================
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
}

// ==============================
// DEMO FORM SUBMIT
// ==============================
function initForm() {
  const form = document.getElementById("inquireForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const modelId = document.getElementById("model").value;
    const model = cars.find(c => c.id === modelId);

    status.textContent = `Thanks, ${name}. We'll reach out about the ${model ? model.name : "car"} shortly. (Demo only — no data was sent.)`;
    form.reset();
  });
}

// ==============================
// FOOTER YEAR
// ==============================
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

// ==============================
// INIT
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedStrip();
  renderFilterBar();
  renderLineup("all");
  renderArticles();
  renderTimeline();
  renderModelSelect();
  initNavToggle();
  initForm();
  setYear();
  initTabRouting();
});
