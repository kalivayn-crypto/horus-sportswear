(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- Estat: idioma i línia triada ---- */
  const IDIOMES = ["ca", "es"];
  let idioma = "ca";
  try { const g = localStorage.getItem("horus-idioma"); if (IDIOMES.includes(g)) idioma = g; } catch (e) {}
  let linia = "con";
  const obertes = new Set();

  /* Resol qualsevol { ca, es } dins de les dades a l'idioma actiu */
  function resol(x) {
    if (Array.isArray(x)) return x.map(resol);
    if (x && typeof x === "object") {
      if ("ca" in x && "es" in x) return resol(x[idioma]);
      const o = {};
      for (const k in x) o[k] = resol(x[k]);
      return o;
    }
    return x;
  }
  let D = resol(window.HORUS);

  /* Textos fixos de l'HTML: el català és el que hi ha escrit; el castellà va a data-es */
  const fixos = $$("[data-es]").map(n => ({ n, ca: n.innerHTML, es: n.dataset.es }));
  const alts = $$("[data-es-alt]").map(n => ({ n, ca: n.alt, es: n.dataset.esAlt }));
  const etiquetes = $$("[data-es-label]").map(n => ({ n, ca: n.getAttribute("aria-label"), es: n.dataset.esLabel }));

  const dl = rows => rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("");
  const premuts = (grup, attr, valor) =>
    $$("button", grup).forEach(b => b.setAttribute("aria-pressed", String(b.dataset[attr] === valor)));
  const desDe = k => D.peces.find(p => p.linia === k && p.tipus === "samarreta").pvp.split("–")[0] + " €";

  /* ---- Portada: un bloc gran per a cada línia ---- */
  function pintaParell() {
    $("#parell").innerHTML = ["con", "eco"].map(k => {
      const l = D.linies[k];
      return `<button type="button" class="tria" data-tria="${k}" data-linia="${k}">
        <span class="tela">${l.img ? `<img src="${esc(l.img)}" alt="">` : `<span class="falco${k === "eco" ? " tinta" : ""}"></span>`}</span>
        <span class="peu-tria"><b>${esc(l.nomLlarg)}</b>${esc(l.material)} · ${D.ui.desde} ${desDe(k)}<br><u>${D.ui.veure}</u></span>
      </button>`;
    }).join("");
  }
  /* Qualsevol botó amb data-tria porta al catàleg d'aquella línia */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-tria]");
    if (!b) return;
    triaLinia(b.dataset.tria);
    $("#cataleg").scrollIntoView();
  });

  /* ---- Catàleg de la línia triada ---- */
  function files(p) {
    const l = D.linies[p.linia], f = D.ui.files;
    return [
      [f.teixit, esc(p.teixit)],
      [f.gramatge, esc(p.gramatge)],
      ...(p.linia === "eco" ? [[f.certificats, esc(l.certificats)]] : [])
    ];
  }
  function pintaCataleg() {
    const l = D.linies[linia];
    $("#cataleg-titol").textContent = l.nomLlarg;
    $("#cataleg-text").textContent = l.descripcio;
    $("#peces").innerHTML = D.peces.filter(p => p.linia === linia).map(p => {
      const oberta = obertes.has(p.id);
      return `<li class="peca${p.img ? " amb-foto" : ""}">
        <button type="button" class="fila" data-id="${p.id}" aria-expanded="${oberta}" aria-controls="fitxa-${p.id}">
          <span class="foto${p.img ? " plena" : ""}">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : D.ui.senseFoto}</span>
          <span class="nom">${esc(p.nom)}</span>
          <span class="preu">${esc(p.pvp)}</span>
          <span class="mes">${oberta ? D.ui.tancaFitxa : D.ui.fitxa}</span>
        </button>
        <div class="detall" id="fitxa-${p.id}"${oberta ? "" : " hidden"}>
          ${p.imgGran ? `<div class="galeria">${["esquena", "detall"].map(v =>
            `<img src="${esc(p.imgGran.replace(".jpg", `-${v}.jpg`))}" alt="${esc(p.nom)}: ${D.ui.vistes[v]}">`).join("")}</div>` : ""}
          <dl class="fitxa">${dl(files(p))}</dl>
        </div>
      </li>`;
    }).join("");
  }
  $("#peces").addEventListener("click", e => {
    const b = e.target.closest(".fila");
    if (!b) return;
    const obre = b.getAttribute("aria-expanded") !== "true";
    obre ? obertes.add(b.dataset.id) : obertes.delete(b.dataset.id);
    b.setAttribute("aria-expanded", String(obre));
    b.nextElementSibling.hidden = !obre;
    b.querySelector(".mes").textContent = obre ? D.ui.tancaFitxa : D.ui.fitxa;
  });
  function triaLinia(k) {
    linia = k;
    document.body.dataset.linia = k;
    premuts($("#commuta"), "linia", k);
    pintaCataleg();
  }
  $("#commuta").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) triaLinia(b.dataset.linia);
  });

  /* ---- Dues línies, costat a costat ---- */
  function pintaLinies() {
    if (!$("#duet")) return;
    const f = D.ui.files;
    $("#duet").innerHTML = ["con", "eco"].map(k => {
      const l = D.linies[k];
      const preus = Object.keys(D.tipus).map(t => D.peces.find(p => p.linia === k && p.tipus === t)).filter(Boolean).map(p => [D.tipus[p.tipus], esc(p.pvp)]);
      return `<article class="linia" data-linia="${k}">
        <h3>${esc(l.nomLlarg)}</h3>
        <p>${esc(l.posicionament)}</p>
        <dl class="fitxa">${dl([
          [f.material, esc(l.material)],
          [f.plastic, esc(l.plastic)],
          [f.certificats, esc(l.certificats)],
          ...preus
        ])}</dl>
      </article>`;
    }).join("");
  }

  /* ---- Marca ---- */
  function pintaMarca() {
    if (!$("#valors")) return;
    $("#valors").innerHTML = D.valors.map(([t, d]) => `<article><h4>${esc(t)}</h4><p>${esc(d)}</p></article>`).join("");
  }

  /* ---- Lliuraments ---- */
  function pintaLlistes() {
    $("#lliuraments").innerHTML = D.lliuraments.map(r => `<tr>${[r[0], r[2]].map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  }

  /* ---- Pinta-ho tot en l'idioma actiu ---- */
  function pinta() {
    D = resol(window.HORUS);
    document.documentElement.lang = idioma;
    fixos.forEach(f => { f.n.innerHTML = f[idioma]; });
    etiquetes.forEach(f => f.n.setAttribute("aria-label", f[idioma]));
    alts.forEach(f => { f.n.alt = f[idioma]; });
    premuts($("#idioma"), "idioma", idioma);
    pintaParell(); pintaLinies(); pintaMarca(); pintaLlistes();
    triaLinia(linia);
  }
  $("#idioma").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.idioma === idioma) return;
    idioma = b.dataset.idioma;
    try { localStorage.setItem("horus-idioma", idioma); } catch (err) {}
    pinta();
  });
  pinta();
})();
