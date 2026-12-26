(function () {
  if ("serviceWorker" in navigator) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(console.warn));
  }
  const btn = document.getElementById("installApp");
  let prompt = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); prompt = e; btn.hidden = false; });
  btn.addEventListener("click", async () => {
    if (!prompt) return;
    btn.hidden = true;
    await prompt.prompt();
    prompt = null;
  });
  addEventListener("appinstalled", () => { btn.hidden = true; });
})();
