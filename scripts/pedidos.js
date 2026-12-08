(() => {
  "use strict";

  const numeroWhatsApp = "5218443515153";
  const clave = "novva:lista:v1";
  const porId = id => document.getElementById(id);
  const lista = porId("lista-pedidos");
  const visor = document.querySelector(".visor-prenda");
  const abrirLista = porId("abrir-lista");
  const elegidas = new Map();

  function lineaPedido(id, modelo = "", talla = "") {
    const prenda = catalogoNovva.get(id);
    const variante = prenda.variantes?.find(item => item.id === modelo);
    const precio = variante?.precio ?? prenda.precio;
    const color = variante ? variante.nombreColor : (!modelo ? prenda.color : "");
    const nombreModelo = variante?.nombre;
    const detalles = [
      nombreModelo && nombreModelo !== color && "Modelo: " + nombreModelo,
      color && "Color: " + color,
      talla && "Talla: " + talla
    ];
    if (Number.isFinite(precio) && (!modelo || variante)) detalles.push(monedaNovva.format(precio) + " MXN");
    return {
      foto: variante?.foto || prenda.foto,
      texto: [prenda.marcaNombre + " — " + prenda.nombre, ...detalles].filter(Boolean).join(" · ")
    };
  }

  visor.addEventListener("pedido-prenda", evento => {
    const { id, modelo, talla, accion } = evento.detail;
    const seleccion = [id, modelo, talla];
    if (accion === "agregar") {
      elegidas.set(JSON.stringify(seleccion), seleccion);
      guardar();
      visor.close();
      lista.showModal();
    } else {
      abrirPedido([lineaPedido(...seleccion)], visor.querySelector("form"));
    }
  });

  function recuperar() {
    try {
      const datos = JSON.parse(localStorage.getItem(clave) || "[]");
      if (!Array.isArray(datos)) return;
      for (const dato of datos) {
        // las listas anteriores guardaban solo la ruta de la foto
        const seleccion = typeof dato === "string" ? [dato, "", ""] : dato;
        if (!Array.isArray(seleccion) || seleccion.length !== 3 ||
            !seleccion.every(valor => typeof valor === "string") || !catalogoNovva.has(seleccion[0])) continue;
        const variantes = catalogoNovva.get(seleccion[0]).variantes;
        const guardada = variantes.find(item => item.id === seleccion[1] || item.nombre === seleccion[1]);
        if (guardada) seleccion[1] = guardada.id;
        else if (!variantes.length) seleccion[1] = "";
        elegidas.set(JSON.stringify(seleccion), seleccion);
      }
    } catch { /* usa la memoria para la lista */ }
  }

  function guardar() {
    try { localStorage.setItem(clave, JSON.stringify([...elegidas.values()])); }
    catch { /* algunos navegadores restringen el almacenamiento */ }
    dibujar();
  }

  function dibujar() {
    const cantidad = elegidas.size;
    porId("cuenta-lista").textContent = cantidad;
    abrirLista.setAttribute("aria-label", "Mi lista, " + cantidad + (cantidad === 1 ? " prenda" : " prendas"));
    porId("lista-vacia").hidden = cantidad !== 0;
    porId("acciones-lista").hidden = cantidad === 0;
    const filas = porId("renglones-lista");
    filas.replaceChildren();
    for (const [id, seleccion] of elegidas) {
      const prenda = lineaPedido(...seleccion);
      const fila = document.createElement("li");
      const miniatura = new Image();
      miniatura.src = prenda.foto;
      miniatura.alt = "";
      const etiqueta = document.createElement("span");
      etiqueta.textContent = prenda.texto;
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.textContent = "Quitar";
      quitar.setAttribute("aria-label", "Quitar " + prenda.texto);
      quitar.addEventListener("click", () => {
        elegidas.delete(id);
        guardar();
        (filas.querySelector("button") || porId("cerrar-lista")).focus();
      });
      fila.append(miniatura, etiqueta, quitar);
      filas.append(fila);
    }
  }

  recuperar();
  dibujar();
  window.addEventListener("storage", e => {
    if (e.key === clave || e.key === null) {
      elegidas.clear();
      recuperar();
      dibujar();
    }
  });
  abrirLista.addEventListener("click", () => lista.showModal());
  porId("cerrar-lista").addEventListener("click", () => lista.close());
  porId("enviar-lista").addEventListener("click", () => abrirPedido([...elegidas.values()].map(seleccion => lineaPedido(...seleccion)), lista));

  const movil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function abrirPedido(prendas, origen) {
    if (!prendas.length) return;
    const texto = "¡Hola! Me interesa " +
      (prendas.length === 1 ? "esta prenda:" : "esta lista de prendas:") + "\n\n" +
      prendas.map(p => "• " + p.texto).join("\n") +
      "\n\n¿Me pueden confirmar precio, tallas y disponibilidad?";
    const web = new URL("https://web.whatsapp.com/send");
    if (numeroWhatsApp) web.searchParams.set("phone", numeroWhatsApp);
    web.searchParams.set("text", texto);

    if (movil) {
      porId("ayuda-chat-pedido")?.remove();
      const ayuda = document.createElement("p");
      ayuda.id = "ayuda-chat-pedido";
      const alternativa = document.createElement("a");
      alternativa.href = web.href;
      alternativa.target = "_blank";
      alternativa.rel = "noopener noreferrer";
      alternativa.textContent = "Abrir en WhatsApp Web";
      ayuda.append(alternativa);
      origen.append(ayuda);
    }
    if (movil) window.location.assign("whatsapp://send?" + web.searchParams.toString());
    else window.open(web.href, "_blank", "noopener,noreferrer");
  }
})();
