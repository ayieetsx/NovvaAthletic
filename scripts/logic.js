// Cambia aqui los destinos de los botones del pie de pagina.
const ENLACES_PIE = {
  instagram: "https://www.instagram.com/",
  otro: ""
};

for (const boton of document.querySelectorAll(".pie-redes [data-red]")) {
  const destino = ENLACES_PIE[boton.dataset.red]?.trim();
  if (destino) {
    boton.href = destino;
  } else {
    boton.setAttribute("aria-hidden", "true");
  }
}

const gallery = document.getElementById("gallery");
const duratioN = 500;

document.getElementById("shuffleBtn")?.addEventListener("click", () => {
  const cards = Array.from(gallery.children);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  cards.forEach(card => gallery.appendChild(card));
});

// animaciones bien perras (cambios a evaluar)

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate(
        [
          { opacity:0, transform: "translateY(24px)"},
          { opacity:1, transform: "translateY(0)"}
        ],
        { duration: duratioN, easing: "ease-out"}
      );
      observer.unobserve(entry.target);


    }
  }, { threshold: 0.1 });

  document.querySelectorAll(".marca").forEach((marca) => {
    observer.observe(marca);
  });
}

// funcionamiento de la logica del toolbar

const head = document.querySelector("header.portada");
function fondoBarra() {
  const distance = Math.max(0, window.scrollY);
  const progress = Math.min(distance / 240,1);
  head.style.setProperty("--opacidad-barra", 0.8 * (1 - progress));
}

fondoBarra();
window.addEventListener("scroll",
  fondoBarra, {passive: true}
);