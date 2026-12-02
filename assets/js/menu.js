/*
  Phone and tablet menu (below 960px). The only script on the site.
  Without JavaScript the full menu is shown and there is no button.
  With it, a "Menu" button is added that shows and hides the list (a disclosure, not a dialog):
  Enter or Space toggles it; Escape closes it and returns focus to the button.
*/
(function () {
  "use strict";
  function init() {
    var nav = document.querySelector(".site-nav");
    var list = document.getElementById("main-menu");
    if (!nav || !list) { return; }

    var button = document.createElement("button");
    button.type = "button";
    button.className = "menu-button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "main-menu");
    button.innerHTML =
      '<span class="menu-button-label">Menu</span>' +
      '<svg class="icon-open" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2"/></svg>' +
      '<svg class="icon-close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

    function setOpen(open) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      list.classList.toggle("is-open", open);
      list.hidden = !open;
    }

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });

    list.parentNode.insertBefore(button, list);
    setOpen(false);
    window.labMenuReady = true;
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
