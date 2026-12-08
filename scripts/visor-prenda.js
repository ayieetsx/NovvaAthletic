(() => {
  const galeria = document.querySelector("#gallery");
  if (!galeria) return;

  const visor = document.createElement("dialog");
  visor.className = "visor-prenda";
  visor.setAttribute("aria-labelledby", "visor-nombre");
  visor.innerHTML = `
    <div class="visor-area">
      <img alt="" draggable="false">
      <p class="visor-error" role="status" hidden>No se pudo cargar esta foto.</p>
    </div>
    <div class="visor-miniaturas" role="group" aria-label="Vistas de la prenda" hidden></div>
    <form class="visor-detalles">
      <h2 id="visor-nombre"></h2>
      <p class="visor-precio"></p>
      <div class="visor-variantes">
        <button type="button" class="visor-fotos-generales" aria-label="Ver fotos generales" hidden><img alt=""></button>
        <fieldset class="visor-modelos">
          <legend>Colores <span class="visor-estado-modelo" aria-live="polite"></span></legend>
          <div class="visor-muestras"></div>
        </fieldset>
        <fieldset class="visor-tallas">
          <legend>Talla <span class="visor-estado-tallas" aria-live="polite"></span></legend>
          <div class="visor-opciones-talla"></div>
        </fieldset>
      </div>
      <div class="visor-acciones">
        <button type="submit" value="consultar">¡Me interesa!</button>
        <button type="submit" value="agregar">Agregar a mi lista</button>
      </div>
      <h6 class="visor-mensaje" hidden></h6>
      <ul class="visor-puntos" hidden></ul>
    </form>
    <button class="visor-cerrar" type="button" aria-label="Cerrar foto" autofocus>×</button>`;
  document.body.append(visor);

  const area = visor.querySelector(".visor-area");
  const foto = area.querySelector("img");
  const error = area.querySelector(".visor-error");
  const miniaturas = visor.querySelector(".visor-miniaturas");
  const detalles = visor.querySelector(".visor-detalles");
  const nota = detalles.querySelector(".visor-mensaje");
  const listaDePuntos = detalles.querySelector(".visor-puntos");
  const muestras = detalles.querySelector(".visor-muestras");
  const fotosGenerales = detalles.querySelector(".visor-fotos-generales");
  const estadoModelo = detalles.querySelector(".visor-estado-modelo");
  let varianteElegida;
  const acciones = detalles.querySelectorAll("button[type=submit]");
  const opcionesTalla = detalles.querySelector(".visor-opciones-talla");
  const estadoTallas = detalles.querySelector(".visor-estado-tallas");
  const nombresTalla = { XS: "XCH (XS)", S: "CH (S)", M: "M (M)", L: "G (L)", XL: "XG (XL)" };
  let prenda;
  const puntos = new Map();
  let nombre, zoom, x, y;
  let vistas = [];
  let inicioToque;
  let indiceVista = 0;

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

  function mostrarFoto(indice) {
    indiceVista = indice;
    zoom = 1;
    x = y = 0;
    puntos.clear();
    inicioToque = null;
    error.hidden = true;
    foto.hidden = false;
    const vista = vistas[indice];
    foto.alt = nombre + ", " + vista.etiqueta;
    foto.src = vista.ruta;
    Array.from(miniaturas.children).forEach((boton, i) => {
      boton.setAttribute("aria-pressed", String(i === indice));
    });
    dibujar();
  }

  function dibujarVistas(variante) {
    const frente = variante.foto || prenda.foto;
    const base = frente === prenda.foto ? prenda : {};
    const espalda = variante.fotoTrasera ?? base.fotoTrasera;
    const extras = variante.fotosExtra ?? base.fotosExtra ?? [];
    vistas = [{ ruta: frente, etiqueta: "frente" }];
    if (espalda) vistas.push({ ruta: espalda, etiqueta: "espalda" });
    if (Array.isArray(extras)) {
      for (const ruta of extras) {
        if (typeof ruta === "string" && ruta.trim() && !vistas.some(vista => vista.ruta === ruta.trim())) {
          vistas.push({ ruta: ruta.trim(), etiqueta: "vista " + (vistas.length + 1) });
        }
      }
    }
    miniaturas.replaceChildren();
    miniaturas.hidden = vistas.length < 2;
    if (!miniaturas.hidden) {
      vistas.forEach((vista, indice) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.setAttribute("aria-label", "Ver " + vista.etiqueta);
        const imagen = new Image();
        imagen.alt = "";
        imagen.src = vista.ruta;
        boton.append(imagen);
        boton.addEventListener("click", () => {
          if (indice !== indiceVista) mostrarFoto(indice);
        });
        miniaturas.append(boton);
      });
    }
    miniaturas.scrollLeft = 0;
    mostrarFoto(0);
  }

  function tallaSeleccionada() {
    return opcionesTalla.querySelector('button[aria-pressed="true"]')?.value || "";
  }

  fotosGenerales.addEventListener("click", () => {
    if (varianteElegida === prenda) return;
    varianteElegida = prenda;
    for (const opcion of muestras.children) opcion.setAttribute("aria-pressed", "false");
    actualizarVariante(tallaSeleccionada());
  });

  function dibujarModelos(variantes) {
    muestras.replaceChildren();
    const principal = new URL(prenda.foto, document.baseURI).href;
    const conFotoPrincipal = variantes.filter(item => new URL(item.foto, document.baseURI).href === principal);
    const inicial = conFotoPrincipal.find(item => item.disponible !== false) ?? conFotoPrincipal[0] ?? prenda;
    varianteElegida = inicial;
    fotosGenerales.hidden = !variantes.length || inicial !== prenda;
    if (!fotosGenerales.hidden) fotosGenerales.querySelector("img").src = prenda.foto;
    muestras.closest("fieldset").hidden = !variantes.length;
    for (const item of variantes) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "visor-muestra";
      boton.disabled = prenda.disponible === false || item.disponible === false;
      boton.setAttribute("aria-pressed", String(item === inicial));
      const etiqueta = item.nombreColor || item.nombre;
      boton.title = boton.disabled ? etiqueta + " (agotado)" : etiqueta;
      boton.setAttribute("aria-label", boton.title);
      const miniatura = new Image();
      miniatura.alt = "";
      miniatura.src = item.foto;
      boton.append(miniatura);
      boton.addEventListener("click", () => {
        if (varianteElegida === item) return;
        varianteElegida = item;
        for (const opcion of muestras.children) {
          opcion.setAttribute("aria-pressed", String(opcion === boton));
        }
        actualizarVariante(tallaSeleccionada());
      });
      muestras.append(boton);
    }
  }

  function dibujarTallas(tallas, agotada, tallaAnterior) {
    opcionesTalla.replaceChildren();
    const confirmadas = tallas.length > 0;
    estadoTallas.textContent = agotada ? "· Agotado" : confirmadas ? "" : "· Por confirmar";
    for (const valor of confirmadas ? tallas : ["XS", "S", "M", "L"]) {
      const boton = document.createElement("button");
      boton.className = "visor-talla";
      boton.type = "button";
      boton.value = valor;
      boton.disabled = !confirmadas;
      const unitalla = tallas.length === 1 && String(valor).trim().toLowerCase() === "unitalla";
      boton.setAttribute("aria-pressed", String(confirmadas && (unitalla || boton.value === tallaAnterior)));
      boton.textContent = nombresTalla[String(valor).trim().toUpperCase()] ?? valor;
      opcionesTalla.append(boton);
    }
  }

  function actualizarVariante(tallaAnterior = "") {
    const variante = varianteElegida;
    fotosGenerales.setAttribute("aria-pressed", String(variante === prenda));
    const agotada = prenda.disponible === false || variante.disponible === false;
    const color = variante === prenda ? "" : variante.nombreColor;
    estadoModelo.textContent = [color, agotada ? "Agotado" : ""]
      .filter(Boolean)
      .map(texto => "· " + texto)
      .join(" ");
    for (const boton of acciones) boton.disabled = agotada;
    const tallas = variante.tallas ?? prenda.tallas ?? [];
    dibujarTallas(agotada ? [] : tallas, agotada, tallaAnterior);

    const mensaje = variante.mensaje ?? prenda.mensaje;
    nota.textContent = (typeof mensaje === "string" ? mensaje : mensaje?.texto || "").trim();
    nota.hidden = !nota.textContent;

    const puntosDelModelo = variante.textoConMarcas ?? prenda.textoConMarcas;
    listaDePuntos.replaceChildren();
    if (Array.isArray(puntosDelModelo)) {
      for (const texto of puntosDelModelo) {
        if (typeof texto !== "string" || !texto.trim()) continue;
        const elemento = document.createElement("li");
        elemento.textContent = texto.trim();
        listaDePuntos.append(elemento);
      }
    }
    listaDePuntos.hidden = !listaDePuntos.childElementCount;

    const precio = variante?.precio ?? prenda.precio;
    detalles.querySelector(".visor-precio").textContent = Number.isFinite(precio)
      ? monedaNovva.format(precio) + " MXN" : "Precio por confirmar";
    dibujarVistas(variante);
  }

  opcionesTalla.addEventListener("click", evento => {
    const elegida = evento.target.closest("button:enabled");
    if (!elegida) return;
    for (const boton of opcionesTalla.children) {
      boton.setAttribute("aria-pressed", String(boton === elegida));
    }
    estadoTallas.textContent = "";
  });

  function mostrarAviso(estado, texto) {
    const aviso = document.createElement("span");
    aviso.className = "visor-aviso-seleccion";
    aviso.textContent = "· " + texto;
    estado.replaceChildren(aviso);
  }

  detalles.addEventListener("submit", evento => {
    evento.preventDefault();
    if (prenda.disponible === false || varianteElegida.disponible === false) return;
    const talla = tallaSeleccionada();
    const faltaColor = varianteElegida === prenda && muestras.childElementCount > 0;
    const primerColor = faltaColor ? muestras.querySelector("button:enabled") : null;
    const primeraTalla = talla ? null : opcionesTalla.querySelector("button:enabled");
    if (faltaColor) mostrarAviso(estadoModelo, primerColor ? "Elige un color" : "Sin colores disponibles");
    if (primeraTalla) mostrarAviso(estadoTallas, "Elige una talla");
    if (faltaColor || primeraTalla) {
      (primerColor || primeraTalla)?.focus();
      return;
    }
    visor.dispatchEvent(new CustomEvent("pedido-prenda", { detail: {
      accion: evento.submitter?.value || "consultar",
      id: prenda.foto, modelo: varianteElegida === prenda ? "" : varianteElegida.id, talla
    } }));
  });

  galeria.addEventListener("click", evento => {
    const boton = evento.target.closest(".prenda-foto");
    if (!boton || visor.open) return;
    prenda = catalogoNovva.get(boton.closest(".ficha-prenda").dataset.idPrenda);
    if (!prenda) return;
    visor.querySelector("#ayuda-chat-pedido")?.remove();
    nombre = prenda.nombre;
    detalles.querySelector("h2").textContent = nombre;
    dibujarModelos(prenda.variantes || []);
    visor.showModal();
    actualizarVariante();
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
    if (evento.target.closest("form") || evento.ctrlKey || evento.metaKey || evento.altKey) return;
    if (evento.key === "+" || evento.key === "=") cambiarZoom(zoom + 0.5);
    if (evento.key === "-") cambiarZoom(zoom - 0.5);
    if (vistas.length > 1 && ["ArrowLeft", "ArrowRight"].includes(evento.key)) {
      evento.preventDefault();
      const paso = evento.key === "ArrowRight" ? 1 : -1;
      mostrarFoto((indiceVista + paso + vistas.length) % vistas.length);
      if (miniaturas.contains(document.activeElement)) miniaturas.children[indiceVista].focus();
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
    if (!esToque || foto.hidden) return;
    const r = foto.getBoundingClientRect();
    if (evento.clientX < r.left || evento.clientX > r.right ||
        evento.clientY < r.top || evento.clientY > r.bottom) {
      visor.close();
      return;
    }
    cambiarZoom(zoom > 1 ? 1 : 2, punto(evento));
  });
  area.addEventListener("lostpointercapture", evento => {
    puntos.delete(evento.pointerId);
    inicioToque = null;
  });
})();
