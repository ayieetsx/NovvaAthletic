(() => {
  const galeria = document.querySelector("#gallery");
  if (!galeria) return;

  const visor = document.createElement("dialog");
  visor.className = "visor-prenda";
  visor.setAttribute("aria-label", "Foto ampliada");
  visor.innerHTML = `
    <div class="visor-area">
      <img alt="" draggable="false">
      <p class="visor-error" role="status" hidden>No se pudo cargar esta foto.</p>
    </div>
    <button class="visor-cerrar" type="button" aria-label="Cerrar foto" autofocus>×</button>`;
  document.body.append(visor);

  const area = visor.querySelector(".visor-area");
  const foto = area.querySelector("img");
  const error = area.querySelector(".visor-error");
  const puntos = new Map();
  let nombre, frente, espalda, zoom, x, y;
  let inicioToque;
  let deEspaldas = false;

  const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor));

  function dibujar() {
    const lista = foto.complete && foto.naturalWidth > 0;
    area.classList.toggle("ampliada", zoom > 1);
    if (!visor.open || !lista) return;
    const ajuste = Math.min(area.clientWidth / foto.naturalWidth, area.clientHeight / foto.naturalHeight);
    const ancho = foto.naturalWidth * ajuste * zoom;
    const alto = foto.naturalHeight * ajuste * zoom;
    const maxX = Math.max(0, (ancho - area.clientWidth) / 2);
    const maxY = Math.max(0, (alto - area.clientHeight) / 2);
    x = limitar(x, -maxX, maxX);
    y = limitar(y, -maxY, maxY);
    foto.style.width = ancho + "px";
    foto.style.height = alto + "px";
    foto.style.transform = `translate(${(area.clientWidth - ancho) / 2 + x}px, ${(area.clientHeight - alto) / 2 + y}px)`;
  }

  function mostrarFoto(trasera) {
    deEspaldas = trasera;
    zoom = 1;
    x = y = 0;
    puntos.clear();
    inicioToque = null;
    error.hidden = true;
    foto.hidden = false;
    foto.alt = nombre + (trasera ? ", vista trasera" : ", vista frontal");
    foto.src = trasera ? espalda : frente;
    dibujar();
  }

  for (const enlace of galeria.querySelectorAll(".prenda-foto")) {
    enlace.setAttribute("aria-haspopup", "dialog");
    enlace.setAttribute("aria-label", "Ampliar foto de " + enlace.querySelector("img").alt);
  }

  galeria.addEventListener("click", evento => {
    const enlace = evento.target.closest(".prenda-foto");
    if (!enlace || visor.open) return;
    const principal = enlace.querySelector("img:not(.foto-trasera)");
    const reverso = enlace.querySelector(".foto-trasera");
    if (!principal) return;
    frente = principal.currentSrc || principal.src;
    espalda = reverso?.getAttribute("src");
    nombre = principal.alt;
    const abrirEspalda = evento.pointerType === "mouse" && !!espalda &&
      reverso.classList.contains("cargada") && reverso.getAttribute("aria-hidden") === "false";
    visor.showModal();
    mostrarFoto(abrirEspalda);
  });

  foto.addEventListener("load", dibujar);
  foto.addEventListener("error", () => {
    error.hidden = false;
    foto.hidden = true;
    dibujar();
  });
  new ResizeObserver(() => { if (visor.open) dibujar(); }).observe(area);
  visor.querySelector(".visor-cerrar").addEventListener("click", () => visor.close());
  visor.addEventListener("close", () => puntos.clear());

  function cambiarZoom(nuevo, desde = { x: 0, y: 0 }, hasta = desde) {
    if (!foto.naturalWidth) return;
    nuevo = limitar(nuevo, 1, 4);
    const factor = nuevo / zoom;
    x = hasta.x - (desde.x - x) * factor;
    y = hasta.y - (desde.y - y) * factor;
    zoom = nuevo;
    dibujar();
  }
  visor.addEventListener("keydown", evento => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
    if (evento.key === "+" || evento.key === "=") cambiarZoom(zoom + 0.5);
    if (evento.key === "-") cambiarZoom(zoom - 0.5);
    if (espalda && ["ArrowLeft", "ArrowRight"].includes(evento.key)) {
      evento.preventDefault();
      mostrarFoto(!deEspaldas);
    }
  });

  function punto(evento) {
    const r = area.getBoundingClientRect();
    return { x: evento.clientX - r.left - r.width / 2, y: evento.clientY - r.top - r.height / 2 };
  }
  area.addEventListener("wheel", evento => {
    evento.preventDefault();
    if (evento.deltaY) cambiarZoom(zoom * (evento.deltaY < 0 ? 1.12 : 1 / 1.12), punto(evento));
  }, { passive: false });

  const medio = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  area.addEventListener("pointerdown", evento => {
    if (evento.button !== 0 || puntos.size >= 2) return;
    puntos.set(evento.pointerId, punto(evento));
    inicioToque = puntos.size === 1 ? punto(evento) : null;
    area.setPointerCapture(evento.pointerId);
  });
  area.addEventListener("pointermove", evento => {
    const anterior = puntos.get(evento.pointerId);
    if (!anterior) return;
    const actual = punto(evento);
    if (inicioToque && distancia(inicioToque, actual) > 6) inicioToque = null;
    puntos.set(evento.pointerId, actual);
    if (puntos.size === 1) {
      cambiarZoom(zoom, anterior, actual);
      return;
    }
    const otro = [...puntos.values()].find(p => p !== actual);
    const inicial = distancia(anterior, otro);
    if (inicial > 0) cambiarZoom(zoom * distancia(actual, otro) / inicial, medio(anterior, otro), medio(actual, otro));
  });
  area.addEventListener("pointerup", evento => {
    if (!inicioToque || !puntos.has(evento.pointerId)) return;
    const esToque = distancia(inicioToque, punto(evento)) <= 6;
    inicioToque = null;
    if (!esToque) return;
    const r = foto.getBoundingClientRect();
    if (!foto.hidden && (evento.clientX < r.left || evento.clientX > r.right ||
        evento.clientY < r.top || evento.clientY > r.bottom)) visor.close();
    else if (espalda) mostrarFoto(!deEspaldas);
  });
  area.addEventListener("lostpointercapture", evento => {
    puntos.delete(evento.pointerId);
    inicioToque = null;
  });
})();
