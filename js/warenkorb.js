let warenkorb = JSON.parse(localStorage.getItem("warenkorb") || "[]");

const bereich = document.getElementById("warenkorb");
const status = document.getElementById("status");

function speichern() {
  localStorage.setItem("warenkorb", JSON.stringify(warenkorb));
  anzeigen();
}

function anzeigen() {
  if (warenkorb.length === 0) {
    bereich.innerHTML = "<p>Ihr Warenkorb ist leer.</p>";
    return;
  }

  let netto = 0;
  let html = "<ul>";
  warenkorb.forEach((artikel, i) => {
    netto += artikel.preis;
    html += `<li>${artikel.name} – ${artikel.preis} €
      <button class="btn-klein" data-index="${i}">Entfernen<span class="visually-hidden">: ${artikel.name}</span></button></li>`;
  });
  html += "</ul>";

  const ust = netto * 0.2;
  html += `<p>Netto: ${netto.toFixed(2)} €<br>
           zzgl. 20 % USt.: ${ust.toFixed(2)} €<br>
           <strong>Gesamt: ${(netto + ust).toFixed(2)} €</strong></p>`;
  html += `<p><a class="btn" href="kasse.html">Zur Kasse</a></p>`;

  bereich.innerHTML = html;
}

document.querySelectorAll("button[data-name]").forEach((knopf) => {
  knopf.addEventListener("click", () => {
    const name = knopf.dataset.name;
    warenkorb.push({ name: name, preis: Number(knopf.dataset.preis) });
    speichern();
    status.textContent = name + " wurde in den Warenkorb gelegt.";
  });
});

bereich.addEventListener("click", (e) => {
  const knopf = e.target.closest("button[data-index]");
  if (!knopf) return;
  const entfernt = warenkorb.splice(Number(knopf.dataset.index), 1)[0];
  speichern();
  status.textContent = entfernt.name + " wurde entfernt.";
  document.getElementById("warenkorb-titel").focus();
});

anzeigen();