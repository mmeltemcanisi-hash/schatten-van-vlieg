const STAP = {
  start: 0,
  onderweg1: 1, stop1: 1, fout1: 1,
  gelukt1: 2, onderweg2: 2, stop2: 2, fout2: 2,
  gelukt2: 3, onderweg3: 3, stop3: 3, fout3: 3,
  gelukt3: 4, finale: 4,
};

function updateVoortgang(id) {
  const stap = STAP[id];
  document.querySelectorAll(".bolletje").forEach(function (b, i) {
    b.classList.remove("klaar", "nu");
    if (i < stap) b.classList.add("klaar");
    else if (i === stap) b.classList.add("nu");
  });
}

function toonScherm(id) {
  stopLuisteren();
  const huidig = document.querySelector(".scherm.actief");
  if (huidig) huidig.classList.remove("actief");
  document.getElementById(id).classList.add("actief");
  window.scrollTo(0, 0);
  localStorage.setItem("schermId", id);
  updateVoortgang(id);
  document.body.dataset.scherm = id;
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

koppel("knop-skip1", "gelukt1");
koppel("knop-skip2", "gelukt2");
koppel("knop-skip2b", "gelukt2");
koppel("knop-skip3", "gelukt3");

const ANTWOORDEN = { 1: 3, 3: 4 };
const CODE = [3, 5, 4];

document.getElementById("nummer1").textContent = CODE[0];
document.getElementById("nummer2").textContent = CODE[1];
document.getElementById("nummer3").textContent = CODE[2];

document.getElementById("knop-vergeten").addEventListener("click", function () {
  document.getElementById("code-tonen").textContent = CODE.join(" - ");
});

function controleerAntwoord(nummer) {
  const invoer = document.getElementById("antwoord" + nummer);
  const juist = Number(invoer.value) === ANTWOORDEN[nummer];
  invoer.value = "";
  toonScherm(juist ? "gelukt" + nummer : "fout" + nummer);
}

document.getElementById("knop-controleer1").addEventListener("click", function () {
  controleerAntwoord(1);
});
document.getElementById("knop-controleer3").addEventListener("click", function () {
  controleerAntwoord(3);
});

let audio = null;
let luistert = false;
const luisterKnop = document.getElementById("knop-luister");

function zetKnop(aan) {
  luistert = aan;
  luisterKnop.textContent = aan ? "■ Stop" : "▶ Luisteren";
}

function stopLuisteren() {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  zetKnop(false);
}

function spreek() {
  if (!("speechSynthesis" in window)) {
    zetKnop(false);
    return;
  }
  const tekst = document.querySelector(".verhaal").textContent.trim();
  const zin = new SpeechSynthesisUtterance(tekst);
  const stemmen = window.speechSynthesis.getVoices();
  const nl =
    stemmen.find(function (s) { return s.lang === "nl-BE"; }) ||
    stemmen.find(function (s) { return s.lang.startsWith("nl"); });
  if (nl) zin.voice = nl;
  zin.lang = "nl-BE";
  zin.pitch = 0.6;
  zin.rate = 0.85;
  zin.onend = function () { zetKnop(false); };
  window.speechSynthesis.speak(zin);
}

luisterKnop.addEventListener("click", function () {
  if (luistert) {
    stopLuisteren();
    return;
  }
  zetKnop(true);
  audio = new Audio("audio/verhaal.mp3");
  audio.onended = function () { zetKnop(false); };
  audio.play().catch(spreek);
});

const params = new URLSearchParams(window.location.search);
const plant = params.get("plant");

if (plant) {
  toonScherm(plant === "citroenmelisse" ? "gelukt2" : "fout2");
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

const startId = document.querySelector(".scherm.actief").id;
updateVoortgang(startId);
document.body.dataset.scherm = startId;