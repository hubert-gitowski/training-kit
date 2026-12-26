(function () {
  var button = document.getElementById("back-to-top");

  if (!button) {
    return;
  }

  function updateButton() {
    button.classList.toggle("is-visible", window.scrollY > 300);
  }

  button.addEventListener("click", function () {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", updateButton, { passive: true });
  updateButton();
})();
