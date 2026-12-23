// Segunda entrega: arma las fichas a partir de contenido.js
function el(tipo, texto, clase) { const n = document.createElement(tipo); if (texto) n.textContent = texto; if (clase) n.className = clase; return n; }
document.title = entrega.producto + " · Tercera entrega · " + entrega.marca;
document.getElementById("producto").textContent = entrega.producto;
document.getElementById("fecha").append(entrega.fecha);
const act = entrega.imagenes.filter(i => i.estado === "Actualizada").length;
const revisadas = entrega.imagenes.filter(i => (i.feedback || []).length).length;
const resumen = document.getElementById("resumen");
for (const [n, t] of [[revisadas, revisadas === 1 ? "imagen con comentarios" : "imágenes con comentarios"], [act, act === 1 ? "imagen actualizada" : "imágenes actualizadas"], [entrega.imagenes.length, "en total"]]) {
  const s = el("div", "", "stat"); s.append(el("b", String(n)), el("span", t)); resumen.append(s);
}
resumen.hidden = false;
const slots = document.getElementById("slots"), pills = document.getElementById("navpills");
entrega.imagenes.forEach((f, i) => {
  const nombre = i === 0 ? "Hero" : "Imagen " + (i + 1);
  const id = "imagen-" + (i + 1);
  const a = el("a", nombre); a.href = "#" + id; pills.append(a);
  const art = el("article", "", "slot"); art.id = id;
  const fig = el("figure"); const ph = el("a", "", "ph"); ph.href = f.imagen; ph.target = "_blank"; ph.rel = "noopener";
  ph.setAttribute("aria-label", "Abrir " + nombre + " a tamaño completo");
  const img = el("img"); img.src = f.imagen; img.alt = f.alt; img.loading = "lazy"; ph.append(img);
  fig.append(ph, el("figcaption", entrega.producto + " · 2000 × 2000 px")); art.append(fig);
  const body = el("div", "", "slot-body");
  const top = el("div", "", "slot-top"); const nm = el("div", "", "nombre");
  nm.append(el("span", nombre, "label"), el("h3", f.titulo));
  top.append(el("span", String(i + 1), "num"), nm, el("span", f.estado, "estado" + (f.estado === "Sin cambios" ? "" : " on")));
  body.append(top);
  const cam = el("div", "", "cambios"); cam.append(el("b", "Qué cambiamos"));
  for (const [txt, de] of (f.feedback || [])) {
    const q = el("blockquote"); q.append(el("span", "“" + txt + "”"));
    if (de) q.append(el("cite", "— " + de)); cam.append(q);
  }
  for (const par of f.cambio.split("\n\n")) cam.append(el("p", par));
  const ant = el("a", "Ver versión anterior →", "anterior"); ant.href = entrega.anterior + "#" + f.anteriorAncla; cam.append(ant);
  body.append(cam);
  const ex = el("div", "", "blk"); ex.append(el("small", "Explicación"), el("p", f.explicacion)); body.append(ex);
  if (f.confirmar) { const c = el("div", "", "falta"); c.append(el("b", "Para confirmar"), el("p", f.confirmar)); body.append(c); }
  const cm = el("section", "", "cm"); cm.dataset.slot = f.id; cm.setAttribute("aria-label", "Comentarios · " + nombre);
  cm.innerHTML = '<div class="cm-list"></div><form><input name="website" tabindex="-1" autocomplete="off" hidden aria-hidden="true"><input name="who" maxlength="60" required placeholder="Tu nombre" aria-label="Tu nombre"><textarea name="txt" maxlength="1500" required placeholder="Comentario sobre esta imagen" aria-label="Comentario sobre esta imagen"></textarea><button class="btn" type="submit">Enviar comentario</button></form><p class="cm-note" role="status"></p>';
  body.append(cm); art.append(body); slots.append(art);
});
