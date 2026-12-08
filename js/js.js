// Finder de elementer, der skal bruges til farveskift
const produktbillede = document.querySelector("#produktbillede");
const farvenavn = document.querySelector("#farvenavn");
const farveknapper = document.querySelectorAll(".farve");

// Gennemgår alle farveknapper
farveknapper.forEach(function(knap) {

    // Registrerer brugerens klik på en farveknap
    knap.addEventListener("click", function() {

        // Skifter produktbillede og farvenavn
        produktbillede.src = knap.dataset.image;
        farvenavn.textContent = knap.dataset.name;

        // Opdaterer billedets alternative tekst
        produktbillede.alt = "Lumina One i " + knap.dataset.name;

        // Fjerner markeringen fra alle farveknapper
        farveknapper.forEach(function(farve) {
            farve.classList.remove("aktiv");
            farve.setAttribute("aria-pressed", "false");
        });

        // Markerer den valgte farveknap
        knap.classList.add("aktiv");
        knap.setAttribute("aria-pressed", "true");

    });

});