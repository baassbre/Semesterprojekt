document.addEventListener("DOMContentLoaded", () => {
  const inkjet = document.getElementById("inkjet");

  function updateInkjet() {
    // Aktuelle Scrolldistanz vom oberen Rand
    // Zwei Varianten, je nach Browser, damit es auch in alten funktioniert
    const scrollY = window.scrollY || window.pageYOffset;

    // * 0.6 ist etwas gebastelt, damit die Animation schneller von rechts nach links geht
    // kleinerer Wert = schnellere Animation, grösserer Wert = langsamere Animation
    const maxScroll = window.innerHeight * 0.08;

    // Fortschritt vom Scrollen zwischen 0% und 100% der ersten Viewport-Höhe
    const progress = Math.min(scrollY / maxScroll);

    // Maximale Verschiebung nach links eine Viewport-Höhe
    const maxShift = window.innerWidth;

    // Verschiebung in Pixel berechnen anhand des Scroll-Fortschritts
    // Startwert ist 0 (ganz links), Endwert ist maxShift (ganz rechts, ausserhalb des Bildschirms)
    const x = 0 - maxShift * progress;

    inkjet.setAttribute("transform", `translate(${x},0)`);
  }

  // Damit die Animation bei Scrollen und Fenstergrösse anpassen funktioniert
  window.addEventListener("scroll", updateInkjet);
  window.addEventListener("resize", updateInkjet);
  updateInkjet();
});
