(function () {
  var mq = window.matchMedia("(max-width: 768px)");

  function isMobile() {
    return mq.matches;
  }

  function closeChat() {
    if (!isMobile()) return;
    try {
      if (window.chatbase && typeof window.chatbase.close === "function") {
        window.chatbase.close();
      } else if (typeof window.chatbase === "function") {
        window.chatbase("close");
      }
    } catch (e) {}
  }

  function hideAutoMessages() {
    if (!isMobile()) return;
    var bubbles = document.getElementById("chatbase-message-bubbles");
    if (bubbles) bubbles.style.setProperty("display", "none", "important");
  }

  function applyMobileChatRules() {
    closeChat();
    hideAutoMessages();
  }

  if (!isMobile()) return;

  document.documentElement.classList.add("nge-mobile-chat");

  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    applyMobileChatRules();
    if (tries >= 30) clearInterval(timer);
  }, 400);

  window.addEventListener("load", applyMobileChatRules);
  document.addEventListener("DOMContentLoaded", applyMobileChatRules);

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", function () {
      if (isMobile()) applyMobileChatRules();
    });
  }
})();
