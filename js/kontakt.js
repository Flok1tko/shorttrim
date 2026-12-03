const form = document.getElementById("kontakt-form");
const fehlerbox = document.getElementById("fehler");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fehler = [];

  if (!document.getElementById("name").value.trim()) fehler.push(["name", "Bitte geben Sie Ihren Namen ein."]);
  const email = document.getElementById("email").value.trim();
  if (!email.includes("@") || !email.includes(".")) fehler.push(["email", "Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. name@salon.at."]);
  if (!document.getElementById("nachricht").value.trim()) fehler.push(["nachricht", "Bitte schreiben Sie eine Nachricht."]);

  form.querySelectorAll("input, textarea").forEach((f) => f.removeAttribute("aria-invalid"));
  fehler.forEach(([id]) => document.getElementById(id).setAttribute("aria-invalid", "true"));

  if (fehler.length > 0) {
    fehlerbox.innerHTML = "<p><strong>Bitte korrigieren Sie:</strong></p><ul>" +
      fehler.map(([id, text]) => `<li><a href="#${id}">${text}</a></li>`).join("") + "</ul>";
    fehlerbox.hidden = false;
    fehlerbox.focus();
    return;
  }

  form.hidden = true;
  const danke = document.getElementById("danke");
  danke.hidden = false;
  danke.querySelector("h2").focus();
});