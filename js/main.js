// =========================================================
// Portfolio BUT GEA — interactions
// =========================================================

// ---------- Menu mobile ----------
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});

links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ---------- Filtre des compétences ----------
const tabs = document.querySelectorAll(".tab");
const skills = document.querySelectorAll(".skill");

tabs.forEach((tab) =>
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    const filter = tab.dataset.filter;
    skills.forEach((s) => {
      s.classList.toggle("is-hidden", filter !== "all" && s.dataset.type !== filter);
    });
  })
);

// ---------- Apparition au scroll ----------
const revealTargets = document.querySelectorAll(
  ".section__title, .section__intro, .skill, .project, .timeline li, .about__text, .calc__form, .tools"
);
revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

// ---------- Calculateur d'équilibre financier ----------
const fmt = (n) =>
  (n > 0 ? "+ " : n < 0 ? "− " : "") +
  Math.abs(n).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) +
  " k€";

const val = (id) => parseFloat(document.getElementById(id).value) || 0;

function setOut(id, n) {
  const el = document.getElementById(id);
  el.textContent = fmt(n);
  el.classList.toggle("pos", n > 0);
  el.classList.toggle("neg", n < 0);
}

function computeBalance() {
  const fr = val("rs") - val("es");
  const bfr = val("ac") - val("dc");
  const tn = fr - bfr;

  setOut("outFr", fr);
  setOut("outBfr", bfr);
  setOut("outTn", tn);

  let msg;
  if (fr >= 0 && tn >= 0 && bfr > 0) {
    msg = "✅ Équilibre financier respecté : le FRNG finance entièrement le BFR, la trésorerie est positive.";
  } else if (fr >= 0 && tn >= 0) {
    msg = "✅ Situation saine : FRNG positif et trésorerie positive.";
  } else if (fr >= 0 && tn < 0) {
    msg = "⚠️ Le FRNG est positif mais insuffisant pour couvrir le BFR : l'entreprise dépend de concours bancaires courants.";
  } else {
    msg = "❌ FRNG négatif : des emplois stables sont financés par des ressources à court terme. Situation risquée.";
  }
  if (bfr < 0) msg += " Le BFR est négatif : le cycle d'exploitation dégage des ressources.";
  document.getElementById("verdict").textContent = msg;
}

document.querySelectorAll("#calcForm input").forEach((i) => i.addEventListener("input", computeBalance));
computeBalance();

// ---------- Année du footer ----------
document.getElementById("year").textContent = new Date().getFullYear();
