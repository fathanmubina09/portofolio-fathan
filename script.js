
// =====================================
// 1. AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 2. NAVBAR ACTIVE LINK
// =====================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

});


// =====================================
// 3. CLOSE MOBILE NAVBAR AFTER CLICK
// =====================================

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        if (
            navbarMenu &&
            navbarMenu.classList.contains("show")
        ) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            collapse.hide();

        }

    });

});


// =====================================
// 4. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-title, .about-image-wrapper, .about-content, .skill-card, .project-card, .contact-box"
);

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// =====================================
// 5. SMOOTH NAVIGATION
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
