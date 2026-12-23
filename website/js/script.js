// ===== Hell-dunkel-Umschalter =====

// Elemente aus dem HTML holen
const seite = document.documentElement;                // das <html>-Element
const umschalter = document.querySelector(".umschalter");


// Funktion: setzt den Modus und merkt ihn sich
function setzeModus(modus) {
    if (modus === "dunkel") {
        seite.setAttribute("data-modus", "dunkel");    // CSS wechselt auf dunkle Farben
        umschalter.setAttribute("aria-pressed", "true");
    } else {
        seite.removeAttribute("data-modus");           // CSS nimmt wieder die hellen Farben
        umschalter.setAttribute("aria-pressed", "false");
    }

    // Wahl im Browser speichern (bleibt auch auf anderen Seiten)
    localStorage.setItem("modus", modus);
}


// Beim Laden der Seite: welchen Modus nehmen wir?
const gespeicherterModus = localStorage.getItem("modus");
const geraetIstDunkel = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (gespeicherterModus) {
    // 1. Wurde schon einmal gewählt? Dann diese Wahl nehmen
    setzeModus(gespeicherterModus);
} else if (geraetIstDunkel) {
    // 2. Sonst: Ist das Gerät auf dunkel eingestellt?
    setzeModus("dunkel");
}
// 3. Sonst bleibt die Seite hell (Standard aus :root)


// Beim Klick auf den Schalter: Modus wechseln
umschalter.addEventListener("click", function () {
    if (seite.getAttribute("data-modus") === "dunkel") {
        setzeModus("hell");
    } else {
        setzeModus("dunkel");
    }
});


// ===== Geschwindigkeit im Kontaktformular anzeigen =====

// Regler und Anzeige aus dem HTML holen
const regler = document.querySelector("#tempo");
const reglerWert = document.querySelector("#tempo-wert");

// Nur ausführen, wenn es den Regler auf dieser Seite gibt
if (regler && reglerWert) {

    // Bei jeder Bewegung des Reglers: neuen Wert anzeigen
    regler.addEventListener("input", function () {
        reglerWert.textContent = regler.value + " km/h";
    });
}