const form = document.querySelector("#feedback");
if (form) {
  const message = form.querySelector("textarea");
  const topic = form.querySelector("select");
  const fallback = form.querySelector("[role=status]");
  message.addEventListener("input", () => {
    message.setCustomValidity("");
    fallback.hidden = true;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = message.value.trim();
    if (!text) {
      message.setCustomValidity(message.dataset.empty);
      message.reportValidity();
      return;
    }

    const subject = encodeURIComponent("Alpenglow — " + topic.value);
    const body = encodeURIComponent(text.replace(/\r?\n/g, "\r\n"));
    fallback.hidden = false;
    window.location.href = form.action + "?subject=" + subject + "&body=" + body;
  });
  form.hidden = false;
}
