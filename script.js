
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});


// CLOSE MENU AFTER CLICKING A LINK
const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});


// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// DARK MODE FUNCTIONALITY

const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

// Check saved theme
let savedTheme = localStorage.getItem("theme");

// Set default theme
if (savedTheme === "dark") {
    html.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️ Light";
} else {
    html.setAttribute("data-theme", "light");
    themeToggle.textContent = "🌙 Dark";
}

// Switch theme when button is clicked
themeToggle.addEventListener("click", function () {

    const currentTheme = html.getAttribute("data-theme");

    if (currentTheme === "light") {

        html.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "☀️ Light";

    } else {

        html.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");

        themeToggle.textContent = "🌙 Dark";

    }

});
