/* Touch swipe for shop cards. Dots are decorative (not buttons) so each card
   stays a single link. A tap with little movement follows the link. */
(function () {
  var THRESHOLD = 36;

  function shots(art) {
    return Array.prototype.slice.call(art.querySelectorAll(".shop-shot"));
  }

  function show(art, index) {
    var images = shots(art);
    var dots = art.querySelectorAll(".shop-dots i");
    if (!images.length) return;
    var i = (index + images.length) % images.length;
    images.forEach(function (img, n) {
      img.classList.toggle("is-active", n === i);
    });
    dots.forEach(function (dot, n) {
      dot.classList.toggle("is-active", n === i);
    });
    art.setAttribute("data-index", String(i));
  }

  function current(art) {
    var images = shots(art);
    var i = images.findIndex(function (img) { return img.classList.contains("is-active"); });
    return i < 0 ? 0 : i;
  }

  document.querySelectorAll(".shop-card").forEach(function (card) {
    var art = card.querySelector(".shop-art");
    if (!art || shots(art).length < 2) return;

    var startX = 0;
    var startY = 0;
    var tracking = false;
    var swiped = false;

    card.addEventListener("touchstart", function (e) {
      if (e.changedTouches.length !== 1) return;
      tracking = true;
      swiped = false;
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });

    card.addEventListener("touchmove", function (e) {
      if (!tracking || e.changedTouches.length !== 1) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
        // Horizontal swipe in progress; don't treat this as a click later.
        swiped = true;
      }
    }, { passive: true });

    card.addEventListener("touchend", function (e) {
      if (!tracking) return;
      tracking = false;
      if (!swiped) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) >= THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        show(art, current(art) + (dx < 0 ? 1 : -1));
        card.classList.add("is-manual");
      }
    }, { passive: true });

    card.addEventListener("click", function (e) {
      if (!swiped) return;
      e.preventDefault();
      swiped = false;
    });
  });
})();
