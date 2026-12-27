(function () {
  var mq = window.matchMedia("(max-width: 768px)");

  function isMobile() {
    return mq.matches;
  }

  function hideAutoMessages() {
    if (!isMobile()) return;
    var bubbles = document.getElementById("chatbase-message-bubbles");
    if (bubbles) bubbles.style.setProperty("display", "none", "important");
  }

  if (!isMobile()) return;

  hideAutoMessages();

  if (typeof MutationObserver === "function") {
    var observer = new MutationObserver(hideAutoMessages);
    var start = function () {
      if (!document.body) return;
      observer.observe(document.body, { childList: true, subtree: true });
      hideAutoMessages();
    };
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start);
  } else {
    document.addEventListener("DOMContentLoaded", hideAutoMessages);
    window.addEventListener("load", hideAutoMessages);
  }

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", function () {
      if (isMobile()) hideAutoMessages();
    });
  }
})();
