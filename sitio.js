const byId = (id) => document.getElementById(id);

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function photo(item, eager = false) {
  const img = element("img");
  img.src = item.ruta;
  img.alt = item.alt ?? "";
  img.loading = eager ? "eager" : "lazy";
  img.decoding = "async";
  return img;
}

function link(label, url, className = "text-link") {
  const a = element("a", className, label);
  a.href = url;
  if (/^https?:\/\//.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}

// Clics que se cuentan en GoatCounter como eventos: cualquier elemento con
// data-contar="Nombre". Si GoatCounter no cargó (bloqueador, localhost), no pasa nada.
function contar(nombre) {
  window.goatcounter?.count?.({ path: nombre, title: nombre, event: true });
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-contar]");
  if (el) contar(el.dataset.contar);
});

function tags(items) {
  const list = element("ul", "tags");
  for (const item of items) list.append(element("li", "", item));
  return list;
}

// Portadas ilustradas para proyectos sin captura (campo "arte").
const artesProyecto = {
  // Con la marca de BunkerSoft: la B esténcil verde con su estrella blanca y
  // BUNKER (blanco) / SOFT (verde), sobre el fondo oscuro de su sitio.
  bunker: `<svg viewBox="0 0 320 180" class="art-bunker" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="bs-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" stroke-opacity=".04"/></pattern>
      <radialGradient id="bs-glow" cx="78%" cy="18%" r="70%"><stop offset="0" stop-color="#4ade80" stop-opacity=".13"/><stop offset="1" stop-color="#4ade80" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="320" height="180" fill="#0a0c0c"/>
    <rect width="320" height="180" fill="url(#bs-grid)"/>
    <rect width="320" height="180" fill="url(#bs-glow)"/>
    <g fill="none" stroke="#2a2e2e" stroke-width="2"><path d="M12 24V12h12M296 12h12v12M308 156v12h-12M24 168H12v-12"/></g>
    <g transform="translate(24 58) scale(.641) translate(-16 -12)">
      <path fill="#4ade80" d="M16 12H45.7V35.02L41.97 45.4L25.63 45.89L38.56 55.9L33.98 71.61L45.7 63.63V90H16Z"/>
      <path fill="#4ade80" d="M49.3 12H71L80 21V39L74 48L86 57V80L76 90H49.3V63.63L61.02 71.61L56.44 55.9L69.37 45.89L53.03 45.4L49.3 35.02Z"/>
      <path fill="#fff" d="M47.5 40.66L50.47 48.92L59.24 49.19L52.3 54.56L54.75 62.99L47.5 58.04L40.25 62.99L42.7 54.56L35.76 49.19L44.53 48.92Z"/>
    </g>
    <text x="83" y="81" class="bs-marca"><tspan fill="#fff">BUNKER</tspan><tspan fill="#4ade80">SOFT</tspan></text>
    <text x="84" y="107.5" class="bs-lema">AIRSOFT FIELD SYSTEM</text>
    <path d="M24 132H296" stroke="#1f2222" stroke-width="2"/>
    <path class="bs-carga" d="M24 132H84" stroke="#4ade80" stroke-width="2"/>
    <text x="24" y="152" class="bs-nota">COMUNIDAD DE AIRSOFT · MÉXICO</text>
    <rect class="bs-cursor" x="290" y="145" width="6" height="9" fill="#4ade80"/></svg>`,
  gitpusky: `<svg viewBox="0 0 320 180" class="art-git" preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="180" fill="#16141f"/>
    <g fill="none" stroke-width="3" stroke-linecap="round">
      <path class="lane" d="M40 0v180" stroke="#8a8fd6"/>
      <path class="lane" d="M40 40c0 18 32 14 32 32v60c0 18-32 14-32 32" stroke="#6fb39a"/>
      <path class="lane" d="M72 82c0 16 32 12 32 28v20c0 14-32 10-32 24" stroke="#ff4d1c"/>
    </g>
    <g stroke="#16141f" stroke-width="3">
      <circle cx="40" cy="22" r="7" fill="#8a8fd6"/><circle cx="40" cy="96" r="7" fill="#8a8fd6"/><circle cx="40" cy="158" r="7" fill="#8a8fd6"/>
      <circle cx="72" cy="70" r="7" fill="#6fb39a"/><circle cx="72" cy="128" r="7" fill="#6fb39a"/>
      <circle cx="104" cy="112" r="7" fill="#ff4d1c"/>
    </g>
    <g class="msg" fill="#f4ede1"><rect x="128" y="18" width="70" height="7" rx="3.5" opacity=".5"/><rect x="128" y="92" width="96" height="7" rx="3.5" opacity=".35"/><rect x="128" y="154" width="58" height="7" rx="3.5" opacity=".35"/></g>
    <image href="assets/gitpusky-icon.png" x="196" y="40" width="112" height="112"/></svg>`
};

// Íconos de 16×16 para el inventario (pixel art original, no del juego):
// cada letra es un color de "pal"; el punto es transparente.
const iconosJuego = {
  linterna: { pal: { k: "#111114", g: "#5b616e", G: "#9aa1ad", r: "#e0332b", m: "#c9ced6", l: "#fde68a66" },
    filas: [
      "................", "................", "................", "..........ll....",
      "........kkllll..", ".kkkkkkkmmlllll.", "kGGGGGGGmmlllll.", "kgggrgggmmlllll.",
      "kgggggggmmlllll.", "kgggggggmmlllll.", ".kkkkkkkmmllll..", "........kkll....",
      "................", "................", "................", "................"
    ] },
  mochila: { pal: { k: "#111114", b: "#6d7a4a", B: "#8c9a5e", d: "#4a5532", m: "#d4b06a" },
    filas: [
      "................", "......dddd......", "...kkkdkkdkkk...", "..kBBBBBBBBBBk..",
      "..kBBBBBBBBBBk..", "..kbdbbbbbbdbk..", "..kbdbbbbbbdbk..", "..kbdbbbbbbdbk..",
      "..kbddddddddbk..", "..kbdBBmmBBdbk..", "..kbdBBBBBBdbk..", "..kbdBBBBBBdbk..",
      "..kbdbbbbbbdbk..", "..kbbbbbbbbbbk..", "...kkkkkkkkkk...", "................"
    ] },
  llave: { pal: { k: "#111114", y: "#c99a1c", Y: "#f5d061" },
    filas: [
      "................", "................", "................", "..kkkk..........",
      ".kyyyyk.........", "kyyYYyykkkkkkkk.", "kyykkyyYYYYYYYYk", "kyykkyyyyyyyyyyk",
      "kyyyyyykkkyykyyk", ".kyyyyk..kyykyyk", "..kkkk....kkkyyk", ".............kk.",
      "................", "................", "................", "................"
    ] },
  antorcha: { pal: { k: "#111114", r: "#d63a1f", o: "#f97316", y: "#fbbf24", Y: "#fff3c4", m: "#9aa1ad", b: "#8b5a2b", B: "#b07a45" },
    filas: [
      ".......k........", "......krk.......", ".....krrk.......", ".....krork......",
      "....kroork......", "....krooork.....", "...kroyyork.....", "...kroyYyork....",
      "....kryYyrk.....", ".....krrrk......", ".....kmmmk......", "......kBbk......",
      "......kbbk......", "......kbbk......", "......kbbk......", ".......kk......."
    ] },
  kart: { pal: { k: "#111114", w: "#f2f2f2", v: "#22d3ee", R: "#ff6b4a", r: "#e0332b", m: "#9aa1ad", g: "#2a2a30", G: "#7b7f8a" },
    filas: [
      "................", "................", "......kkk.......", ".....kwwwk......",
      "....kwwwwwk.kkk.", "....kwvvvwkkmmmk", "..kkkkkkkkkkkmk.", ".kRRRRRRRRRRRRk.",
      "krrrrrrrrrrrrrrk", "krrrrrrrrrrrrrrk", ".kgggkkkkkkgggk.", "kgGgGgk..kgGgGgk",
      ".kgggk....kgggk.", "..kkk......kkk..", "................", "................"
    ] },
  auto: { pal: { k: "#111114", c: "#1d5fd1", C: "#4c8dff", v: "#bfe3ff", y: "#fde68a", r: "#ef4444", g: "#2a2a30", G: "#9aa1ad" },
    filas: [
      "................", "................", "................", "................",
      "......kkkkkk....", ".....kcccccck...", "....kcCCvvCCck..", ".kkkcccccccccck.",
      "kCCCCCCCCCCCCCyk", "krccccccccccccck", ".kkgggkkkkkgggk.", ".kgGGGgk.kgGGGgk",
      "..kgggk...kgggk.", "...kkk.....kkk..", "................", "................"
    ] },
  castillo: { pal: { k: "#111114", s: "#8a8f98", S: "#c4c8cf", d: "#2a2a30", m: "#5b616e", f: "#e0332b" },
    filas: [
      ".......k........", "......kmfff.....", "......kmfff.....", ".k.k..kmk..k.k..",
      "ksksk.kmk.ksksk.", "ksssskkmk.kssssk", "ksSsskkmkkksSssk", "kssssskskskssssk",
      "kssssssssssssssk", "ksdsssssssssdssk", "ksdsssssssssdssk", "kssssssddssssssk",
      "kssssssddssssssk", "kssssssddssssssk", "kssssssddssssssk", ".kkkkkkkkkkkkkk."
    ] }
};

function iconoPixel(nombre) {
  const ic = iconosJuego[nombre];
  if (!ic) return null;
  let rects = "";
  ic.filas.forEach((fila, y) => {
    for (let x = 0; x < fila.length;) {
      const c = fila[x]; let n = 1;
      while (fila[x + n] === c) n++;
      if (c !== ".") rects += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${ic.pal[c]}"/>`;
      x += n;
    }
  });
  const span = element("span", "slot-ic");
  span.innerHTML = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
  return span;
}

const hostsEmbebibles = /^https:\/\/(open\.spotify\.com|www\.youtube(-nocookie)?\.com|w\.soundcloud\.com|bandcamp\.com)\//;

function figura(item, className = "") {
  const fig = element("figure", className);
  const a = link("", item.ruta, "");
  a.append(photo(item));
  a.setAttribute("aria-label", item.alt ? "Abrir foto: " + item.alt : "Abrir foto");
  fig.append(a);
  if (item.nota) fig.append(element("figcaption", "", item.nota));
  return fig;
}

// Cambia la versión escrita (vX.Y.Z) por la del último release público en
// GitHub. Sin token: la API permite 60 consultas por hora por visitante, así
// que la respuesta se guarda una hora en el navegador. Si falla, queda el texto
// de contenido.js.
const releases = {};
function ultimoRelease(repo) {
  const clave = "release:" + repo;
  try {
    const guardado = JSON.parse(localStorage.getItem(clave));
    if (guardado && Date.now() - guardado.t < 36e5) return Promise.resolve(guardado.tag);
  } catch {}
  return releases[repo] ??= fetch("https://api.github.com/repos/" + repo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(({ tag_name }) => {
      try { localStorage.setItem(clave, JSON.stringify({ tag: tag_name, t: Date.now() })); } catch {}
      return tag_name;
    });
}
function versionAlDia(el, repo) {
  if (!repo || !/v\d+(\.\d+)+/.test(el.textContent)) return;
  ultimoRelease(repo)
    .then((tag) => { if (/^v?\d+(\.\d+)+$/.test(tag)) el.textContent = el.textContent.replace(/v\d+(\.\d+)+/, "v" + tag.replace(/^v/, "")); })
    .catch(() => {});
}

function render(data) {
  byId("intro").textContent = data.intro;
  byId("bio").replaceChildren(...data.bio.map((p) => element("p", "", p)));
  byId("anio").textContent = new Date().getFullYear();
  if (data.fotoBio?.ruta) {
    const f = byId("foto-bio");
    f.hidden = false;
    f.append(photo(data.fotoBio), element("figcaption", "", "Chuck, sin casco ni micrófono"));
  }

  // Historia del nombre
  for (const paso of data.nombre ?? []) {
    const li = element("li", paso.destacado ? "hot" : "");
    li.append(element("strong", "", paso.valor), element("span", "", paso.nota));
    byId("cadena-nombre").append(li);
  }
  byId("nota-nombre").textContent = data.notaNombre ?? "";

  // Estuche del casete: foto o collage de fotos
  const arte = byId("jcard-art");
  if (data.fotoPortada?.ruta) {
    arte.classList.add("solo");
    arte.append(photo(data.fotoPortada, true));
  } else {
    for (const f of (data.collagePortada ?? []).slice(0, 6)) arte.append(photo(f, true));
  }
  casete(data.cancion);

  // Ahora mismo
  const ahora = (data.ahora ?? []).filter((x) => x.valor);
  if (ahora.length) {
    byId("ahora").hidden = false;
    for (const x of ahora) {
      const row = element("div");
      const dd = element("dd", "", x.valor);
      row.append(element("dt", "", x.etiqueta), dd);
      versionAlDia(dd, x.repo);
      byId("lista-ahora").append(row);
    }
  }

  // Cinta
  const palabras = data.cinta ?? [];
  const tira = palabras.map((p) => `<span>${p.replace(/[<>&]/g, "")}</span><b>✦</b>`).join("");
  byId("ticker").innerHTML = tira + tira;

  // Trayectoria
  if (data.experiencia.length) {
    byId("experiencia").hidden = false;
    byId("experiencia-vacia").hidden = true;
  }
  data.experiencia.forEach((entry, i) => {
    const item = element("li", "milestone reveal");
    item.dataset.n = String(i + 1).padStart(2, "0");
    item.append(element("p", "period", entry.periodo), element("h3", "", entry.puesto));
    if (entry.empresa) item.append(element("p", "org", entry.empresa));
    if (entry.descripcion) item.append(element("p", "", entry.descripcion));
    if (entry.logros?.length) {
      const ul = element("ul", "logros");
      for (const l of entry.logros) ul.append(element("li", "", l));
      item.append(ul);
    }
    byId("experiencia").append(item);
  });

  // Formación, certificaciones e idiomas
  if (data.formacion?.length || data.idiomas?.length) {
    byId("formacion").hidden = false;
    for (const f of data.formacion ?? []) {
      const li = element("li", "cred reveal");
      li.append(element("p", "period", [f.tipo, f.anio].filter(Boolean).join(" · ")), element("h4", "", f.titulo));
      if (f.detalle) li.append(element("p", "org", f.detalle));
      byId("lista-formacion").append(li);
    }
    if (data.idiomas?.length) byId("idiomas").textContent = "Idiomas: " + data.idiomas.join(" · ");
  }

  // Skills
  byId("skills-vacias").hidden = Boolean(data.skills.length);
  for (const group of data.skills) {
    const block = element("div", "skill-group reveal");
    if (/IA/.test(group.titulo)) block.classList.add("hot");
    block.append(element("h3", "", group.titulo), tags(group.elementos));
    byId("lista-skills").append(block);
  }

  // Cómo construyo con IA
  if (data.ia) {
    byId("con-ia").hidden = false;
    byId("ia-intro").textContent = data.ia.intro;
    for (const c of data.ia.cifras ?? []) {
      const div = element("div", "reveal");
      const dt = element("dt");
      dt.append(element("span", "", c.valor));
      if (c.de) dt.append(element("small", "", "/" + c.de));
      div.append(dt, element("dd", "", c.texto));
      byId("ia-cifras").append(div);
    }
    for (const p of data.ia.practicas ?? []) {
      const li = element("li", "reveal");
      li.append(element("h3", "", p.titulo), element("p", "", p.texto));
      byId("ia-practicas").append(li);
    }
  }

  // Proyectos
  byId("proyectos-vacios").hidden = Boolean(data.proyectos.length);
  data.proyectos.forEach((project, i) => {
    const card = element("article", "project reveal");
    if (i === 0) card.classList.add("featured");
    const body = element("div", "project-body");
    const media = element("div", "project-media");
    if (project.imagen?.ruta) media.append(photo(project.imagen));
    else if (artesProyecto[project.arte]) { media.innerHTML = artesProyecto[project.arte]; media.setAttribute("aria-hidden", "true"); }
    if (media.childNodes.length) {
      if (project.estado) {
        const estado = element("span", "estado" + (project.enConstruccion ? " wip" : ""), project.estado);
        media.append(estado);
        versionAlDia(estado, project.repo);
      }
      card.append(media);
    }
    body.append(element("p", "project-n", "Pista " + String(i + 1).padStart(2, "0") + (project.tipo ? " · " + project.tipo : "")));
    body.append(element("h3", "", project.titulo), element("p", "", project.descripcion));
    if (project.puntos?.length) {
      const ul = element("ul", "logros");
      for (const x of project.puntos) ul.append(element("li", "", x));
      body.append(ul);
    }
    if (project.etiquetas?.length) body.append(tags(project.etiquetas));
    const enlaces = project.enlaces ?? [];
    if (enlaces.length) {
      const row = element("div", "project-links");
      for (const e of enlaces) {
        const a = link(e.texto + " →", e.url);
        a.dataset.contar = project.titulo + " · " + e.texto;
        row.append(a);
      }
      body.append(row);
    }
    card.append(body);
    byId("lista-proyectos").append(card);
  });

  // Lado B: una pista por tema, cada una con su propio estilo
  for (const p of data.ladoB ?? []) {
    const li = element("li");
    const a = link("", "#b-" + p.tema, "");
    a.append(element("span", "", p.pista), element("strong", "", p.titulo), element("em", "", p.subtitulo));
    li.append(a);
    byId("tracklist").append(li);
    byId("pistas-b").append(pistaB(p));
  }

  // Contacto
  const c = data.contacto ?? {};
  byId("contacto-texto").textContent = c.texto ?? "";
  const enlaces = byId("contacto-enlaces");
  if (c.correo) {
    const a = link(c.correo, "mailto:" + c.correo, "button primary big");
    a.dataset.contar = "Contacto · Correo";
    enlaces.append(a);
  }
  for (const item of c.enlaces ?? []) {
    const a = link(item.texto + " ↗", item.url, "button");
    a.dataset.contar = "Contacto · " + item.texto;
    enlaces.append(a);
  }
  if (!enlaces.children.length) enlaces.append(element("p", "empty", "Pronto agregaré aquí cómo contactarme."));

  animar();
}

function pistaB(p) {
  const sec = element("section", "pista");
  sec.id = "b-" + p.tema;
  sec.dataset.tema = p.tema;
  sec.setAttribute("aria-labelledby", "t-" + sec.id);
  const wrap = element("div", "wrap pista-grid");

  const head = element("header", "pista-head reveal");
  const t = element("h3", "pista-t", p.titulo);
  t.id = "t-" + sec.id;
  t.dataset.text = p.titulo;
  head.append(element("p", "pista-n", p.pista + " · " + p.subtitulo), t);

  const copy = element("div", "pista-copy reveal");
  for (const txt of p.texto ?? []) copy.append(element("p", "", txt));
  if (p.ficha?.length) {
    const dl = element("dl", "ficha");
    for (const f of p.ficha) { const d = element("div"); d.append(element("dt", "", f.k), element("dd", "", f.v)); dl.append(d); }
    copy.append(dl);
  }
  if (p.embed && hostsEmbebibles.test(p.embed)) {
    const frame = element("iframe", "embed");
    frame.src = p.embed;
    frame.loading = "lazy";
    frame.title = "Reproductor: " + p.titulo;
    frame.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture";
    copy.append(frame);
  }
  if (p.enlaces?.length) {
    const row = element("div", "pista-links");
    for (const e of p.enlaces) {
      const a = link(e.texto + (e.url.startsWith("#") ? " ↑" : " ↗"), e.url, "pista-link");
      if (!e.url.startsWith("#")) a.dataset.contar = p.titulo + " · " + e.texto;
      row.append(a);
    }
    copy.append(row);
  }

  const media = element("div", "pista-media");
  (p.fotos ?? []).forEach((f, i) => { const fig = figura(f, "foto reveal"); fig.style.setProperty("--i", i); media.append(fig); });

  wrap.append(head, copy, media);

  if (p.dibujos?.length) {
    const sk = element("div", "sketches");
    p.dibujos.forEach((f, i) => { const fig = figura(f, "sketch reveal"); fig.style.setProperty("--i", i); sk.append(fig); });
    wrap.append(sk);
  }
  if (p.juegos?.length) {
    const inv = element("ol", "inventario");
    p.juegos.forEach((j, i) => {
      const li = element("li", "slot reveal" + (j.fav ? " fav" : "") + (j.propio ? " propio" : ""));
      li.style.setProperty("--i", i);
      const inner = j.url ? link("", j.url, "") : element("div");
      if (j.url) inner.dataset.contar = "Inventario · " + j.titulo;
      inner.append(element("span", "slot-n", String(i + 1).padStart(2, "0")));
      // "icono": un nombre de iconosJuego, o la ruta de una imagen (para tus propios juegos).
      const ic = j.icono?.includes("/") ? element("span", "slot-ic") : iconoPixel(j.icono);
      if (ic && j.icono.includes("/")) { const img = element("img"); img.src = j.icono; img.alt = ""; ic.append(img); }
      if (ic) inner.append(ic);
      inner.append(element("strong", "", j.titulo), element("em", "", j.genero));
      li.append(inner);
      inv.append(li);
    });
    const box = element("div", "inv-box");
    const titulo = element("p", "inv-t", "Inventario");
    titulo.dataset.cuenta = p.juegos.length + " / " + (p.juegos.length + 1);
    box.append(titulo, inv);
    wrap.append(box);
  }
  sec.append(wrap);
  return sec;
}

// Casete: la cinta rueda sola; los botones funcionan como un walkman.
// Si contenido.cancion tiene una ruta, el play reproduce ese audio.
function casete(cancion) {
  const deck = byId("hero-visual");
  const playBtn = deck.querySelector('[data-accion="play"]');
  const contador = byId("contador");
  const nombre = byId("cancion-nombre");
  const audio = cancion?.ruta ? new Audio(cancion.ruta) : null;
  if (audio) nombre.textContent = "♫ " + (cancion.titulo ?? "Risko");
  if (audio) audio.preload = "metadata"; // el MP3 se baja hasta que alguien le da play
  let segundos = 0, modo = null, timer = null, contado = false;

  const pintar = () => { contador.textContent = String(Math.max(0, Math.floor(segundos)) % 1000).padStart(3, "0"); };
  const tick = () => {
    if (audio && !modo) segundos = audio.currentTime;
    else segundos += modo === "ff" ? 4 : modo === "rew" ? -4 : 1;
    if (segundos <= 0 && modo === "rew") detenerModo();
    if (audio?.duration && segundos >= audio.duration && modo === "ff") { segundos = audio.duration; detenerModo(); }
    pintar();
  };
  const reloj = () => { clearInterval(timer); timer = setInterval(tick, modo ? 120 : 1000); };

  function play() {
    deck.classList.add("playing");
    playBtn.textContent = "❚❚"; playBtn.setAttribute("aria-label", "Pausar");
    if (audio && !modo) audio.play().catch(() => {});
    if (!audio) nombre.textContent = "Sonando: Lado A";
    reloj();
  }
  function pausa() {
    deck.classList.remove("playing", "fast", "back"); modo = null;
    playBtn.textContent = "▶"; playBtn.setAttribute("aria-label", "Reproducir");
    deck.querySelectorAll(".on").forEach((b) => b.classList.remove("on"));
    audio?.pause(); clearInterval(timer);
    if (!audio) nombre.textContent = "En pausa";
  }
  function detenerModo() {
    modo = null; deck.classList.remove("fast", "back");
    deck.querySelectorAll(".on").forEach((b) => b.classList.remove("on"));
    if (audio) { audio.currentTime = Math.max(0, segundos); audio.play().catch(() => {}); }
    reloj();
  }
  function bobinar(dir, btn) {
    if (modo === dir) return detenerModo();
    modo = dir; audio?.pause();
    deck.classList.add("playing", "fast"); deck.classList.toggle("back", dir === "rew");
    deck.querySelectorAll(".on").forEach((b) => b.classList.remove("on"));
    btn.classList.add("on");
    playBtn.textContent = "❚❚"; playBtn.setAttribute("aria-label", "Pausar");
    reloj();
  }

  deck.querySelector(".controls").addEventListener("click", (e) => {
    const btn = e.target.closest("button"); if (!btn) return;
    const accion = btn.dataset.accion;
    if (accion === "play" && !contado) { contado = true; contar("Casete · play"); } // una vez por visita
    if (accion === "play") deck.classList.contains("playing") ? pausa() : play();
    if (accion === "stop") { pausa(); segundos = 0; if (audio) audio.currentTime = 0; pintar(); nombre.textContent = audio ? "♫ " + (cancion.titulo ?? "Risko") : "Dale play"; }
    if (accion === "ff" || accion === "rew") bobinar(accion, btn);
  });
  audio?.addEventListener("ended", () => { pausa(); segundos = 0; pintar(); });

  // Sin audio, la cinta rueda sola al cargar (salvo "reducir movimiento").
  if (!audio && !matchMedia("(prefers-reduced-motion: reduce)").matches) play();
  else pausa();
}

function animar() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    nodes.forEach((n) => io.observe(n));
  }

  // Resalta la pista actual en la navegación
  const links = [...document.querySelectorAll("nav a")];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.classList.toggle("on", a.hash === "#" + e.target.id));
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });
  spy.observe(byId("inicio")); // en la portada no se resalta ninguna pista
}

render(window.contenido);
