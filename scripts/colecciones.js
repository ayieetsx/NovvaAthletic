const catalogoNovva = new Map();
const monedaNovva = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

(() => {
  "use strict";

  

  function variantesDe(prenda) {
    const variantes = prenda.variantes || [];
    return variantes.map((item, indice) => {
      const foto = item.foto || prenda.foto;
      const nombre = item.nombre || item.color || "Modelo " + (indice + 1);
      const mismaFoto = variantes.filter(otra => (otra.foto || prenda.foto) === foto);
      const id = item.id || (mismaFoto.length > 1 ? JSON.stringify([foto, nombre, indice]) : foto);
      return { ...item, foto, nombre, id };
    });
  }

  const marcas = [
    { id: "breath", nombre: "Breath Divinity" },
    { id: "youngla", nombre: "YoungLA" },
    { id: "gymshark", nombre: "Gymshark" },
    { id: "CivilRegime", nombre: "Civil Regime" },
    { id: "lulu", nombre: "Lululemon" },
    { id: "aloyoga", nombre: "AloYoga" },
    { id: "dfyne", nombre: "DFYNE" },
    { id: "nike", nombre: "Nike" }
  ];

  
  
  // listado de todos las prendas
  const prendas = [
    // Comienzo marca BreathDivinity ///////////////////////////////////////////////////////////////////

    // { Hoodies }

    // Cada variante admite foto, fotoTrasera, nombre, tallas, precio y disponible.

    {
      marca: "breath",
      nombre: "Sudadera Negra Rojo",
      genero: "hombre",
      foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg",
      precio: null, // Importe en pesos mexicanos, cuando esté confirmado
      variantes: [
        {
          precio: 350,
          nombre: "Negro con rojo", tallas: ["S", "M", "L"],
          foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg"
        }
      ]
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
      genero: "hombre",
      foto: "Images/BreathDivinity/SudaderaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaBlancaAtras.jpg",
    },



    // { Pants }

    {
      marca: "breath",
      nombre: "Pantalon Bordado Neon",
      genero: "hombre",
      foto: "Images/BreathDivinity/PantalonBordadoNeon.jpg",

    },

    {
      marca: "breath",
      nombre: "Pantalon negro bordado blanco",
      genero: "hombre",
      foto: "Images/BreathDivinity/PantalonNegroBordadoBlanco.jpg",

      precio: null
    },

    {
      marca: "breath",
      nombre: "Pantalon Con Imagen",
      genero: "hombre",
      foto: "Images/BreathDivinity/PantsNegroConImagen.jpg",
    },

    // { Camisas }

    {
      marca: "breath",
      nombre: "Camisa Blanca",
      genero: "hombre",
      foto: "Images/BreathDivinity/CamisaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/CamisaBlancaAtras.jpg"
    },

    {
      marca: "breath",
      nombre: "Playera verde olivo",
      genero: "hombre",
      foto: "Images/BreathDivinity/CamisaVerde.jpg"
    },
    // fin Marca BreathDivinity



    // Comienzo Marca GymShark /////////////////////////////////////////////////////////////////////////////
    {
      marca: "gymshark",
      nombre: "Playera Gris",
      genero: "hombre",
      foto: "Images/GymShark/Playera.jpg",
    },

    {
      marca: "gymshark",
      nombre: "Chamarra entallada con capucha",
      genero: "mujer",
      foto: "Images/GymShark/Chamarra1.jpg"
    },
    {
      marca: "gymshark",
      nombre: "Conjunto de top y short fruncidos",
      genero: "mujer",
      foto: "Images/GymShark/ConjuntoDeportivo.jpg"
    },
    {
      marca: "gymshark",
      nombre: "Conjunto negro de sudadera y pants",
      genero: "mujer",
      foto: "Images/GymShark/ConjuntoPantsSudadera.jpg"
    },
    {
      marca: "gymshark",
      nombre: "Conjunto rosa de sudadera y pants",
      genero: "mujer",
      foto: "Images/GymShark/ConjuntoPantsSudaderaRosa.jpg"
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
      genero: "hombre",
      foto: "Images/YoungLA/CamisaNegraLA.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Manga Larga Batman",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaMangaLargaBatman.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Batman",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaBatman.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Blanca",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaBlancaNegra.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera negra de entrenamiento",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaNegraSLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera negra con estampado espartano",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaSpartana.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera blanca de Superman",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaSupermanBlanca.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera deslavada con logo YoungLA",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaYoungLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera sin mangas de Superman",
      genero: "hombre",
      foto: "Images/YoungLA/Roja Superman.jpg"
    },
    {
      marca: "youngla",
      nombre: "Chamarra rosa con capucha",
      genero: "mujer",
      foto: "Images/YoungLA/Chamarra.jpg"
    },
    {
      marca: "youngla",
      nombre: "Chamarra blanca con capucha",
      genero: "mujer",
      foto: "Images/YoungLA/Chamarra2.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants azules con franjas blancas",
      genero: "hombre",
      foto: "Images/YoungLA/PantsAzules.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants claros con estampado",
      genero: "hombre",
      foto: "Images/YoungLA/PantsBordadoLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants negros con franjas blancas",
      genero: "hombre",
      foto: "Images/YoungLA/PantsLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants negros de Nezuko",
      genero: "hombre",
      foto: "Images/YoungLA/PantsNezuko.jpg"
    },
    {
      marca: "youngla",
      nombre: "Sudadera negra de Baki",
      genero: "hombre",
      foto: "Images/YoungLA/SudaderaBaki.jpg",
      fotoTrasera: "Images/YoungLA/SudaderaBakiTrasera.jpg"
    },
    //fin marca YoungLA

    // Comienzo Marca Civil Regime /////////////////////////////////////////////////////////////////////////////
    {
      marca: "CivilRegime",
      nombre: "Esponja Color Negra",
      genero: "hombre",
      foto: "Images/CivilRegime/EsponjaNegra.jpg"
    },
    {
      marca: "CivilRegime",
      nombre: "Playera negra de Trunks",
      genero: "hombre",
      foto: "Images/CivilRegime/Trunks.jpg"
    },
    {
      marca: "CivilRegime",
      nombre: "Playera de Las Chicas Superpoderosas",
      genero: "hombre",
      foto: "Images/CivilRegime/Superpoderosas 1.jpg",
      fotoTrasera: "Images/CivilRegime/Superpoderosas 2.jpg"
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
      foto: "Images/AloYoga/ChamarraRosa.jpg"
    },

    
    {
      marca: "aloyoga",
      nombre: "Conjunto Azul Marino",
      genero: "mujer",
      foto: "Images/AloYoga/Conjunto1.jpg"
    },

    
    {
      marca: "aloyoga",
      nombre: "Conjunto Gris",
      genero: "mujer",
      foto: "Images/AloYoga/Conjunto2.jpg"
    },

    
    {
      marca: "aloyoga",
      nombre: "Conjunto Celeste",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoCeleste.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Azul",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoCeleste1.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Crema",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoCrema.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Azul Marino 2",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoMarino.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Negro",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoNegro.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Negro 2",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoNegro2.jpg"
    },
    
    {
      marca: "aloyoga",
      nombre: "Conjunto Rosa",
      genero: "mujer",
      foto: "Images/AloYoga/ConjuntoRosa.jpg"
    },


    // fin marca AloYoga
    // lululemon
    {
      marca: "lulu",
      nombre: "Chamarra con capucha en azul y negro",
      genero: "mujer",
      foto: "Images/lululemon/chamarra1.jpg"
    },
    {
      marca: "lulu",
      nombre: "Chamarra con cierre en crema y azul grisáceo",
      genero: "mujer",
      foto: "Images/lululemon/chamarra2.jpg"
    },
    {
      marca: "lulu",
      nombre: "Chamarra negra con cierre",
      genero: "mujer",
      foto: "Images/lululemon/Chamarra3.jpg"
    },
    {
      marca: "lulu",
      nombre: "Conjunto de top y short color ciruela",
      genero: "mujer",
      foto: "Images/lululemon/Conjunto1.jpg"
    },
    {
      marca: "lulu",
      nombre: "Conjunto de top y short celeste",
      genero: "mujer",
      foto: "Images/lululemon/Conjunto2.jpg"
    },

    // Dfyne
    {
      marca: "dfyne",
      nombre: "Chamarra verde olivo con cierre",
      genero: "mujer",
      foto: "Images/Dfyne/ChamarraVerde.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto color arena con ribetes claros",
      genero: "mujer",
      foto: "Images/Dfyne/Conjunto Creama.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto azul de top y leggings",
      genero: "mujer",
      foto: "Images/Dfyne/ConjuntoAzul.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto blanco de top y leggings",
      genero: "mujer",
      foto: "Images/Dfyne/ConjuntoBlanco.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto de tirantes en varios colores",
      genero: "mujer",
      foto: "Images/Dfyne/ConjuntoDfyne.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto rosa y fucsia",
      genero: "mujer",
      foto: "Images/Dfyne/ConjuntoRosa.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto gris de chamarra y leggings",
      genero: "mujer",
      foto: "Images/Dfyne/Conjuntogris.jpg"
    },
    {
      marca: "dfyne",
      nombre: "Conjunto de top crema y leggings beige",
      genero: "mujer",
      foto: "Images/Dfyne/CremaCremaSuave.jpg"
    },

    // Nike
    {
      marca: "nike",
      nombre: "Conjunto azul marino con franjas celestes",
      genero: "mujer",
      foto: "Images/Nike/ConjuntoAzul.jpg"
    },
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
    card.dataset.idPrenda = prenda.foto; // clave que ya usan las listas guardadas!!
    const abrir = crear("button", "prenda-foto");
    abrir.type = "button";
    abrir.setAttribute("aria-label", "Ver detalles de " + prenda.nombre);
    abrir.setAttribute("aria-haspopup", "dialog");
    const imagen = crear("img");
    imagen.src = prenda.foto;
    imagen.alt = prenda.nombre;
    imagen.loading = "lazy";
    abrir.append(imagen);

    // la cara delantera sigue debajo hasta que termina de cargar la trasera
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
    pie.append(nombre);
    card.append(abrir, pie);

    function mostrar(visible) {
      card.classList.toggle("seleccionada", visible);
      if (trasera) {
        if (visible && !trasera.hasAttribute("src")) trasera.src = prenda.fotoTrasera;
        trasera.setAttribute("aria-hidden", String(!visible));
      }
    }

    card.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") mostrar(true);
    });
    card.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse" && !abrir.matches(":focus-visible")) mostrar(false);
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
      catalogoNovva.set(prenda.foto, { ...prenda, variantes: variantesDe(prenda), marcaNombre: marca.nombre });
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

