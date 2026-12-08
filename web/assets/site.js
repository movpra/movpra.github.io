(function () {
  var button = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (button && nav) {
    button.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var banner = document.querySelector(".cookie");
  if (!banner) return;
  var key = "movpra-cookie-choice";
  try {
    if (window.localStorage.getItem(key)) banner.hidden = true;
  } catch (err) {
    /* keep the banner visible if storage is blocked */
  }
  banner.querySelectorAll("[data-cookie]").forEach(function (item) {
    item.addEventListener("click", function () {
      try {
        window.localStorage.setItem(key, item.getAttribute("data-cookie"));
      } catch (err) {
        /* choice is still applied for this view */
      }
      banner.hidden = true;
    });
  });
})();
