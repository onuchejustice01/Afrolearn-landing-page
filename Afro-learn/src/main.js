
import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'


const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

function changeMenuIcon(icon, label, expanded) {

    menuBtn.classList.add("icon-changing");

    setTimeout(function () {

        menuBtn.innerHTML = icon;

        menuBtn.setAttribute("aria-label", label);
        menuBtn.setAttribute("aria-expanded", expanded);

        menuBtn.classList.remove("icon-changing");

    }, 150);
}

// Toggle mobile menu
menuBtn.addEventListener("click", function () {

    const menuIsClosed = mobileMenu.classList.contains("hidden");

    if (menuIsClosed) {

        mobileMenu.classList.remove("hidden");

        changeMenuIcon(
            "&times;",
            "Close navigation menu",
            "true"
        );

    } else {

        mobileMenu.classList.add("hidden");

        changeMenuIcon(
            "☰",
            "Open navigation menu",
            "false"
        );

    }

});

// Close menu when a link is clicked
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mobileMenu.classList.add("hidden");

        changeMenuIcon(
            "☰",
            "Open navigation menu",
            "false"
        );

    });

});

// <!--for animation of the afro learning page -->
AOS.init({
    duration: 1600,
    once: false,
    offset: 100,

});