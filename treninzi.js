const lista = document.querySelector("#lista-treninga");
console.log(lista);
const brojac = document.querySelector("#brojac")

function prikaziTreninge(niz) {
    lista.innerHTML = "";

    niz.forEach((t) => {
        lista.innerHTML += `
        <article class="kartica" data-kategorija="joga" data-id="${t.id}">
          <span class="oznaka">${t.kategorija}</span>
          <h3>${t.naziv}</h3>
          <ul class="detalji">
            <li>${t.dan}, ${t.vreme}</li>
            <li>Trener: ${t.trener}</li>
            <li>Trajanje: ${t.trajanje}</li>
          </ul>
          <div class="kartica-dno">
            <span class="cena">${t.cena} din</span>
            <span class="mesta">${t.mesta} mesta</span>
          </div>
          <a href="rezervacija.html" class="dugme">Rezerviši</a>
        </article>`
    });

    brojac.textContent = `Prikazano ${niz.length} od ${treninzi.length} treninga. `
}

prikaziTreninge(treninzi);