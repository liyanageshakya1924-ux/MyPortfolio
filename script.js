// Mobile Navigation Menu

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

if (menuIcon && navLinks) {

    menuIcon.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuIcon.innerHTML = "&times;";
        } else {
            menuIcon.innerHTML = "&#9776;";
        }

    });

}


// Close Menu When Clicking a Navigation Link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        if (navLinks && menuIcon) {
            navLinks.classList.remove("active");
            menuIcon.innerHTML = "&#9776;";
        }

    });

});


// ========================================
// Improved Contact Form
// ========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        const formStatus = document.getElementById("formStatus");

        function showStatus(text, color) {

            if (formStatus) {
                formStatus.textContent = text;
                formStatus.style.color = color;
            } else {
                alert(text);
            }

        }


        // Check Empty Fields

        if (name === "" || email === "" ||
            subject === "" || message === "") {

            showStatus(
                "Please fill in all the fields.",
                "#f87171"
            );

            return;
        }


        // Email Validation

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showStatus(
                "Please enter a valid email address.",
                "#f87171"
            );

            return;
        }


        // Portfolio Email Address

        const receiverEmail = "liyanage.shakya1924@gmail.com";

        if (receiverEmail === "liyanage.shakya1924@gmail.com") {

            showStatus(
                "Please configure the portfolio email address.",
                "#f87171"
            );

            return;
        }


        // Create Email Message

        const mailtoLink =
            "mailto:" + receiverEmail +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage: " + message
            );


        // Open Email Application

        window.location.href = mailtoLink;

        showStatus(
            "Please complete sending in your email application.",
            "#38bdf8"
        );

    });

}


// Active Navigation Link on Scroll

const sections = document.querySelectorAll("section");

const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});