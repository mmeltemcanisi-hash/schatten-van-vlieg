const STAP = {
  start: 0,
  onderweg1: 1,
  stop1: 1,
  fout1: 1,
  gelukt1: 2,
  onderweg2: 2,
  stop2: 2,
  fout2: 2,
  gelukt2: 3,
  onderweg3: 3,
  stop3: 3,
  fout3: 3,
  gelukt3: 4,
  finale: 4,
};

function updateVoortgang(id) {
  const stap = STAP[id];
  const bolletjes = document.querySelectorAll(".bolletje");

  bolletjes.forEach(function (bolletje, index) {
    bolletje.classList.remove("klaar", "nu");
    if (index < stap) {
      bolletje.classList.add("klaar");
    } else if (index === stap) {
      bolletje.classList.add("nu");
    }
  });
}

function toonScherm(id) {
  const huidig = document.querySelector(".scherm.actief");
  if (huidig) {
    huidig.classList.remove("actief");
  }
  document.getElementById(id).classList.add("actief");
  window.scrollTo(0, 0);
  localStorage.setItem("schermId", id);
  updateVoortgang(id);
}

function koppel(knopId, schermId) {
  document.getElementById(knopId).addEventListener("click", function () {
    toonScherm(schermId);
  });
}

koppel("knop-start", "onderweg1");
koppel("knop-onderweg1", "stop1");
koppel("knop-gelukt1", "onderweg2");
koppel("knop-fout1", "stop1");

koppel("knop-onderweg2", "stop2");
koppel("knop-gelukt2", "onderweg3");
koppel("knop-fout2", "stop2");

koppel("knop-onderweg3", "stop3");
koppel("knop-gelukt3", "finale");
koppel("knop-fout3", "stop3");

const ANTWOORDEN = { 1: 3, 2: 5, 3: 4 };

const CODE = [3, 5, 4];

document.getElementById("nummer1").textContent = CODE[0];
document.getElementById("nummer2").textContent = CODE[1];
document.getElementById("nummer3").textContent = CODE[2];

document.getElementById("knop-vergeten").addEventListener("click", function () {
  document.getElementById("code-tonen").textContent = CODE.join(" - ");
});

function controleerAntwoord(nummer) {
  const invoer = document.getElementById("antwoord" + nummer);
  const gegeven = Number(invoer.value);

  if (gegeven === ANTWOORDEN[nummer]) {
    toonScherm("gelukt" + nummer);
  } else {
    toonScherm("fout" + nummer);
  }

  invoer.value = "";
}

document
  .getElementById("knop-controleer1")
  .addEventListener("click", function () {
    controleerAntwoord(1);
  });

document
  .getElementById("knop-controleer3")
  .addEventListener("click", function () {
    controleerAntwoord(3);
  });

const params = new URLSearchParams(window.location.search);
const plant = params.get("plant");

if (plant) {
  if (plant === "citroenmelisse") {
    toonScherm("gelukt2");
  } else {
    toonScherm("fout2");
  }
  window.history.replaceState({}, "", window.location.pathname);
} else {
  const opgeslagen = localStorage.getItem("schermId");
  if (opgeslagen && document.getElementById(opgeslagen)) {
    toonScherm(opgeslagen);
  }
}

document.getElementById("knop-opnieuw").addEventListener("click", function () {
  document.getElementById("code-tonen").textContent = "";
  toonScherm("start");
});

updateVoortgang(document.querySelector(".scherm.actief").id);
