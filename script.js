(function () {
  const c = window.VOLTEASE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  $("year").textContent = new Date().getFullYear();
  $("version").textContent = c.version || "Coming soon";
  $("updateTitle").textContent = c.releaseTitle || "Latest update";
  $("updateText").textContent = c.releaseNotes || "";
  $("updateDate").textContent = c.releaseDate || "";
  const email = c.supportEmail || "";
  $("supportEmail").href = "mailto:" + email;
  if (email && email !== "support@voltease.in") $("supportEmail").textContent = "Contact support · " + email + " ↗";
  function enableDownload() {
    const link = $("downloadLink");
    link.href = c.apkUrl;
    link.setAttribute("download", "VOLTEASE.apk");
    link.removeAttribute("aria-disabled");
    link.innerHTML = 'Download VOLTEASE APK <span>↓</span>';
    const v = c.version && c.version !== "Coming soon" ? c.version : "Latest";
    $("version").textContent = v;
    $("downloadNote").textContent = "Android APK · " + v;
    $("updateTitle").textContent = "VOLTEASE for Android is here";
    $("updateText").textContent = "Download the app and follow the install steps above.";
    $("updateDate").textContent = "";
  }
  // A link on this site is enabled only once the file is really uploaded.
  if (c.apkUrl && /^https:/.test(c.apkUrl)) enableDownload();
  else if (c.apkUrl) fetch(c.apkUrl, { method: "HEAD", cache: "no-store" })
    .then((r) => { if (r.ok && !(r.headers.get("content-type") || "").includes("text/html")) enableDownload(); })
    .catch(() => {});
})();