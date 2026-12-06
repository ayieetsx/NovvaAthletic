    (() => {
      const marcas = document.getElementById("marcas");
      const portada = document.querySelector(".bienvenida-novva");
      const volver = document.querySelector(".volver-marcas");
      const enlaceAccesorios = document.querySelector(".pestana-accesorios");
      const accesorios = document.getElementById("vista-accesorios");
      const galeria = document.getElementById("gallery");
      const secciones = galeria.querySelectorAll(".coleccion-marca");
      const enlaces = Array.from(marcas.querySelectorAll("a.marca"));
      const tituloInicio = document.title;
      let ultimoBoton;

      const banners = portada.querySelector(".bienvenida-banners");
      // Al mostrar la portada, los banners vuelven a arrancar y el fondo ya lleva tiempo animado.
      banners.addEventListener("animationstart", evento => {
        if (evento.animationName !== "novva-barrido" || evento.target !== banners.firstElementChild) return;
        const fondo = document.getAnimations().find(animacion => animacion.animationName === "novva-color-fondo");
        if (fondo?.startTime == null) return;
        for (const animacion of banners.getAnimations({ subtree: true })) {
          if (animacion.animationName === "novva-barrido") animacion.startTime = fondo.startTime;
        }
      });

      function mostrarVista() {
        
        const ruta = location.hash.replace(/^#coleccion-/, "#/marcas/");
        const enAccesorios = ruta === enlaceAccesorios.hash;
        const boton = enAccesorios ? enlaceAccesorios : enlaces.find(enlace => enlace.hash === ruta);
        const seccion = enAccesorios ? accesorios
          : boton && document.getElementById("coleccion-" + ruta.slice("#/marcas/".length));
        const enApartado = Boolean(seccion);

        portada.hidden = marcas.hidden = enApartado;
        volver.hidden = !enApartado;
        galeria.hidden = !enApartado || enAccesorios;
        accesorios.hidden = !enAccesorios;
        if (enAccesorios) enlaceAccesorios.setAttribute("aria-current", "page");
        else enlaceAccesorios.removeAttribute("aria-current");
        for (const coleccion of secciones) {
          coleccion.hidden = coleccion !== seccion;
        }

        if (enApartado) {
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