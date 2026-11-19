const gallery = document.getElementById("gallery");
document.getElementById("shuffleBtn").addEventListener("click", () => {
  const cards = Array.from(gallery.children);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  cards.forEach(card => gallery.appendChild(card));
});