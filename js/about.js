/* =========================================
   GLOW360 ABOUT PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       MOBILE NAVBAR TOGGLE
    ===================================== */

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navMenu = document.getElementById("navMenu");

    if (mobileMenuBtn && navMenu) {

        mobileMenuBtn.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const icon = mobileMenuBtn.querySelector("i");

            if (icon) {
                if (navMenu.classList.contains("active")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-times");
                } else {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }
            }

        });

    }


    /* =====================================
       MOBILE DROPDOWN MENU
    ===================================== */

    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

    dropdownToggles.forEach(function (toggle) {

        toggle.addEventListener("click", function (event) {

            if (window.innerWidth <= 768) {

                event.preventDefault();

                const dropdown = toggle.closest(".nav-dropdown");

                if (dropdown) {
                    dropdown.classList.toggle("active");
                }

            }

        });

    });


    /* =====================================
       CLOSE MENU WHEN LINK IS CLICKED
    ===================================== */

    const navLinks = document.querySelectorAll(
        ".nav-menu a:not(.dropdown-toggle)"
    );

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navMenu) {
                navMenu.classList.remove("active");
            }

            document.querySelectorAll(".nav-dropdown.active")
                .forEach(function (dropdown) {
                    dropdown.classList.remove("active");
                });

            if (mobileMenuBtn) {

                const icon = mobileMenuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }

            }

        });

    });


    /* =====================================
       CLOSE MENU ON OUTSIDE CLICK
    ===================================== */

    document.addEventListener("click", function (event) {

        if (
            navMenu &&
            mobileMenuBtn &&
            !navMenu.contains(event.target) &&
            !mobileMenuBtn.contains(event.target)
        ) {

            navMenu.classList.remove("active");

            if (mobileMenuBtn.querySelector("i")) {
                mobileMenuBtn.querySelector("i").classList.remove("fa-times");
                mobileMenuBtn.querySelector("i").classList.add("fa-bars");
            }

        }

    });


    /* =====================================
       SCROLL TO TOP BUTTON
    ===================================== */

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (scrollTopBtn) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }

        });

        scrollTopBtn.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       CART COUNT UPDATE
    ===================================== */

    function updateCartCount() {

        const cartCountElements = document.querySelectorAll(".cart-count");

        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("glow360Cart")) || [];
        } catch (error) {
            cart = [];
        }

        const totalItems = cart.reduce(function (total, item) {

            return total + (Number(item.quantity) || 1);

        }, 0);

        cartCountElements.forEach(function (element) {
            element.textContent = totalItems;
        });

    }

    updateCartCount();


    /* =====================================
       RESIZE HANDLING
    ===================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            if (navMenu) {
                navMenu.classList.remove("active");
            }

            document.querySelectorAll(".nav-dropdown.active")
                .forEach(function (dropdown) {
                    dropdown.classList.remove("active");
                });

            if (mobileMenuBtn) {

                const icon = mobileMenuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }

            }

        }

    });


    console.log("Glow360 About Page Loaded Successfully!");

});
