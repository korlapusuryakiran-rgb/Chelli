// =========================
// NAVIGATION SCROLL
// =========================
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".nav-btn");
  if (!btn) return;
  const targetId = btn.dataset.target;
  if (!targetId) return;
  const el = document.getElementById(targetId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
});

// =========================
// REVEAL ON SCROLL
// =========================
const reveals = document.querySelectorAll(".reveal");
const ro = new IntersectionObserver(
  (entries) => {
    entries.forEach((ent) => {
      if (ent.isIntersecting) ent.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((r) => ro.observe(r));

// =========================
// LIGHTBOX
// =========================
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector("img");
const lbClose = lightbox.querySelector(".lb-close");

document.querySelectorAll(".gallery-grid img").forEach((img) => {
  img.addEventListener("click", () => {
    const src = img.dataset.full || img.src;
    lbImg.src = src;
    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
lbClose.addEventListener("click", () => closeLightbox());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  lbImg.src = "";
}

// =========================
// FLIP CARDS
// =========================
document.querySelectorAll(".card.flip").forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    card.classList.toggle("flipped");
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("flipped");
    }
  });
});

// =========================
// HERO PARALLAX
// =========================
const heroBg = document.querySelector(".hero__bg");
window.addEventListener("mousemove", (ev) => {
  if (!heroBg) return;
  const x = (ev.clientX - window.innerWidth / 2) / 80;
  const y = (ev.clientY - window.innerHeight / 2) / 120;
  heroBg.style.transform = `translate(${x}px, ${y}px) scale(1.06)`;
});

// =========================
// LAW DATA
// =========================
const lawsList = [
  {
    section: "IPC Section 302 – Murder",
    keywords: ["murder", "kill", "homicide"],
    punishment: "Punishable with death or life imprisonment.",
  },
  {
    section: "IPC Section 378 – Theft",
    keywords: ["theft", "steal", "rob"],
    punishment: "Imprisonment up to 3 years, or fine, or both.",
  },
  {
    section: "IPC Section 420 – Cheating and Dishonesty",
    keywords: ["fraud", "cheat", "scam"],
    punishment: "Imprisonment up to 7 years and fine.",
  },
  {
    section: "IPC Section 354A – Sexual Harassment",
    keywords: ["harassment", "abuse", "bully", "raped"],
    punishment: "Imprisonment up to 3 years or fine or both.",
  },
  {
    section: "IT Act Section 66 – Cybercrime / Hacking",
    keywords: ["cyber", "hack", "online fraud"],
    punishment: "Imprisonment up to 3 years or fine up to ₹5 lakh, or both.",
  },
];

// =========================
// RAISE COMPLAINT FORM — MATCHED LAW
// =========================
document.getElementById("lawForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("lawName").value.trim();
  const message = document.getElementById("lawMessage").value.toLowerCase();

  // Find matching laws
  const matchedLaws = lawsList.filter((law) =>
    law.keywords.some((keyword) => message.includes(keyword))
  );

  // Open result in new tab
  const newTab = window.open("", "_blank");
  newTab.document.write(`
    <html>
      <head>
        <title>Garuda Puram Judgment</title>
        <style>
          body { background:#111; color:#fff; font-family:'Rajdhani', sans-serif; padding:50px; text-align:center; }
          h1 { color:#ff0000; font-size:2.5em; margin-bottom:30px; }
          .law-box { border:2px solid #ff0000; border-radius:12px; background: rgba(255,0,0,0.1); padding:20px; margin:20px auto; max-width:600px; }
          h2 { color:#ff8080; }
          p { font-size:1.1em; line-height:1.5em; }
        </style>
      </head>
      <body>
        <h1>⚖️ Garuda Puram Judgment ⚖️</h1>
        ${
          matchedLaws.length
            ? matchedLaws
                .map(
                  (law) => `
          <div class="law-box">
            <h2>${law.section}</h2>
            <p><strong>Punishment:</strong> ${law.punishment}</p>
          </div>
        `
                )
                .join("")
            : `
          <div class="law-box">
            <h2>No Match Found</h2>
            <p>Your complaint doesn't match our law database. Please consult a legal expert.</p>
          </div>
        `
        }
        <p>Justice delivered by <strong>${name || "Aparichithudu"}</strong></p>
      </body>
    </html>
  `);
  newTab.document.close();
});

// =========================
// CHECK LAW & PUNISHMENT — SHOW ALL
// =========================
document
  .getElementById("showAllLawsBtn")
  .addEventListener("click", function () {
    const newTab = window.open("", "_blank");
    newTab.document.write(`
    <html>
      <head>
        <title>All Laws & Punishments</title>
        <style>
          body { background:#0b0b0b; color:#fff; font-family:'Rajdhani', sans-serif; padding:40px; text-align:center; }
          h1 { color:#ff0000; margin-bottom:30px; }
          .law-box { border:2px solid #ff0000; border-radius:12px; padding:20px; margin:20px auto; background: rgba(255,0,0,0.1); width:80%; max-width:700px; }
          h2 { color:#ff8080; }
          p { font-size:1.1em; line-height:1.4em; }
        </style>
      </head>
      <body>
        <h1>⚖️ Garuda Puram — Complete Law Book ⚖️</h1>
        ${lawsList
          .map(
            (law) => `
          <div class="law-box">
            <h2>${law.section}</h2>
            <p><strong>Punishment:</strong> ${law.punishment}</p>
          </div>
        `
          )
          .join("")}
        <p>Justice enforced by <strong>Aparichithudu</strong></p>
      </body>
    </html>
  `);
    newTab.document.close();
  });
