(function () {
  var el = document.getElementById("site-footer");
  if (!el) return;
  fetch("/partials/footer.html")
    .then(function (res) {
      return res.ok ? res.text() : Promise.reject();
    })
    .then(function (html) {
      el.innerHTML = html;
    })
    .catch(function () {
      el.innerHTML =
        '<div class="wrap"><p>GtYourGuideCoupons.us is an independent coupon and deals guide, not affiliated with GetYourGuide. <a href="/disclaimer/">Full disclaimer</a>.</p></div>';
    });
})();
