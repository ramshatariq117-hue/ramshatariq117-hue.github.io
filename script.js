/*
RAMSHA ART STUDIO — SINGLE-PAGE GITHUB VERSION
IMPORTANT:
1. Put painting photos inside the images folder.
2. Change only the paintings list below when you want to add/edit paintings.
3. Navigation is intentionally handled inside ONE index.html so About and Contact
   can never be accidentally swapped with Home on GitHub.
*/
const paintings = [
   {
    image: "somethings-not-right.jpg",
    title: "Something's Not Right",
    status: "Available",
    price: "330 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the-amber-hour.jpg",
    title: "The Amber Hour",
    status: "Available",
    price: "130 USD (Shipping included)",
    size: "7.5 × 7.5 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "blue-haze.jpg",
    title: "Blue Haze",
    status: "Available",
    price: "130 USD (Shipping included)",
    size: "8 × 8 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "a-little-beyond.jpg",
    title: "A Little Beyond",
    status: "Available",
    price: "130 USD (Shipping included)",
    size: "8 × 8 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
  {
    image: "Christmas-again.JPG",
    title: "Christmas Again",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Mixed media on canvas",
    description: ""
  },
   {
    image: "a-quiet-december.jpg",
    title: "A Quiet December",
    status: "Sold",
    price: "270 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "a-distant-memory.jpeg",
    title: "A Distant Memory",
    status: "Sold",
    price: "130 USD (Shipping included)",
    size: "8 × 8 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "at-home.jpg",
    title: "At Home",
    status: "Available",
    price: "450 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the-orange-hour.jpg",
    title: "The Orange Hour",
    status: "Sold",
    price: "200 USD (Shipping included)",
    size: "10 × 10 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "someone-is-watching.jpg",
    title: "Someone is Watching",
    status: "Sold",
    price: "470 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "Anemoia.jpg",
    title: "Anemoia",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "through-the-silence.jpg",
    title: "Through the Silence",
    status: "Sold",
    price: "450 USD (Shipping included)",
    size: "16 × 16 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the-last-house-standing.jpg",
    title: "The Last House Standing",
    status: "Sold",
    price: "550 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "do-not-knock.jpg",
    title: "Do Not Knock",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "night-watcher.jpg",
    title: "Night Watcher",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "shelter-in-the-mist.jpg",
    title: "Shelter in the Mist",
    status: "Sold",
    price: "400 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the-staying.jpg",
    title: "The Staying",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "warm-night.jpg",
    title: "Warm Night",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "fading rose.jpg",
    title: "Fading Rose",
    status: "Sold",
    price: "150 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "silent street.jpg",
    title: "Silent Street",
    status: "Sold",
    price: "230 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the quiet hour.jpg",
    title: "The Quiet Hour",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "quiet-arrival.jpg",
    title: "Quiet Arrival",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "late-summer-hours.jpg",
    title: "Late Summer Hours",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "quiet-haven.jpg",
    title: "Quiet Haven",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the-quiet-house.jpg",
    title: "The Quiet House",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "a-warm-winter-night.jpg",
    title: "A Warm Winter Night",
    status: "Sold",
    price: "230 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "when-the-world-sleeps.jpg",
    title: "When The World Sleeps",
    status: "Sold",
    price: "500 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "quiet passage.jpg",
    title: "Quiet Passage",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "you-were-expected.jpg",
    title: "You Were Expected",
    status: "Sold",
    price: "500 USD (Shipping included)",
    size: "16 × 16 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "silent-frost.jpg",
    title: "Silent Frost",
    status: "Sold",
    price: "250 USD (Shipping included)",
    size: "10 × 10 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "soft-glolw.jpg",
    title: "Soft Glow",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "sweet-melancholy.jpg",
    title: "Sweet Melancholy",
    status: "Sold",
    price: "400 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "winter-blues.jpg",
    title: "Winter Blues",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "the-pink-hour.jpg",
    title: "The Pink Hour",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "crimson-road.jpg",
    title: "Crimson Road",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "a-familiar-night.jpg",
    title: "A Familiar Night",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Acrylic on canvas",
    description: ""
  },
   {
    image: "no-one-passing.jpg",
    title: "No One Passing",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "above-the-quiet.jpg",
    title: "Above the Quiet",
    status: "Sold",
    price: "230 USD (Shipping included)",
    size: "10 × 10 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "hushed-in-green.jpg",
    title: "Hushed In Green",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "14 × 14 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "the-familiar-warmth.jpg",
    title: "The Familiar Warmth",
    status: "Sold",
    price: "550 USD (Shipping included)",
    size: "18 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "into-the-stillness.jpg",
    title: "Into The Stillness",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "red-echo.jpg",
    title: "Red Echo",
    status: "Sold",
    price: "320 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "sweet-remembrance.jpg",
    title: "Sweet Remembrance",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
    {
    image: "what-stayed-behind.jpg",
    title: "What Stayed Behind",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
    {
    image: "be-back-soon.jpg",
    title: "Be Back Soon",
    status: "Sold",
    price: "650 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "velvet-night.jpg",
    title: "Velvet Night",
    status: "Sold",
    price: "320 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "the-slumbering-blue.jpg",
    title: "The Slumbering Blue",
    status: "Sold",
    price: "320 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "that-one-day.jpg",
    title: "That One Day",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "the-inevitable.jpg",
    title: "The Inevitable",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "the-warmth-in-the-cold.jpg",
    title: "The Warmth in the Cold",
    status: "Sold",
    price: "350 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "a-passing-memory.jpg",
    title: "A Passing Memory",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "solace-in-the-storm.jpg",
    title: "Solace in the Storm",
    status: "Sold",
    price: "320 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "ill-leave-the-lights-on.jpg",
    title: "I'll Leave The Lights On",
    status: "Sold",
    price: "600 USD (Shipping included)",
    size: "18 × 24 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "crimson-haze.jpg",
    title: "Crimson Haze",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "the-last-train.jpg",
    title: "The Last Train",
    status: "Sold",
    price: "270 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "blue-silence.jpg",
    title: "Blue Silence",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "soft-radiance.jpg",
    title: "Soft Radiance",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "arrive.jpg",
    title: "Arrive",
    status: "Sold",
    price: "270 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Oil on canvas",
    description: ""
  },
    {
    image: "twilight-ride.jpg",
    title: "Twilight Ride",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  },
  {
    image: "forgotten-echoes.jpg",
    title: "Forgotten Echoes",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "luminous-pause.jpg",
    title: "Luminous Pause",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 12 inches",
    medium: "Oil on canvas",
    description: ""
  },
   {
    image: "ethereal-dawn.jpg",
    title: "Ethereal Dawn",
    status: "Sold",
    price: "300 USD (Shipping included)",
    size: "12 × 18 inches",
    medium: "Oil on canvas",
    description: ""
  }
];
const qs = (s) => document.querySelector(s);
function trackClick(name) {
  if (typeof gtag === "function") {
    gtag("event", "site_click", {
      click_name: name
    });
  }
}
/* =========================
   VISITOR JOURNEY TRACKING
   ========================= */
function sendPushbird(title, message) {
  const webhook =
    "https://pushbird.app/pb_gb2c5kf8cx1p4nibzb2ufddo";
  const url =
    webhook +
    "?title=" + encodeURIComponent(title) +
    "&message=" + encodeURIComponent(message);
  console.log("PUSHBIRD:", url);
  const img = document.createElement("img");
  img.src = url;
  img.style.display = "none";
  document.body.appendChild(img);
}
function trackJourney(action) {
  let journey = sessionStorage.getItem("visitorJourney") || "Gallery";
  // Don't add the exact same action twice in a row
  if (!journey.endsWith(` → ${action}`)) {
    journey += ` → ${action}`;
  }
  // Keep the journey to a reasonable length
  const parts = journey.split(" → ");
  if (parts.length > 20) {
    parts.splice(1, parts.length - 20);
  }
  journey = parts.join(" → ");
  sessionStorage.setItem("visitorJourney", journey);
  console.log("VISITOR JOURNEY:", journey);
}
function sendJourneyUpdate() {
  const journey = sessionStorage.getItem("visitorJourney");
  const visitorId = localStorage.getItem("visitorId");
  const visitCount = localStorage.getItem("visitorVisitCount");
  if (!journey || !visitorId) return;
  // Don't send the exact same journey twice
  if (sessionStorage.getItem("visitorJourneySent") === journey) {
    return;
  }
  const message =
    `${visitorId} - Visit #${visitCount} - ${journey}`;
  sendPushbird("Visitor activity", message);
  sessionStorage.setItem("visitorJourneySent", journey);
}
function sendVisitorLeft() {
  if (sessionStorage.getItem("visitorLeftNotificationSent")) return;
  const journey = sessionStorage.getItem("visitorJourney");
  const visitorId = localStorage.getItem("visitorId");
  const visitCount = localStorage.getItem("visitorVisitCount");
  if (!journey || !visitorId) return;
  const message =
    `${visitorId} - Visit #${visitCount} - ${journey} - Left`;
  sendPushbird("Visitor left", message);
  sessionStorage.setItem("visitorLeftNotificationSent", "1");
}
function notifyVisitor() {
  if (sessionStorage.getItem("visitorNotificationSent")) return;
  // Anonymous visitor ID
  let visitorId = localStorage.getItem("visitorId");
  if (!visitorId) {
    visitorId = Math.random().toString(36).substring(2, 7).toUpperCase();
    localStorage.setItem("visitorId", visitorId);
  }
  // Visit count
  let visitCount = parseInt(localStorage.getItem("visitorVisitCount") || "0", 10);
  visitCount++;
  localStorage.setItem("visitorVisitCount", visitCount);
  const isReturning = visitCount > 1;
  const referrer = document.referrer;
  let source = "Direct";
  if (referrer) {
    try {
      const host = new URL(referrer).hostname.toLowerCase();
      if (host.includes("reddit")) source = "Reddit";
      else if (host.includes("google")) source = "Google";
      else if (host.includes("instagram")) source = "Instagram";
      else if (host.includes("facebook")) source = "Facebook";
      else if (host.includes("pinterest")) source = "Pinterest";
      else if (host.includes("bing")) source = "Bing";
      else source = host.replace("www.", "");
    } catch {}
  }
  const ua = navigator.userAgent.toLowerCase();
  let device = "Desktop";
  if (ua.includes("iphone")) device = "iPhone";
  else if (ua.includes("ipad")) device = "iPad";
  else if (ua.includes("android")) device = "Android";
  else if (ua.includes("mac")) device = "Mac";
  else if (ua.includes("windows")) device = "Windows";
  let page = "Gallery";
  if (window.location.hash === "#about") page = "About";
  else if (window.location.hash === "#contact") page = "Contact";
  // Start a fresh journey for this visit
  sessionStorage.setItem("visitorJourney", page);
  sessionStorage.removeItem("visitorJourneySent");
  sessionStorage.removeItem("visitorLeftNotificationSent");
  const title = isReturning ? "Returning visitor" : "New visitor";
  const message =
    `${isReturning ? "Returning" : "New"} visitor - ` +
    `${visitorId} - Visit #${visitCount} - ` +
    `${source} - ${device} - ${page}`;
  sendPushbird(title, message);
  sessionStorage.setItem("visitorNotificationSent", "1");
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[c]));
}
function renderGallery() {
  const gallery = qs("#gallery");
  if (!gallery) return;
  gallery.innerHTML = paintings.map((p, i) => `
    <article class="art-card">
      <button class="art-image-button" type="button" data-painting="${i}" aria-label="View ${escapeHTML(p.title)}">
       <div class="art-image-wrap">
          <img
  src="${p.image}"
  alt="${escapeHTML(p.title)}"
  width="${p.size.split('×')[0].trim() * 100}"
height="${p.size.split('×')[1].replace(' inches','').trim() * 100}"
  loading="${i === 0 ? 'eager' : 'lazy'}"
  fetchpriority="${i === 0 ? 'high' : 'auto'}"
>
          <span class="view-art">View artwork</span>
        </div>
      </button>
      <div class="art-caption">
        <h2>${escapeHTML(p.title)}</h2>
        <p>${escapeHTML(p.size)} · ${escapeHTML(p.price.split(" USD")[0])} USD</p>
        <p class="art-status ${p.status.toLowerCase() === "available" ? "status-available" : "status-sold"}">${escapeHTML(p.status)}</p>
      </div>
    </article>
  `).join("");
  gallery.querySelectorAll(".art-image-button").forEach(button => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.painting);
    trackClick(`Painting: ${paintings[index].title}`);
    openPainting(index);
  });
});
}
function openPainting(index) {
  const p = paintings[index];
  const modal = qs("#painting-modal");
  if (!p || !modal) return;
  // Record that the visitor opened/viewed this painting
  trackJourney(`Viewed: ${p.title}`);
  qs("#modal-image").src = p.image;
  qs("#modal-image").alt = p.title;
  qs("#modal-title").textContent = p.title;
  qs("#modal-status").textContent =
  p.status.toLowerCase() === "sold"
    ? "Sold · Open for commission"
    : p.status;
  qs("#modal-price").textContent = p.price;
  qs("#modal-size").textContent = p.size;
  qs("#modal-medium").textContent = p.medium;
  qs("#modal-description").textContent = p.description || "";
  // Create a clean price for the personalized messages
  const cleanPrice = p.price
    .replace(/\s*\(Shipping included\)/i, "")
    .replace(/\s*USD/i, "")
    .trim();
  const displayPrice = `$${cleanPrice}`;
  // Personalized WhatsApp message
  const whatsappMessage =
    `Hi! I’m interested in purchasing “${p.title}” (${p.size}), listed at ${displayPrice} on your website. How do I move forward with the purchase?`;
  qs("#modal-whatsapp").href =
    `https://wa.me/923200961510?text=${encodeURIComponent(whatsappMessage)}`;
  // Personalized email
  const emailSubject = `Inquiry about “${p.title}”`;
  const emailBody =
    `Hi Ramsha,\n\n` +
    `I’m interested in purchasing “${p.title}” (${p.size}), listed at ${displayPrice} on your website. How do I move forward with the purchase?\n\n` +
    `Thank you!`;
  qs("#modal-email").href =
    `mailto:ramshatariq117@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  // Change wording depending on availability
  const contactHeading = qs("#modal-contact-heading");
  if (p.status.toLowerCase() === "available") {
    contactHeading.textContent = "Interested in purchasing this artwork? Purchase below.";
  } else {
    contactHeading.textContent = "Interested in a recreation? Contact below.";
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}
function closePainting() {
  const modal = qs("#painting-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}
function setupModal() {
  const modal = qs("#painting-modal");
  if (!modal) return;
  qs("#modal-close").addEventListener("click", closePainting);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closePainting();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePainting();
  });
  qs("#modal-whatsapp").addEventListener("click", () => {
    const title = qs("#modal-title").textContent;
    trackClick(`Painting inquiry: WhatsApp — ${title}`);
    trackJourney(`WhatsApp: ${title}`);
  });
  qs("#modal-email").addEventListener("click", () => {
    const title = qs("#modal-title").textContent;
    trackClick(`Painting inquiry: Email — ${title}`);
    trackJourney(`Email: ${title}`);
  });
  qs("#modal-instagram").addEventListener("click", () => {
    const title = qs("#modal-title").textContent;
    trackClick(`Painting inquiry: Instagram — ${title}`);
    trackJourney(`Instagram: ${title}`);
  });
}
function showPage(page) {
  const valid = ["home", "about", "contact"];
  if (!valid.includes(page)) page = "home";
  document.querySelectorAll(".site-page").forEach(section => {
    section.hidden = section.id !== `page-${page}`;
  });
  document.querySelectorAll("[data-page]").forEach(link => {
    link.setAttribute("aria-current", link.dataset.page === page ? "page" : "false");
  });
  // Track page changes in the visitor journey
  if (page === "about") {
    trackJourney("About");
  }
  if (page === "contact") {
    trackJourney("Contact");
  }
  document.title = page === "home"
    ? "Ramsha Art Studio — Original Paintings"
    : `${page.charAt(0).toUpperCase() + page.slice(1)} — Ramsha Art Studio`;
  window.scrollTo({ top: 0, behavior: "auto" });
  closeMobileMenu();
}
function routeFromHash() {
  const page = (window.location.hash || "#home").slice(1).toLowerCase();
  showPage(page);
}
function closeMobileMenu() {
  const button = qs(".menu-button");
  const menu = qs(".mobile-menu");
  if (!button || !menu) return;
  menu.classList.remove("open");
  button.setAttribute("aria-expanded", "false");
}
function setupNavigation() {
  window.addEventListener("hashchange", routeFromHash);
  document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", () => {
      trackClick(`Navigation: ${link.dataset.page}`);
      closePainting();
    });
  });
  document.querySelectorAll(".contact-card").forEach(link => {
    const label = link.querySelector("span:last-child")?.textContent.trim();
    if (label) {
      link.addEventListener("click", () => {
        trackClick(`Contact: ${label}`);
        trackJourney(`Contact: ${label}`);
      });
    }
  });
  document.querySelectorAll(".bottom-bar a").forEach(link => {
    const label = link.textContent.trim();
    link.addEventListener("click", () => {
      trackClick(`Bottom bar: ${label}`);
      trackJourney(`Bottom bar: ${label}`);
    });
  });
  document.querySelectorAll('a[href="https://ramsha-art-studio.beehiiv.com/"]').forEach(link => {
    link.addEventListener("click", () => {
      trackClick("Mailing list");
      trackJourney("Mailing list");
    });
  });
  const button = qs(".menu-button");
  const menu = qs(".mobile-menu");
  if (button && menu) {
    button.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
  }
}
renderGallery();
setupModal();
setupNavigation();
routeFromHash();
notifyVisitor();
/* =========================
   PERIODIC JOURNEY UPDATES
   ========================= */
// Every 30 seconds, send an update only if the journey has changed.
setInterval(() => {
  sendJourneyUpdate();
}, 30000);
/* =========================
   FINAL VISITOR EXIT
   ========================= */
// Try to send the final journey when the page actually unloads.
// We intentionally do NOT use visibilitychange for "Left",
// because switching to another browser tab should not count as leaving.
window.addEventListener("pagehide", () => {
  sendVisitorLeft();
});
