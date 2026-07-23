(function () {
  var el = document.getElementById("site-header-inject");
  if (!el) return;
  fetch("/partials/header.html")
    .then(function (res) {
      return res.ok ? res.text() : Promise.reject();
    })
    .then(function (html) {
      el.innerHTML = html;
    })
    .catch(function () {
      el.innerHTML =
        '<div class="wrap header-row"><a href="/" class="logo">GetYourGuide <span>Promo Code</span></a><nav aria-label="Primary"><a href="/">Home</a><a href="/#offers">Offers</a><a href="/disclaimer/">Disclaimer</a></nav></div>';
    });
})();
