// Récupérer le menu et son bouton sur chaque page.
const navigation = document.querySelector("nav");
const boutonMenu = document.querySelector(".menu-toggle");
const liensMenu = document.querySelector("#nav-links");
const petitEcran = window.matchMedia("(max-width: 1024px)");

if (navigation && boutonMenu && liensMenu) {
    // Sans JavaScript, les liens restent visibles.
    navigation.classList.add("menu-ready");

    function changerMenu(ouvert) {
        navigation.classList.toggle("menu-open", ouvert);
        boutonMenu.setAttribute("aria-expanded", String(ouvert));
        boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    }

    // Ouvrir ou fermer le menu au clic.
    boutonMenu.addEventListener("click", () => {
        const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
        changerMenu(!ouvert);
    });

    // Fermer le menu après le choix d'une page.
    liensMenu.querySelectorAll("a").forEach((lien) => {
        lien.addEventListener("click", () => changerMenu(false));
    });

    // La touche Échap ferme le menu et remet le focus sur le bouton.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && boutonMenu.getAttribute("aria-expanded") === "true") {
            changerMenu(false);
            boutonMenu.focus();
        }
    });

    // Fermer le menu si la personne clique ailleurs.
    document.addEventListener("click", (event) => {
        if (!navigation.contains(event.target)) {
            changerMenu(false);
        }
    });

    // Réinitialiser le menu lors du passage entre petit et grand écran.
    petitEcran.addEventListener("change", () => {
        const focusDansLiens = liensMenu.contains(document.activeElement);
        const focusSurBouton = document.activeElement === boutonMenu;
        changerMenu(false);
        if (petitEcran.matches && focusDansLiens) boutonMenu.focus();
        if (!petitEcran.matches && focusSurBouton) liensMenu.querySelector("a").focus();
    });
}