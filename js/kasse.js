const warenkorb = JSON.parse(localStorage.getItem("warenkorb") || "[]");
const zusammenfassung = document.getElementById("zusammenfassung");
const form = document.getElementById("kasse-form");
const fehlerbox = document.getElementById("fehler");


if (warenkorb.length === 0) {
  zusammenfassung.innerHTML = '<p>Ihr Warenkorb ist leer. <a href="shop.html">Zum Shop</a></p>';
  form.hidden = true;
} else {
  let netto = 0;
  let html = "<ul>";
  warenkorb.forEach((a) => { netto += a.preis; html += `<li>${a.name} – ${a.preis} €</li>`; });
  html += `</ul><p><strong>Gesamt: ${(netto * 1.2).toFixed(2)} €</strong> (inkl. 20 % USt.)</p>`;
  zusammenfassung.innerHTML = html;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fehler = [];

  if (!document.getElementById("name").value.trim()) fehler.push(["name", "Bitte geben Sie Ihren Namen ein."]);
  if (!document.getElementById("salon").value.trim()) fehler.push(["salon", "Bitte geben Sie den Namen Ihres Salons ein."]);
  const email = document.getElementById("email").value.trim();
  if (!email.includes("@") || !email.includes(".")) fehler.push(["email", "Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. name@salon.at."]);
  if (!form.querySelector('input[name="zahlung"]:checked')) fehler.push(["", "Bitte wählen Sie eine Zahlungsart."]);
  if (!document.getElementById("agb").checked) fehler.push(["agb", "Bitte akzeptieren Sie die Lizenzbedingungen."]);

  // Fehlerfelder markieren
  form.querySelectorAll("input").forEach((f) => f.removeAttribute("aria-invalid"));
  fehler.forEach(([id]) => { if (id) document.getElementById(id).setAttribute("aria-invalid", "true"); });

  if (fehler.length > 0) {
    fehlerbox.innerHTML = "<p><strong>Bitte korrigieren Sie:</strong></p><ul>" +
      fehler.map(([id, text]) => `<li>${id ? `<a href="#${id}">${text}</a>` : text}</li>`).join("") + "</ul>";
    fehlerbox.hidden = false;
    fehlerbox.focus();
    return;
  }

  localStorage.removeItem("warenkorb");
  form.hidden = true;
  zusammenfassung.hidden = true;
  const danke = document.getElementById("danke");
  danke.hidden = false;
  danke.querySelector("h2").focus();
});
