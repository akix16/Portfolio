// PROJECT CARD ANIMATION

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 20px 50px rgba(124, 58, 237, 0.18)";

    });


    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});


// SCROLL REVEAL

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.1
    }

);


sections.forEach((section) => {

    section.style.opacity = "0";

    section.style.transform =
        "translateY(30px)";

    section.style.transition =
        "all 0.8s ease";

    observer.observe(section);

});