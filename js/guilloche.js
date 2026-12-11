// Motifs gravés (guilloches), tracés par calcul comme sur les anciens titres de bourse.
const SVG = "http://www.w3.org/2000/svg";
const TOUR = Math.PI * 2;

// Courbes entrelacées autour d'un cercle
function anneau({ rayon, ampleur, lobes, courbes }) {
  let d = "";
  for (let c = 0; c < courbes; c++) {
    const phase = (c / courbes) * TOUR;
    for (let i = 0; i <= 360; i++) {
      const a = (i / 360) * TOUR;
      const r = rayon + ampleur * Math.sin(lobes * a + phase);
      d += (i ? "L" : "M") + (r * Math.cos(a)).toFixed(1) + " " + (r * Math.sin(a)).toFixed(1);
    }
    d += "Z";
  }
  return d;
}

// Courbes entrelacées le long d'une ligne
function tresse({ debut, fin, axe, ampleur, periode, courbes }) {
  let d = "";
  for (let c = 0; c < courbes; c++) {
    for (let x = debut; x <= fin; x += 2) {
      const y = axe + ampleur * Math.sin((x / periode + c / courbes) * TOUR);
      d += (x > debut ? "L" : "M") + x + " " + y.toFixed(1);
    }
  }
  return d;
}

const image = (contenu, l, h) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="${SVG}" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}">${contenu}</svg>`
  )}")`;

function cadre(couleur) {
  const cote = tresse({ debut: 60, fin: 240, axe: 30, ampleur: 17, periode: 60, courbes: 6 });
  const coin = anneau({ rayon: 14, ampleur: 9, lobes: 8, courbes: 3 });
  let dessin = "";
  for (let i = 0; i < 4; i++) {
    dessin += `<g transform="rotate(${i * 90} 150 150)"><path d="${cote}"/><path transform="translate(30 30)" d="${coin}"/></g>`;
  }
  return image(`<g fill="none" stroke="${couleur}" stroke-width="1.3">${dessin}</g>`, 300, 300);
}

function vagues(couleur) {
  let d = "";
  for (const axe of [-30, 10, 50, 90]) {
    d += tresse({ debut: 0, fin: 240, axe, ampleur: 26, periode: 240, courbes: 6 });
  }
  return image(`<path fill="none" stroke="${couleur}" stroke-width=".7" d="${d}"/>`, 240, 80);
}

const racine = document.documentElement;
racine.style.setProperty("--cadre", cadre("#0b4a3a"));
racine.style.setProperty("--cadre-clair", cadre("#bfe3cf"));
racine.style.setProperty("--vagues", vagues("#1c6a55"));

const anneaux = [
  { rayon: 400, ampleur: 85, lobes: 24, courbes: 10 },
  { rayon: 250, ampleur: 95, lobes: 14, courbes: 10 },
  { rayon: 105, ampleur: 60, lobes: 9, courbes: 10 },
];
document.querySelectorAll(".rosace").forEach((svg) =>
  anneaux.forEach((a) => {
    const trait = document.createElementNS(SVG, "path");
    trait.setAttribute("d", anneau(a));
    svg.append(trait);
  })
);
