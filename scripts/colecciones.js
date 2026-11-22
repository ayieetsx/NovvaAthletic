(() => {
  "use strict";

  const marcas = [
    { id: "breath", nombre: "Breath Divinity" },
    { id: "youngla", nombre: "YoungLA" },
    { id: "gymshark", nombre: "Gymshark" },
    { id: "CivilRegime", nombre: "Civil Regime" },
    { id: "lulu", nombre: "Lululemon" },
    { id: "aloyoga", nombre: "AloYoga" }
  ];

  
  
  // listado de todos las prendas
  const prendas = [
    // Comienzo marca BreathDivinity ///////////////////////////////////////////////////////////////////

    // { Hoodies }

    {
      marca: "breath",
      nombre: "Sudadera Negra Rojo",
      foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg"
    },

    {
      marca: "breath",
      nombre: "Sudadera azul con negro",
      genero: "hombre",
      foto: "Images/BreathDivinity/SudaderaAzulNegro.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaAzulNegroAtras.jpg",

    },
    {
      marca: "breath",
      nombre: "Sudadera Blanca",
      foto: "Images/BreathDivinity/SudaderaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaBlancaAtras.jpg",
    },



    // { Pants }

    {
      marca: "breath",
      nombre: "Pantalon Bordado Neon",
      foto: "Images/BreathDivinity/PantalonBordadoNeon.jpg",

    },

    {
      marca: "breath",
      nombre: "Pantalon negro bordado blanco",
      foto: "Images/BreathDivinity/PantalonNegroBordadoBlanco.jpg"
    },

    {
      marca: "breath",
      nombre: "Pantalon Con Imagen",
      foto: "Images/BreathDivinity/PantsNegroConImagen.jpg",
    },

    // { Camisas }

    {
      marca: "breath",
      nombre: "Camisa Blanca",
      foto: "Images/BreathDivinity/CamisaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/CamisaBlancaAtras.jpg"
    },

    // fin Marca BreathDivinity



    // Comienzo Marca GymShark /////////////////////////////////////////////////////////////////////////////
    {
      marca: "gymshark",
      nombre: "Playera Gris",
      foto: "Images/GymShark/Playera.jpg",
    },

    // fin marca GymShark
    // Comienzo Marca YoungLA /////////////////////////////////////////////////////////////////////////////

    {
      marca: "youngla",
      nombre: "Camisa Azul",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaAzul.jpg"
    },

    {
      marca: "youngla",
      nombre: "NegraLA",
      foto: "Images/YoungLA/CamisaNegraLA.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Manga Larga Batman",
      foto: "Images/YoungLA/CamisaMangaLargaBatman.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Batman",
      foto: "Images/YoungLA/CamisaBatman.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Blanca",
      foto: "Images/YoungLA/CamisaBlancaNegra.jpg"
    },
    //fin marca YoungLA

    // Comienzo Marca Civil Regime /////////////////////////////////////////////////////////////////////////////
    {
      marca: "CivilRegime",
      nombre: "Esponja Color Negra",
      genero: "hombre",
      foto: "Images/CivilRegime/EsponjaNegra.jpg"
    },
    //fin marca Civil Regime

    // Comienzo Marca AloYoga ///////////////////////////////////////////////////////////////////////////////////

    {
      marca: "aloyoga",
      nombre: "Chamarra Alo 1",
      genero: "mujer",
      foto: "Images/AloYoga/Chamarra2.jpg"
    },

    {
      marca: "aloyoga",
      nombre: "Chamarra Rosa Alo",
      genero: "mujer",
      foto: "Images/Aloyoga/ChamarraRosa.jpg"
    },

    
    {
      marca: "aloyoga",
      nombre: "Conjunto Azul Marino",
      genero: "mujer",
      foto: "Images/Aloyoga/Conjunto1.jpg"
    },

    
    {
      marca: "aloyoga",
      nombre: "Conjunto Gris",
      genero: "mujer",
      foto: "Images/Aloyoga/Conjunto2.jpg"
    },

    
    {
      marca: "aloyoga",
      nombre: "Conjunto Celeste",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoCeleste.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Azul",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoCeleste1.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Crema",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoCrema.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Azul Marino 2",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoMarino.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Negro",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoNegro.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Negro 2",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoNegro2.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Rosa",
      genero: "mujer",
      foto: "Images/Aloyoga/ConjuntoRosa.jpg"
    },


    // fin marca AloYoga
    // Comienzo Marca lululemon ///////////////////////////////////////////////////////////////////////////////////



    // fin marca AloYoga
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
    const nombre = crear("h3", "prenda-nombre", prenda.nombre);
    const mensaje = crear("button", "prenda-mensaje", "¡Me interesa!");
    mensaje.type = "button";
    mensaje.disabled = false; 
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
    const seccion = crear("section", "coleccion-marca");
    seccion.id = "coleccion-" + marca.id;
    const titulo = crear("h2", "coleccion-titulo", marca.nombre);
    titulo.id = "titulo-" + marca.id.replace(/\s+/g, "-");
    seccion.setAttribute("aria-labelledby", titulo.id);
    const inventario = prendas.filter(prenda => prenda.marca === marca.id);
    const cabecera = crear("div", "coleccion-cabecera");
    const botones = ["Hombre", "Mujer"].map(texto => {
      const boton = crear("button", "coleccion-genero", texto);
      boton.type = "button";
      boton.dataset.genero = texto.toLowerCase();
      boton.disabled = inventario.length === 0;
      boton.setAttribute("aria-pressed", "false");
      boton.setAttribute("aria-label", texto + ", " + marca.nombre);
      return boton;
    });
    cabecera.append(botones[0], titulo, botones[1]);
    seccion.append(cabecera);
    if (!inventario.length) {
      seccion.append(crear("p", "coleccion-estado", "Esta colección aún no tiene prendas."));
      return seccion;
    }

    const rejilla = crear("div", "rejilla-prendas");
    for (const prenda of inventario) {
      const ficha = tarjeta(prenda);
      ficha.dataset.genero = prenda.genero || "";
      rejilla.append(ficha);
      entrada?.observe(ficha);
    }
    const estado = crear("p", "coleccion-estado");
    estado.setAttribute("role", "status");
    seccion.append(rejilla, estado);
    for (const boton of botones) {
      boton.addEventListener("click", () => {
        const filtro = boton.getAttribute("aria-pressed") === "true" ? "" : boton.dataset.genero;
        for (const opcion of botones) {
          opcion.setAttribute("aria-pressed", String(opcion.dataset.genero === filtro));
        }
        let visibles = 0;
        for (const ficha of rejilla.children) {
          ficha.hidden = Boolean(filtro && ficha.dataset.genero !== filtro);
          if (!ficha.hidden) visibles++;
        }
        estado.textContent = visibles ? "" : "Todavía no hay prendas en esta selección.";
      });
    }
    return seccion;
  }

  contenedor.replaceChildren(...marcas.map(coleccion));
})();

