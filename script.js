document.addEventListener("DOMContentLoaded", function () {
  var buttons = document.querySelectorAll(".btn");
  buttons.forEach(function (btn) {
    btn.addEventListener("mouseenter", function () {
      btn.style.transform = "translateY(-1px)";
    });
    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "";
    });
    btn.addEventListener("click", function () {
      btn.style.transform = "scale(0.98)";
      setTimeout(function () {
        btn.style.transform = "";
      }, 120);
    });
  });
  var fades = document.querySelectorAll(".img-fade");
  fades.forEach(function (img) {
    if (img.complete) {
      img.classList.add("loaded");
      return;
    }
    img.addEventListener("load", function () {
      img.classList.add("loaded");
    });
  });
});
