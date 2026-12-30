// Text size (A- / A+), remembered between pages
let size = 100;
try { size = Number(localStorage.getItem("esrSize")) || 100; } catch (e) {}
function setSize(n) {
  size = Math.min(130, Math.max(85, n));
  document.documentElement.style.fontSize = size + "%";
  try { localStorage.setItem("esrSize", size); } catch (e) {}
}
setSize(size);
document.getElementById("smaller").onclick = () => setSize(size - 10);
document.getElementById("bigger").onclick = () => setSize(size + 10);

// Date and time
function tick() {
  document.getElementById("clock").textContent = new Date().toLocaleString("en-MY", { dateStyle: "medium", timeStyle: "short" });
}
tick(); setInterval(tick, 1000);

// Fade in and pop up when a block scrolls into view
if ("IntersectionObserver" in window) {
  const watch = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); watch.unobserve(e.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll("main h1, main section, main article, main form, .tile").forEach(el => {
    el.classList.add("reveal"); watch.observe(el);
  });
}

// Motor parts search: highlight table rows that match ?q=
const q = (new URLSearchParams(location.search).get("q") || "").trim().toLowerCase();
const result = document.getElementById("result");
if (q && result) {
  const found = [...document.querySelectorAll(".note-card")].filter(r => r.textContent.toLowerCase().includes(q));
  found.forEach(r => r.classList.add("found"));
  result.textContent = found.length + " result(s) for: " + q;
  if (found.length) found[0].scrollIntoView({ block: "center" });
}

// Mind map: draw a line from each numbered dot to its note
function drawLines() {
  document.querySelectorAll(".mind").forEach(map => {
    let svg = map.querySelector(":scope > svg");
    if (!svg) { svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); map.prepend(svg); }
    const photo = map.querySelector(".photo");
    svg.innerHTML = [...map.querySelectorAll(".note-card")].map(card => {
      const dot = photo.querySelector(`[href="#${card.id}"]`), box = card.parentElement;
      const left = box.classList.contains("left");
      const x = box.offsetLeft + card.offsetLeft - (card.offsetParent === map ? box.offsetLeft : 0) + (left ? card.offsetWidth : 0);
      const y = (card.offsetParent === map ? 0 : box.offsetTop) + card.offsetTop + card.offsetHeight / 2;
      return `<line x1="${x}" y1="${y}" x2="${photo.offsetLeft + dot.offsetLeft}" y2="${photo.offsetTop + dot.offsetTop}"/>`;
    }).join("");
  });
}
addEventListener("load", drawLines);
addEventListener("resize", drawLines);

// Welcome notification after login
if (new URLSearchParams(location.search).get("welcome") === "1") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = "Congratulations! You're one of us!";
  document.body.append(toast);
  setTimeout(() => toast.remove(), 6000);
  history.replaceState(null, "", location.pathname);
}
