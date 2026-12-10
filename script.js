/* =====================================
   DAY 12 - JAVASCRIPT INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", function () {


    // Mobile Navigation Menu

    const menuIcon = document.getElementById("menuIcon");

    const navLinks = document.getElementById("navLinks");

    const navItems = document.querySelectorAll(".nav-links a");


    if (menuIcon && navLinks) {

        menuIcon.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuIcon.innerHTML = isOpen ? "&times;" : "&#9776;";

            menuIcon.setAttribute("aria-expanded", isOpen);

        });


        // Close Menu After Clicking a Link

        navItems.forEach(function (item) {

            item.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuIcon.innerHTML = "&#9776;";

                menuIcon.setAttribute("aria-expanded", "false");

            });

        });


        // Close Menu When Clicking Outside

        document.addEventListener("click", function (event) {

            if (
                !navLinks.contains(event.target) &&
                !menuIcon.contains(event.target)
            ) {

                navLinks.classList.remove("active");

                menuIcon.innerHTML = "&#9776;";

                menuIcon.setAttribute("aria-expanded", "false");

            }

        });

    }



    // Active Navigation Link on Scroll

    const sections = document.querySelectorAll("section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });

        navItems.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();



    // Contact Form Validation

    const contactForm = document.getElementById("contactForm");

    const formStatus = document.getElementById("formStatus");


    function showStatus(message, color) {

        if (formStatus) {

            formStatus.textContent = message;

            formStatus.style.color = color;

        } else {

            alert(message);

        }

    }


    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const subject = document.getElementById("subject").value.trim();

            const message = document.getElementById("message").value.trim();


            // Empty Field Validation

            if (!name || !email || !subject || !message) {

                showStatus(
                    "Please complete all fields.",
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


            // Create Email Body

            const emailBody =
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage: " + message;


            // Open Gmail Compose Window

            const gmailLink =
                "https://mail.google.com/mail/?view=cm&fs=1" +
                "&to=" + encodeURIComponent(receiverEmail) +
                "&su=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(emailBody);


            window.open(gmailLink, "_blank", "noopener,noreferrer");


            showStatus(
                "Please complete sending your message in Gmail.",
                "#38bdf8"
            );

        });

    }



    // Scroll Reveal Animation

    const revealElements = document.querySelectorAll(

        ".section-title, " +
        ".education-card, " +
        ".skill-card, " +
        ".project-card, " +
        ".experience-card, " +
        ".certificate-card, " +
        ".cv-container, " +
        ".about-container, " +
        ".contact-container"

    );


    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if ("IntersectionObserver" in window && !reduceMotion) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.1
            }

        );


        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }



    // Back to Top Button

    const backToTop = document.querySelector(".back-to-top");


    if (backToTop) {

        backToTop.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: reduceMotion ? "auto" : "smooth"

            });

        });

    }


    // Website Loaded

    console.log("Portfolio website loaded successfully.");

});