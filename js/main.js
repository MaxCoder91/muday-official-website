
const translations = {

    es: {
        home: "Inicio",
        biography: "Biografía",
        discography: "Discografía",
        merch: "Merchandising",
        contact: "Contacto",
        explore: "Explorar",

        bio1: "MUDAY es una banda de black metal originaria de Santiago, Chile, cuya propuesta musical combina las bases del género con elementos melódicos y pasajes de inspiración folk.",

        bio2: "Su sonido recoge influencias de agrupaciones como Windir, Ulvhedner y Dissection, desarrollando una identidad musical propia.",

        bio3: "En el plano conceptual y lírico, MUDAY encuentra inspiración en la historia de Chile, particularmente en los acontecimientos del siglo XVI y los conflictos entre el pueblo Mapuche y los conquistadores españoles.",

        bio4: "El proyecto nace de la iniciativa de Luciano González, quien comienza a desarrollar las composiciones principales de su primer trabajo. Posteriormente, Maximiliano Abarca y Erik González se incorporan al proyecto.",

        bio5: "En 2025, MUDAY publica su primer álbum de estudio, Bajo Fuego Danzamos. Actualmente, la banda trabaja en la composición de su segundo álbum.",

        featured: "Lanzamiento destacado",

        albumDescription: "Primer álbum de estudio de MUDAY. Una obra que representa el comienzo de la identidad musical y conceptual de la banda.",

        merchPlaceholder: "Merchandising oficial próximamente.",

        contactText: "Para consultas, contrataciones y otras comunicaciones, puedes contactar directamente con MUDAY."
    },

    en: {
        home: "Home",
        biography: "Biography",
        discography: "Discography",
        merch: "Merchandise",
        contact: "Contact",
        explore: "Explore",

        bio1: "MUDAY is a black metal band from Santiago, Chile, combining the foundations of the genre with melodic elements and folk-inspired passages.",

        bio2: "Their sound draws influences from bands such as Windir, Ulvhedner and Dissection, developing a musical identity of their own.",

        bio3: "Conceptually and lyrically, MUDAY draws inspiration from Chilean history, particularly the events of the 16th century and the conflicts between the Mapuche people and the Spanish conquerors.",

        bio4: "The project originated as an initiative by Luciano González, who began developing the main compositions for the first album. Maximiliano Abarca and Erik González subsequently joined the project.",

        bio5: "In 2025, MUDAY released their debut album, Bajo Fuego Danzamos. The band is currently working on the compositions for their second album.",

        featured: "Featured release",

        albumDescription: "MUDAY's debut full-length album, marking the beginning of the band's musical and conceptual identity.",

        merchPlaceholder: "Official merchandise coming soon.",

        contactText: "For inquiries, bookings and other communications, you can contact MUDAY directly."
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

        if (translations[currentLanguage][key]) {

            element.textContent =
                translations[currentLanguage][key];

        }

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

    const isOpen =
        navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
