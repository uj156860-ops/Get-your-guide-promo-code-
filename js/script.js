(function () {
  var modal = document.getElementById("offer-modal");
  if (!modal) return; // this page has no offer cards/modal (e.g. subpages) — nothing to do

  var titleEl = document.getElementById("modal-title");
  var statusEl = document.getElementById("modal-status");
  var discountEl = document.getElementById("modal-discount");
  var codeRow = document.getElementById("modal-code-row");
  var codeEl = document.getElementById("modal-code");
  var copyBtn = document.getElementById("modal-copy");
  var howtoEl = document.getElementById("modal-howto");
  var restrictionsEl = document.getElementById("modal-restrictions");
  var linkEl = document.getElementById("modal-link");
  var closeBtn = document.getElementById("modal-close");
  var lastTrigger = null;

  function openModal(btn) {
    lastTrigger = btn;
    titleEl.textContent = btn.dataset.title || "";
    statusEl.textContent = btn.dataset.status || "";
    discountEl.textContent = btn.dataset.discount || "";
    howtoEl.textContent = btn.dataset.howto || "";
    restrictionsEl.textContent = btn.dataset.restrictions || "";
    linkEl.href = btn.dataset.link || "https://www.getyourguide.com/";

    var code = btn.dataset.code || "";
    if (code) {
      codeEl.textContent = code;
      codeRow.hidden = false;
    } else {
      codeRow.hidden = true;
    }

    modal.hidden = false;
    closeBtn.focus();
    document.addEventListener("keydown", onKeydown);
  }

  function closeModal() {
    modal.hidden = true;
    document.removeEventListener("keydown", onKeydown);
    if (lastTrigger) lastTrigger.focus();
  }

  function onKeydown(e) {
    if (e.key === "Escape") closeModal();
  }

  document.querySelectorAll(".btn-cta").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn);
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  copyBtn.addEventListener("click", function () {
    var text = codeEl.textContent;
    if (!text) return;

    function showCopied() {
      var original = copyBtn.getAttribute("data-original-label") || copyBtn.textContent;
      copyBtn.setAttribute("data-original-label", original);
      copyBtn.textContent = "Copied";
      copyBtn.disabled = true;
      setTimeout(function () {
        copyBtn.textContent = original;
        copyBtn.disabled = false;
      }, 2000);
    }

    function legacyCopy() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
      } catch (e) {
        /* no-op: nothing more we can do */
      }
      document.body.removeChild(ta);
      showCopied();
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(showCopied).catch(legacyCopy);
    } else {
      legacyCopy();
    }
  });
})();
