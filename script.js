const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// Mobile navigation menu
menuBtn.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("active");

    menuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

// Close menu after clicking a navigation link
navbar.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
