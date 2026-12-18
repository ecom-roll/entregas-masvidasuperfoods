function elemento(tipo, texto, clase) {
  const nodo = document.createElement(tipo);
  nodo.textContent = texto;
  if (clase) nodo.className = clase;
  return nodo;
}

function imagen(lado, etiqueta, clase) {
  const figura = elemento("figure", "", clase);
  const leyenda = [etiqueta, lado.posicion].filter(Boolean).join(" · ");
  figura.append(elemento("figcaption", leyenda));

  if (!lado.imagen) {
    figura.append(elemento("div", lado.sinPieza ? "Sin imagen equivalente" : "Imagen pendiente", "preview"));
    return figura;
  }

  const enlace = elemento("a", "", "preview");
  enlace.href = lado.imagen;
  enlace.target = "_blank";
  enlace.rel = "noopener";
  enlace.setAttribute("aria-label", "Abrir imagen a tamaño completo · " + leyenda);

  const foto = elemento("img", "");
  foto.alt = lado.alt || leyenda;
  foto.loading = "lazy";
  foto.addEventListener("error", () => {
    enlace.replaceWith(elemento("div", "No se pudo cargar la imagen", "preview"));
  }, { once: true });
  foto.src = lado.imagen;
  enlace.append(foto);
  figura.append(enlace);
  return figura;
}

document.title = "Optimización de carrusel · " + entrega.producto + " · " + entrega.marca;
document.getElementById("marca").textContent = entrega.marca;
document.getElementById("producto").textContent = "· " + entrega.producto;
if (entrega.fecha) {
  const fecha = document.getElementById("fecha");
  fecha.textContent = entrega.fecha;
  fecha.hidden = false;
}

const tarjetas = document.getElementById("comparaciones");
const posiciones = document.getElementById("posiciones");

entrega.comparaciones.forEach((fila, indice) => {
  const posicion = indice === 0 ? "Hero" : "Imagen " + (indice + 1);
  const id = "posicion-" + (indice + 1);
  const enlace = elemento("a", posicion);
  enlace.href = "#" + id;
  posiciones.append(enlace);

  const ficha = elemento("article", "", "slot");
  ficha.id = id;
  ficha.append(elemento("h2", [posicion, fila.titulo].filter(Boolean).join(" · ")));

  const par = elemento("div", "", "pair");
  par.append(imagen(fila.propuesta, "Propuesta Ecom&Roll", "propuesta"),
    imagen(fila.actual, "Referencia del carrusel actual", "actual"));
  ficha.append(par);

  const notas = elemento("dl", "", "notes");
  for (const [etiqueta, texto] of [["Qué optimizamos", fila.cambia], ["Por qué lo proponemos", fila.motivo], ["Otro respaldo", fila.otroRespaldo], ["Para confirmar", fila.confirmar]]) {
    if (!texto) continue;
    const nota = elemento("div", "");
    if (etiqueta === "Otro respaldo") nota.dataset.fuente = "";
    if (etiqueta === "Para confirmar") nota.dataset.confirmar = "";
    nota.append(elemento("dt", etiqueta), elemento("dd", texto));
    notas.append(nota);
  }
  if (notas.childElementCount) ficha.append(notas);
  const comentarios = elemento("section", "", "cm");
  comentarios.dataset.slot = fila.id || id;
  comentarios.setAttribute("aria-label", "Comentarios · " + posicion);
  comentarios.innerHTML = `
    <h3>Comentarios sobre la propuesta</h3>
    <div class="cm-list"></div>
    <form>
      <input name="website" tabindex="-1" autocomplete="off" hidden aria-hidden="true">
      <label>Tu nombre <input name="who" maxlength="60" required></label>
      <label>Comentario <textarea name="txt" maxlength="1500" required></textarea></label>
      <button class="btn" type="submit">Guardar comentario</button>
    </form>
    <p class="cm-note" role="status"></p>`;
  ficha.append(comentarios);
  tarjetas.append(ficha);
});
