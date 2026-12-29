// Korea Insider Note — small progressive enhancements (no dependencies)
(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
      } catch (e) {
        reject(e);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-copy]");
    if (!btn) return;
    var value = btn.getAttribute("data-copy");
    if (!value) return;
    if (!btn.dataset.copyLabel) btn.dataset.copyLabel = btn.textContent;
    var copiedLabel = btn.getAttribute("data-copied") || "Copied";
    var failLabel = btn.getAttribute("data-copy-fail") || "Press & hold";
    copyText(value).then(function () {
      btn.textContent = copiedLabel;
      btn.classList.add("copied");
      window.setTimeout(function () {
        btn.textContent = btn.dataset.copyLabel;
        btn.classList.remove("copied");
      }, 1400);
    }).catch(function () {
      btn.textContent = failLabel;
      window.setTimeout(function () { btn.textContent = btn.dataset.copyLabel; }, 1400);
    });
  });

  // Auto-set reading time if a [data-article] element exists and lacks a value
  var article = document.querySelector("[data-article]");
  var rt = document.querySelector("[data-reading-time]");
  if (article && rt) {
    var words = (article.innerText || "").trim().split(/\s+/).length;
    rt.textContent = Math.max(1, Math.round(words / 220)) + " min read";
  }
})();
