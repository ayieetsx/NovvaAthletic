(() => {
  "use strict";

  const numeroWhatsApp = "5218443515153";
  const clave = "novva:lista:v1";
  const porId = id => document.getElementById(id);
  const lista = porId("lista-pedidos");
  const catalogo = new Map();
  const botones = new Map();
  const abrirLista = porId("abrir-lista");
  let elegidas = new Set();

  for (const ficha of document.querySelectorAll("#gallery .ficha-prenda")) {
    const id = ficha.dataset.idPrenda;
    const prenda = {
      nombre: ficha.querySelector(".prenda-nombre").textContent,
      marca: ficha.closest(".coleccion-marca").querySelector("h2").textContent,
      fotoFrontal: ficha.querySelector(".prenda-foto img").getAttribute("src")
    };
    catalogo.set(id, prenda);
    const agregar = ficha.querySelector(".prenda-agregar");
    botones.set(id, agregar);
    agregar.addEventListener("click", () => {
      elegidas.add(id);
      guardar();
      lista.showModal();
    });
    ficha.querySelector(".prenda-mensaje").addEventListener("click", () => abrirPedido([prenda], ficha));
  }

  function recuperar() {
    try {
      const datos = JSON.parse(localStorage.getItem(clave) || "[]");
      if (Array.isArray(datos)) elegidas = new Set(datos.filter(id => catalogo.has(id)));
    } catch { /* usa la memoria para la lista */ }
  }

  function guardar() {
    try { localStorage.setItem(clave, JSON.stringify([...elegidas])); }
    catch { /* algunos navegadores restringen el almacenamiento */ }
    dibujar();
  }

  function dibujar() {
    const cantidad = elegidas.size;
    porId("cuenta-lista").textContent = cantidad;
    abrirLista.setAttribute("aria-label", "Mi lista, " + cantidad + (cantidad === 1 ? " prenda" : " prendas"));
    porId("lista-vacia").hidden = cantidad !== 0;
    porId("acciones-lista").hidden = cantidad === 0;
    for (const [id, agregar] of botones) {
      agregar.textContent = elegidas.has(id) ? "¡Agregado a la lista!" : "Agregar a mi lista";
    }
    const filas = porId("renglones-lista");
    filas.replaceChildren();
    for (const id of elegidas) {
      const prenda = catalogo.get(id);
      const fila = document.createElement("li");
      const miniatura = new Image();
      miniatura.src = prenda.fotoFrontal;
      miniatura.alt = "";
      const etiqueta = document.createElement("span");
      etiqueta.textContent = prenda.marca + " · " + prenda.nombre;
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.textContent = "Quitar";
      quitar.setAttribute("aria-label", "Quitar " + prenda.nombre);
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
  porId("enviar-lista").addEventListener("click", () => abrirPedido([...elegidas].map(id => catalogo.get(id)), lista));

  const movil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function abrirPedido(prendas, origen) {
    if (!prendas.length) return;
    const texto = "¡Hola! Me interesa " +
      (prendas.length === 1 ? "esta prenda:" : "esta lista de prendas:") + "\n\n" +
      prendas.map(p => "• " + p.marca + " — " + p.nombre).join("\n") +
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
      if (origen === lista) lista.append(ayuda);
      else origen.closest(".coleccion-marca").querySelector(".coleccion-cabecera").after(ayuda);
    }
    if (movil) window.location.assign("whatsapp://send?" + web.searchParams.toString());
    else window.open(web.href, "_blank", "noopener,noreferrer");
  }
})();
