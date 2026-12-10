/* =========================================================
   REFERENCES — people who can recommend you.
   Shown on the Contact page (cards) and at the end of the 3-page and full CVs.
   To add or change someone: edit one { ... } block.

   name:     full name (with title if you want, e.g. "Dr. Yves Ferro")
   photo:    file in assets/img/references/ (e.g. "yves-ferro.jpg"), or "" for initials
   position: { en, fr } — their job title
   org:      { en, fr } — institution / laboratory
   relation: { en, fr } — how they know you (shown as a gold badge)
   email:    professional email, or "" to hide the button
   url:      a profile page (lab page, ORCID, Google Scholar…): clicking the card opens it; "" = not clickable

   ⚠ Ask each person before publishing their name, photo and email.
   ========================================================= */
const REFERENCES = [
  {
    name: "Yves Ferro",
    photo: "yves_ferro.jpeg",
    position: { en: "Associate Professor", fr: "Maître de conférences" },
    org: { en: "PIIM, Aix-Marseille University", fr: "PIIM, Aix-Marseille Université" },
    relation: { en: "PhD supervisor", fr: "Directeur de thèse" },
    email: "",
    url: "https://scholar.google.fr/citations?user=mV9WDQgAAAAJ&hl=fr&inst=12471285359224865129&oi=ao",
  },
  {
    name: "Etienne Hodille",
    photo: "",
    position: { en: "Research Engineer", fr: "Ingénieur de recherche" },
    org: { en: "IRFM, CEA-Cadarache", fr: "IRFM, CEA-Cadarache" },
    relation: { en: "PhD co-supervisor", fr: "Co-encadrant de thèse" },
    email: "",
    url: "https://scholar.google.fr/citations?user=NSNuVwYAAAAJ&hl=fr",
  },
  {
    name: "Jean-Paul Crocombette",
    photo: "jean_paul_crocombette.jpg",
    position: { en: "Research Director", fr: "Directeur de recherche" },
    org: { en: "SRMP, CEA-Saclay", fr: "SRMP, CEA-Saclay" },
    relation: { en: "Postdoc supervisor", fr: "Encadrant de postdoc" },
    email: "",
    url: "http://crocombette.free.fr/indexUS.htm",
  },
  {
    name: "Julien Tranchida",
    photo: "julien_tranchida.jpeg",
    position: { en: "Research Engineer", fr: "Ingénieur de recherche" },
    org: { en: "LM2C, CEA-Cadarache", fr: "LM2C, CEA-Cadarache" },
    relation: { en: "Project collaborator", fr: "Collaborateur de projet" },
    email: "",
    url: "https://scholar.google.com/citations?user=Vu_dHNgAAAAJ&hl=fr",
  },
  {
    name: "Julien Denis",
    photo: "julien_denis.jpeg",
    position: { en: "Research Engineer", fr: "Ingénieur de recherche" },
    org: { en: "PIIM, CNRS", fr: "PIIM, CNRS" },
    relation: { en: "Project collaborator", fr: "Collaborateur de projet" },
    email: "",
    url: "https://orcid.org/0000-0002-1478-0269",
  },
  {
    name: "Germán Rojas Lorenzo",
    photo: "german_rojas.jpeg",
    position: { en: "Full Professor", fr: "Professeur titulaire" },
    org: { en: "InSTEC, University of Havana", fr: "InSTEC, Université de La Havane" },
    relation: { en: "Master's thesis supervisor", fr: "Encadrant de mémoire de Master" },
    email: "",
    url: "https://scholar.google.com/citations?user=GXvn98YAAAAJ&hl=en&inst=12471285359224865129&oi=ao",
  },
];

/* ---------- Cards on the Contact page (no need to edit below) ---------- */
(function () {
  const box = document.getElementById("references");
  if (!box) return; // the CV page uses the data only
  const both = (x) => (x && typeof x === "object" ? `<en>${x.en}</en><fr>${x.fr}</fr>` : x || "");
  const initials = (n) => n.replace(/^(Dr\.?|Prof\.?)\s+/i, "").split(/[\s-]+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();
  const icon = (n) => (typeof iconSVG === "function" ? iconSVG(n) : "");

  box.innerHTML = `<div class="student-grid ref-grid">${REFERENCES.map((r) => `
    <article class="panel student-card ref-card${r.url ? " is-link" : ""}">
      ${r.url ? `<a class="card-cover" href="${r.url}" target="_blank" rel="noopener" aria-label="${r.name}"></a><span class="card-arrow">${icon("arrow-left")}</span>` : ""}
      <div class="student-photo" data-initials="${initials(r.name)}">${r.photo ? `<img src="assets/img/references/${r.photo}" alt="${r.name}" loading="lazy">` : ""}</div>
      <h3>${r.name}</h3>
      <span class="badge org ref-relation">${both(r.relation)}</span>
      <p class="ref-position">${both(r.position)}</p>
      <p class="student-meta">${both(r.org)}</p>
      <div class="ref-actions">
        ${r.email ? `<a class="btn ghost" href="mailto:${r.email}">${icon("mail")}<en>Email</en><fr>E-mail</fr></a>` : ""}
      </div>
    </article>`).join("")}</div>`;

  // ‹ › buttons: scroll one card at a time; hidden when everything fits
  const row = box.querySelector(".ref-grid");
  const nav = document.getElementById("ref-nav");
  if (row && nav) {
    const [prev, next] = nav.querySelectorAll("button");
    const step = () => row.querySelector(".ref-card").getBoundingClientRect().width + 18;
    prev.addEventListener("click", () => row.scrollBy({ left: -step() }));
    next.addEventListener("click", () => row.scrollBy({ left: step() }));
    const update = () => {
      const more = row.scrollWidth > row.clientWidth + 2;
      nav.classList.toggle("show", more);
      prev.disabled = row.scrollLeft <= 2;
      next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    };
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  box.querySelectorAll(".student-photo img").forEach((img) => {
    const fail = () => img.parentElement.classList.add("no-photo");
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });
})();
