// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  toggle.classList.toggle("open");
  links.classList.toggle("open");
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    toggle.classList.remove("open");
    links.classList.remove("open");
  })
);

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Floating embers in hero
const embers = document.querySelector(".embers");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function spawnSpark() {
  const s = document.createElement("span");
  s.className = "spark";
  s.style.left = `${45 + Math.random() * 55}%`;
  s.style.setProperty("--drift", `${(Math.random() - 0.5) * 200}px`);
  const size = 1.5 + Math.random() * 3;
  s.style.width = s.style.height = `${size}px`;
  s.style.animationDuration = `${5 + Math.random() * 6}s`;
  embers.appendChild(s);
  s.addEventListener("animationend", () => s.remove());
}
if (!reduced) setInterval(spawnSpark, 280);

// Menu tabs
document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".menu-list").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`[data-panel="${tab.dataset.tab}"]`).classList.add("active");
  })
);

// Reservation form (front-end demo only)
const form = document.getElementById("reserve");
const msg = document.getElementById("formMsg");
const dateInput = form.querySelector('[name="date"]');
dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach((f) => {
    const valid = f.value.trim() !== "" && f.checkValidity();
    f.classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    msg.className = "form-msg err";
    msg.textContent = "Please complete the highlighted fields.";
    return;
  }
  const data = new FormData(form);
  const date = new Date(data.get("date")).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
  msg.className = "form-msg ok";
  msg.textContent = `Thank you, ${data.get("name").split(" ")[0]}. We've received your request for ${data.get("guests")} on ${date} at ${data.get("time")} and will confirm by email.`;
  form.reset();
  form.querySelector("#t3").checked = true;
});

document.getElementById("year").textContent = new Date().getFullYear();
