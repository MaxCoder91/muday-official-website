
/* ================================
   MUDAY - INTERACTIONS
================================ */

const translations = {

    es: {
        home: "Inicio",
        biography: "Biografía",
        discography: "Discografía",
        merch: "Merchandising",
        contact: "Contacto",
        explore: "Explorar"
    },

    en: {
        home: "Home",
        biography: "Biography",
        discography: "Discography",
        merch: "Merchandise",
        contact: "Contact",
        explore: "Explore"
    }

};

let currentLanguage = "es";

const languageToggle =
    document.getElementById("languageToggle");

languageToggle.addEventListener("click", () => {

    currentLanguage =
        currentLanguage === "es" ? "en" : "es";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        element.textContent =
            translations[currentLanguage][key];

    });

    languageToggle.textContent =
        currentLanguage === "es" ? "EN" : "ES";

});

/* MOBILE MENU */

const menuToggle =
    document.getElementById("menuToggle");

const navigation =
    document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
