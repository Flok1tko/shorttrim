(() => {
const banner = document.getElementById("cookie-banner");
const gespeichert = localStorage.getItem("cookie-wahl");

function analyseLaden() {
  console.log("[Analyse-Mock] Seitenaufruf erfasst (simuliert, keine Daten übertragen):", location.pathname);
}

function speichern(wahl) {
  localStorage.setItem("cookie-wahl", wahl);
  banner.hidden = true;
  if (wahl === "alle") analyseLaden();
  document.getElementById("main").focus();
}

if (!gespeichert) {
  banner.hidden = false;
} else if (gespeichert === "alle") {
  analyseLaden();
}

document.getElementById("cookie-alle").addEventListener("click", () => speichern("alle"));
document.getElementById("cookie-notwendig").addEventListener("click", () => speichern("notwendig"));

document.getElementById("cookie-oeffnen").addEventListener("click", () => {
  banner.hidden = false;
  document.getElementById("cookie-titel").focus();
});
})();