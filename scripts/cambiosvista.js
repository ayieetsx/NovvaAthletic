    (() => {
      const marcas = document.getElementById("marcas");
      const portada = document.querySelector(".bienvenida-novva");
      const volver = document.querySelector(".volver-marcas");
      const galeria = document.getElementById("gallery");
      const secciones = galeria.querySelectorAll(".coleccion-marca");
      const enlaces = Array.from(marcas.querySelectorAll("a.marca"));
      const tituloInicio = document.title;
      let ultimoBoton;

      function mostrarVista() {
        
        const ruta = location.hash.replace(/^#coleccion-/, "#/marcas/");
        const boton = enlaces.find(enlace => enlace.hash === ruta);
        const seccion = boton && document.getElementById("coleccion-" + ruta.slice("#/marcas/".length));
        const enColeccion = Boolean(seccion);

        portada.hidden = marcas.hidden = enColeccion;
        volver.hidden = galeria.hidden = !enColeccion;
        for (const coleccion of secciones) {
          coleccion.hidden = coleccion !== seccion;
        }

        if (enColeccion) {
          ultimoBoton = boton;
          const titulo = seccion.querySelector("h2");
          document.title = titulo.textContent + " · " + tituloInicio;
          titulo.tabIndex = -1;
          titulo.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: "instant" });
        } else {
          document.title = tituloInicio;
          if (ultimoBoton) {
            ultimoBoton.focus({ preventScroll: true });
            ultimoBoton.scrollIntoView({ block: "center", behavior: "instant" });
            ultimoBoton = null;
          }
        }
      }

      window.addEventListener("hashchange", mostrarVista);
      mostrarVista();
    })();