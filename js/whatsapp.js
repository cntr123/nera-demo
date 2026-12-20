/* WhatsApp links. The number lives only in config.js > contact > whatsapp. */
App.whatsapp = (() => {
  const { site, $, t } = App;
  const number = site.contact.whatsapp;

  // A real number is 8 to 15 digits. "994XXXXXXXXX" is not, so the demo preview is shown.
  const isReady = /^\d{8,15}$/.test(number);

  const link = (message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  function showDemo(message) {
    $("#demo-message").textContent = message;
    $("#demo").showModal();
  }

  // Opens the chat in a new tab. Returns the link, or null in demo state.
  function open(message) {
    if (!isReady) {
      showDemo(message);
      return null;
    }
    const url = link(message);
    window.open(url, "_blank", "noopener");
    return url;
  }

  // Every element marked data-whatsapp becomes a general "ask a question" link.
  function bindLinks() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-whatsapp]");
      if (!trigger || isReady) return;
      event.preventDefault();
      showDemo(t("whatsapp.general"));
    });
  }

  function updateLinks() {
    App.$$("[data-whatsapp]").forEach((anchor) => {
      anchor.href = isReady ? link(t("whatsapp.general")) : "#booking";
      if (isReady) {
        anchor.target = "_blank";
        anchor.rel = "noopener";
      }
    });
  }

  return { isReady, open, bindLinks, updateLinks };
})();
