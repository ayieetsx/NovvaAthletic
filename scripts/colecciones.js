(() => {
  "use strict";

  const marcas = [
    { id: "breath", nombre: "Breath Divinity" },
    { id: "youngla", nombre: "YoungLA" },
    { id: "gymshark", nombre: "Gymshark" },
    { id: "sinnombre", nombre: "SinNombre" }
  ];
  const categoriasBase = ["Playeras", "Pants", "Oversize", "Hoodies", "Otros"];

  // Agrega aquí una entrada por prenda. Para unisex usa ["Hombre", "Mujer"].
  // La primera categoría indica su apartado. Puede llevar más, por ejemplo "Oversize".
  const prendas = [

    // Comienzo marca BreathDivinity ///////////////////////////////////////////////////////////////////

    // { Hoodies }

    {
      marca: "breath",
      nombre: "Sudadera azul con negro",
      foto: "Images/BreathDivinity/SudaderaAzulNegro.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaAzulNegroAtras.jpg",
      generos: ["Hombre"],
      categorias: ["Hoodies"]
    },
    {
      marca: "breath",
      nombre: "Sudadera Blanca",
      foto: "Images/BreathDivinity/SudaderaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaBlancaAtras.jpg",
      generos: ["Hombre"],
      categorias: ["Hoodies"]
    },

    // { Pants }

    {
      marca: "breath",
      nombre: "Pantalon Bordado Neon",
      foto: "Images/BreathDivinity/PantalonBordadoNeon.jpg",
      generos: ["Hombre"],
      categorias: ["Pants"]
    },

    // fin Marca BreathDivinity



    // Comienzo Marca GymShark /////////////////////////////////////////////////////////////////////////////
    {
      marca: "gymshark",
      nombre: "Playera Gris",
      foto: "Images/GymShark/Playera.jpg",
      generos: ["Hombre"],
      categorias: ["Playeras"]
    }
  ];

  function crear(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  const contenedor = document.getElementById("gallery");
  if (!contenedor) return;
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const entrada = "IntersectionObserver" in window && "animate" in Element.prototype
    ? new IntersectionObserver((visibles, observador) => {
        let turno = 0;
        for (const item of visibles) {
          if (!item.isIntersecting) continue;
          observador.unobserve(item.target);
          if (movimientoReducido.matches) continue;
          item.target.animate([
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" }
          ], { duration: 380, delay: Math.min(turno++, 8) * 75,
               easing: "ease-out", fill: "backwards" });
        }
      }, { threshold: 0.08 })
    : null;

  function tarjeta(prenda) {
    const card = crear("article", "cat-card ficha-prenda");
    const abrir = crear("button", "prenda-foto");
    abrir.type = "button";
    abrir.setAttribute("aria-label", "Ver opción de mensaje para " + prenda.nombre);
    abrir.setAttribute("aria-expanded", "false");
    const imagen = crear("img");
    imagen.src = prenda.foto;
    imagen.alt = prenda.nombre;
    imagen.loading = "lazy";
    abrir.append(imagen);

    // La cara delantera sigue debajo hasta que termina de cargar la trasera.
    let trasera;
    if (prenda.fotoTrasera) {
      trasera = crear("img", "foto-trasera");
      trasera.alt = "Vista trasera de " + prenda.nombre;
      trasera.addEventListener("load", () => trasera.classList.add("cargada"));
      trasera.setAttribute("aria-hidden", "true");
      abrir.append(trasera);
    }

    const pie = crear("div", "prenda-pie");
    const nombre = crear("h4", "prenda-nombre", prenda.nombre);
    const mensaje = crear("button", "prenda-mensaje", "Enviar mensaje");
    mensaje.type = "button";
    mensaje.disabled = true; // Botón visual, pendiente de conectar.
    mensaje.hidden = true;
    pie.append(nombre, mensaje);
    card.append(abrir, pie);

    function mostrar(visible) {
      card.classList.toggle("seleccionada", visible);
      if (trasera) {
        if (visible && !trasera.hasAttribute("src")) trasera.src = prenda.fotoTrasera;
        trasera.setAttribute("aria-hidden", String(!visible));
      }
      mensaje.hidden = !visible;
      abrir.setAttribute("aria-expanded", String(visible));
    }

    card.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") mostrar(true);
    });
    card.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse" && !abrir.matches(":focus-visible")) mostrar(false);
    });
    abrir.addEventListener("click", e => {
      const cerrar = e.pointerType === "touch" && card.classList.contains("seleccionada");
      abrir.focus({ preventScroll: true });
      mostrar(!cerrar);
    });
    abrir.addEventListener("focus", () => {
      if (abrir.matches(":focus-visible")) mostrar(true);
    });
    abrir.addEventListener("blur", () => mostrar(false));
    abrir.addEventListener("keydown", e => {
      if (e.key === "Escape") mostrar(false);
    });
    return card;
  }

  function coleccion(marca) {
    const inventario = prendas.filter(p => p.marca === marca.id);
    const categorias = [...new Set([...categoriasBase, ...inventario.flatMap(p => p.categorias)])];
    let genero = "";
    let categoria = "";
    const seccion = crear("section", "coleccion-marca");
    seccion.id = "coleccion-" + marca.id;
    const titulo = crear("h2", "coleccion-titulo", marca.nombre);
    titulo.id = "titulo-" + marca.id;
    seccion.setAttribute("aria-labelledby", titulo.id);

    const cabecera = crear("div", "coleccion-cabecera");
    function boton(texto, clase, accion) {
      const b = crear("button", clase, texto);
      b.type = "button";
      b.addEventListener("click", accion);
      return b;
    }
    function elegirGenero(valor) {
      genero = genero === valor ? "" : valor;
      actualizar();
    }
    const hombre = boton("Hombre", "filtro-genero hombre", () => elegirGenero("Hombre"));
    const mujer = boton("Mujer", "filtro-genero mujer", () => elegirGenero("Mujer"));
    cabecera.append(titulo, hombre, mujer);
    const filtros = crear("div", "categorias-prendas");
    filtros.setAttribute("role", "group");
    filtros.setAttribute("aria-label", "Categorías de " + marca.nombre);
    for (const valor of ["", ...categorias]) {
      const b = boton(valor || "Todas", "filtro-categoria", () => {
        categoria = valor;
        actualizar();
      });
      b.dataset.categoria = valor;
      filtros.append(b);
    }
    const estado = crear("p", "coleccion-estado");
    estado.setAttribute("role", "status");
    const borrar = boton("Quitar filtros", "quitar-filtros", () => {
      categoria = "";
      genero = "";
      actualizar();
      filtros.firstElementChild.focus();
    });
    const resumen = crear("div", "coleccion-resumen");
    resumen.append(estado, borrar);
    const resultados = crear("div", "coleccion-resultados");
    seccion.append(cabecera, filtros, resumen, resultados);

    function actualizar() {
      hombre.setAttribute("aria-pressed", String(genero === "Hombre"));
      mujer.setAttribute("aria-pressed", String(genero === "Mujer"));
      for (const b of filtros.children) {
        b.setAttribute("aria-pressed", String(b.dataset.categoria === categoria));
      }
      borrar.hidden = !categoria && !genero;
      const lista = inventario.filter(p => (!genero || p.generos.includes(genero)) &&
        (!categoria || p.categorias.includes(categoria)));
      estado.textContent = lista.length
        ? lista.length + (lista.length === 1 ? " prenda" : " prendas")
        : inventario.length ? "No hay prendas con estos filtros." : "Esta colección aún no tiene prendas.";
      for (const card of resultados.querySelectorAll(".ficha-prenda")) entrada?.unobserve(card);
      resultados.replaceChildren();
      const grupos = new Map();
      for (const p of lista) {
        const apartado = categoria || p.categorias[0] || "Otros";
        if (!grupos.has(apartado)) {
          const grupo = crear("section", "apartado-prendas");
          const grid = crear("div", "rejilla-prendas");
          grupo.append(crear("h3", "apartado-titulo", apartado), grid);
          resultados.append(grupo);
          grupos.set(apartado, grid);
        }
        const card = tarjeta(p);
        grupos.get(apartado).append(card);
        entrada?.observe(card);
      }
    }
    actualizar();
    return seccion;
  }

  contenedor.replaceChildren(...marcas.map(coleccion));
})();
