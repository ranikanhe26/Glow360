// /* =========================================================
//    GLOW360 - MAIN JAVASCRIPT
//    Common Frontend Functions
//    ========================================================= */

// document.addEventListener("DOMContentLoaded", () => {

//     /* =====================================================
//        1. MOBILE MENU
//        ===================================================== */

//     const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
//     const navMenu = document.querySelector(".nav-menu");
//     const menuOverlay = document.querySelector(".menu-overlay");

//     function openMobileMenu() {
//         if (!navMenu) return;

//         navMenu.classList.add("active");

//         if (menuOverlay) {
//             menuOverlay.classList.add("active");
//         }

//         document.body.style.overflow = "hidden";

//         if (mobileMenuBtn) {
//             mobileMenuBtn.setAttribute("aria-expanded", "true");

//             const icon = mobileMenuBtn.querySelector("i");

//             if (icon) {
//                 icon.classList.remove("fa-bars");
//                 icon.classList.add("fa-xmark");
//             }
//         }
//     }

//     function closeMobileMenu() {
//         if (!navMenu) return;

//         navMenu.classList.remove("active");

//         if (menuOverlay) {
//             menuOverlay.classList.remove("active");
//         }

//         document.body.style.overflow = "";

//         if (mobileMenuBtn) {
//             mobileMenuBtn.setAttribute("aria-expanded", "false");

//             const icon = mobileMenuBtn.querySelector("i");

//             if (icon) {
//                 icon.classList.remove("fa-xmark");
//                 icon.classList.add("fa-bars");
//             }
//         }
//     }

//     if (mobileMenuBtn) {
//         mobileMenuBtn.addEventListener("click", () => {

//             if (navMenu.classList.contains("active")) {
//                 closeMobileMenu();
//             } else {
//                 openMobileMenu();
//             }

//         });
//     }

//     if (menuOverlay) {
//         menuOverlay.addEventListener("click", closeMobileMenu);
//     }


//     /* =====================================================
//        2. CLOSE MOBILE MENU AFTER CLICKING LINK
//        ===================================================== */

//     const navLinks = document.querySelectorAll(".nav-link");

//     navLinks.forEach(link => {

//         link.addEventListener("click", () => {

//             if (window.innerWidth <= 900) {
//                 closeMobileMenu();
//             }

//         });

//     });


//     /* =====================================================
//        3. MOBILE DROPDOWN
//        ===================================================== */

//     const dropdownToggles =
//         document.querySelectorAll(".nav-dropdown-toggle");

//     dropdownToggles.forEach(toggle => {

//         toggle.addEventListener("click", (event) => {

//             if (window.innerWidth <= 900) {

//                 event.preventDefault();

//                 const dropdown = toggle.closest(".nav-dropdown");

//                 if (!dropdown) return;

//                 dropdown.classList.toggle("open");

//             }

//         });

//     });


//     /* =====================================================
//        4. CLOSE MENU ON RESIZE
//        ===================================================== */

//     window.addEventListener("resize", () => {

//         if (window.innerWidth > 900) {
//             closeMobileMenu();

//             document
//                 .querySelectorAll(".nav-dropdown")
//                 .forEach(dropdown => {
//                     dropdown.classList.remove("open");
//                 });
//         }

//     });


//     /* =====================================================
//        5. SCROLL TOP BUTTON
//        ===================================================== */

//     const scrollTopBtn =
//         document.querySelector(".scroll-top");

//     function updateScrollButton() {

//         if (!scrollTopBtn) return;

//         if (window.scrollY > 400) {
//             scrollTopBtn.classList.add("active");
//         } else {
//             scrollTopBtn.classList.remove("active");
//         }

//     }

//     window.addEventListener("scroll", updateScrollButton);

//     updateScrollButton();


//     if (scrollTopBtn) {

//         scrollTopBtn.addEventListener("click", () => {

//             window.scrollTo({
//                 top: 0,
//                 behavior: "smooth"
//             });

//         });

//     }


//     /* =====================================================
//        6. ACTIVE NAV LINK
//        ===================================================== */

//     const currentPage =
//         window.location.pathname.split("/").pop();

//     navLinks.forEach(link => {

//         const linkPage =
//             link.getAttribute("href");

//         if (!linkPage) return;

//         if (
//             linkPage === currentPage ||
//             (currentPage === "" && linkPage === "index.html")
//         ) {
//             link.classList.add("active");
//         }

//     });


//     /* =====================================================
//        7. SMOOTH INTERNAL LINKS
//        ===================================================== */

//     const internalLinks =
//         document.querySelectorAll('a[href^="#"]');

//     internalLinks.forEach(link => {

//         link.addEventListener("click", function (event) {

//             const targetId =
//                 this.getAttribute("href");

//             if (!targetId || targetId === "#") {
//                 return;
//             }

//             const target =
//                 document.querySelector(targetId);

//             if (!target) return;

//             event.preventDefault();

//             const navbar =
//                 document.querySelector(".navbar");

//             const navbarHeight =
//                 navbar ? navbar.offsetHeight : 0;

//             const targetPosition =
//                 target.getBoundingClientRect().top +
//                 window.scrollY -
//                 navbarHeight;

//             window.scrollTo({
//                 top: targetPosition,
//                 behavior: "smooth"
//             });

//         });

//     });


//     /* =====================================================
//        8. SCROLL REVEAL ANIMATION
//        ===================================================== */

//     const revealElements =
//         document.querySelectorAll(".reveal");

//     if (revealElements.length > 0) {

//         const revealObserver =
//             new IntersectionObserver(
//                 (entries, observer) => {

//                     entries.forEach(entry => {

//                         if (entry.isIntersecting) {

//                             entry.target.classList.add("show");

//                             observer.unobserve(entry.target);

//                         }

//                     });

//                 },
//                 {
//                     threshold: 0.15
//                 }
//             );

//         revealElements.forEach(element => {
//             revealObserver.observe(element);
//         });

//     }


//     /* =====================================================
//        9. NEWSLETTER FORM
//        ===================================================== */

//     const newsletterForms =
//         document.querySelectorAll(".newsletter-form");

//     newsletterForms.forEach(form => {

//         form.addEventListener("submit", event => {

//             event.preventDefault();

//             const input =
//                 form.querySelector(".newsletter-input");

//             if (!input) return;

//             const email =
//                 input.value.trim();

//             if (!email) {

//                 showNotification(
//                     "Please enter your email address.",
//                     "error"
//                 );

//                 return;
//             }

//             if (!isValidEmail(email)) {

//                 showNotification(
//                     "Please enter a valid email address.",
//                     "error"
//                 );

//                 return;
//             }

//             /*
//              * Backend integration will be added later.
//              */

//             showNotification(
//                 "Thank you for subscribing to Glow360!",
//                 "success"
//             );

//             form.reset();

//         });

//     });


//     /* =====================================================
//        10. EMAIL VALIDATION
//        ===================================================== */

//     function isValidEmail(email) {

//         const emailPattern =
//             /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//         return emailPattern.test(email);

//     }


//     /* =====================================================
//        11. NOTIFICATION SYSTEM
//        ===================================================== */

//     window.showNotification = function (
//         message,
//         type = "success"
//     ) {

//         const existing =
//             document.querySelector(".glow-notification");

//         if (existing) {
//             existing.remove();
//         }

//         const notification =
//             document.createElement("div");

//         notification.className =
//             `glow-notification ${type}`;

//         notification.innerHTML = `
//             <div class="notification-icon">
//                 ${
//                     type === "success"
//                         ? '<i class="fa-solid fa-check"></i>'
//                         : '<i class="fa-solid fa-circle-exclamation"></i>'
//                 }
//             </div>

//             <div class="notification-message">
//                 ${message}
//             </div>

//             <button
//                 class="notification-close"
//                 aria-label="Close notification"
//             >
//                 <i class="fa-solid fa-xmark"></i>
//             </button>
//         `;

//         document.body.appendChild(notification);

//         requestAnimationFrame(() => {
//             notification.classList.add("show");
//         });

//         const closeButton =
//             notification.querySelector(
//                 ".notification-close"
//             );

//         if (closeButton) {

//             closeButton.addEventListener(
//                 "click",
//                 () => removeNotification(notification)
//             );

//         }

//         setTimeout(() => {

//             removeNotification(notification);

//         }, 4000);

//     };


//     function removeNotification(notification) {

//         if (!notification) return;

//         notification.classList.remove("show");

//         setTimeout(() => {

//             if (notification.parentNode) {
//                 notification.remove();
//             }

//         }, 300);

//     }


//     /* =====================================================
//        12. PREVENT DOUBLE FORM SUBMISSION
//        ===================================================== */

//     const forms =
//         document.querySelectorAll("form");

//     forms.forEach(form => {

//         form.addEventListener("submit", () => {

//             const submitButton =
//                 form.querySelector(
//                     'button[type="submit"]'
//                 );

//             if (!submitButton) return;

//             if (submitButton.dataset.loading === "true") {
//                 return;
//             }

//             submitButton.dataset.loading = "true";

//             /*
//              * Do not permanently disable buttons
//              * because backend forms will later
//              * control their own loading state.
//              */

//             setTimeout(() => {

//                 submitButton.dataset.loading =
//                     "false";

//             }, 2000);

//         });

//     });


//     /* =====================================================
//        13. ESC KEY
//        ===================================================== */

//     document.addEventListener("keydown", event => {

//         if (event.key === "Escape") {

//             closeMobileMenu();

//         }

//     });

// });

















// // =================================
// // GLOW360 BEAUTY TIPS SLIDER
// // =================================

// document.addEventListener("DOMContentLoaded", function () {

//     const tips = document.querySelectorAll(".tip");

//     let currentTip = 0;

//     if (tips.length > 0) {

//         setInterval(function () {

//             tips[currentTip].classList.remove("active");

//             currentTip = (currentTip + 1) % tips.length;

//             tips[currentTip].classList.add("active");

//         }, 3500);

//     }


//     // =================================
//     // THREE LINE MENU
//     // =================================

//     const menuToggle = document.getElementById("menuToggle");

//     const moreMenu = document.getElementById("moreMenu");

//     if (menuToggle && moreMenu) {

//         menuToggle.addEventListener("click", function (event) {

//             event.stopPropagation();

//             const isOpen = moreMenu.classList.toggle("show");

//             menuToggle.setAttribute(
//                 "aria-expanded",
//                 isOpen
//             );

//             menuToggle.innerHTML = isOpen
//                 ? '<i class="fa-solid fa-xmark"></i>'
//                 : '<i class="fa-solid fa-bars"></i>';

//         });


//         document.addEventListener("click", function (event) {

//             if (
//                 !moreMenu.contains(event.target) &&
//                 !menuToggle.contains(event.target)
//             ) {

//                 moreMenu.classList.remove("show");

//                 menuToggle.setAttribute(
//                     "aria-expanded",
//                     "false"
//                 );

//                 menuToggle.innerHTML =
//                     '<i class="fa-solid fa-bars"></i>';

//             }

//         });

//     }


//     // =================================
//     // MOBILE NAVIGATION
//     // =================================

//     const mobileBtn = document.querySelector(".mobile-menu-btn");

//     const navMenu = document.getElementById("navMenu");

//     if (mobileBtn && navMenu) {

//         mobileBtn.addEventListener("click", function () {

//             const isOpen = navMenu.classList.toggle("mobile-active");

//             mobileBtn.setAttribute(
//                 "aria-expanded",
//                 isOpen
//             );

//         });

//     }

// });






/* =========================================================
   GLOW360 - MAIN JAVASCRIPT
   Common Frontend Functions
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. MOBILE NAVIGATION
       ===================================================== */

    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const navMenu = document.querySelector(".nav-menu");
    const menuOverlay = document.querySelector(".menu-overlay");

    function openMobileMenu() {
        if (!navMenu) return;

        navMenu.classList.add("active");

        if (menuOverlay) {
            menuOverlay.classList.add("active");
        }

        document.body.style.overflow = "hidden";

        if (mobileMenuBtn) {
            mobileMenuBtn.setAttribute("aria-expanded", "true");
            mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");

            const icon = mobileMenuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            }
        }
    }

    function closeMobileMenu() {
        if (!navMenu) return;

        navMenu.classList.remove("active");

        if (menuOverlay) {
            menuOverlay.classList.remove("active");
        }

        document.body.style.overflow = "";

        if (mobileMenuBtn) {
            mobileMenuBtn.setAttribute("aria-expanded", "false");
            mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");

            const icon = mobileMenuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }

        document.querySelectorAll(".nav-dropdown.open").forEach(dropdown => {
            dropdown.classList.remove("open");
        });
    }

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {

            if (navMenu.classList.contains("active")) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }

        });
    }

    if (menuOverlay) {
        menuOverlay.addEventListener("click", closeMobileMenu);
    }


    /* =====================================================
       2. CLOSE MOBILE MENU AFTER NAVIGATION
       ===================================================== */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 900) {
                closeMobileMenu();
            }

        });

    });


    /* =====================================================
       3. MOBILE SERVICES DROPDOWN
       ===================================================== */

    const dropdownToggles = document.querySelectorAll(
        ".nav-dropdown > .nav-link"
    );

    dropdownToggles.forEach(toggle => {

        toggle.addEventListener("click", event => {

            if (window.innerWidth <= 900) {

                event.preventDefault();

                const dropdown = toggle.closest(".nav-dropdown");

                if (!dropdown) return;

                dropdown.classList.toggle("open");

            }

        });

    });


    /* =====================================================
       4. CLOSE MOBILE MENU ON RESIZE
       ===================================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeMobileMenu();
        }

    });


    /* =====================================================
       5. SCROLL TO TOP
       ===================================================== */

    const scrollTopBtn = document.querySelector(".scroll-top");

    function updateScrollButton() {

        if (!scrollTopBtn) return;

        if (window.scrollY > 400) {
            scrollTopBtn.classList.add("active");
        } else {
            scrollTopBtn.classList.remove("active");
        }

    }

    window.addEventListener("scroll", updateScrollButton);

    updateScrollButton();

    if (scrollTopBtn) {

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       6. ACTIVE NAVIGATION LINK
       ===================================================== */

    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (!linkPage || linkPage.startsWith("#")) return;

        if (
            linkPage === currentPage ||
            (currentPage === "" && linkPage === "index.html")
        ) {
            link.classList.add("active");
        }

    });


    /* =====================================================
       7. SMOOTH INTERNAL LINKS
       ===================================================== */

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const navbar = document.querySelector(".navbar");

            const navbarHeight = navbar ? navbar.offsetHeight : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       8. SCROLL REVEAL ANIMATION
       ===================================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if (revealElements.length > 0 && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }


    /* =====================================================
       9. EMAIL VALIDATION
       ===================================================== */

    function isValidEmail(email) {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);

    }


    /* =====================================================
       10. NOTIFICATION SYSTEM
       ===================================================== */

    window.showNotification = function (message, type = "success") {

        const existing = document.querySelector(".glow-notification");

        if (existing) {
            existing.remove();
        }

        const notification = document.createElement("div");

        notification.className = `glow-notification ${type}`;

        const iconClass = type === "success"
            ? "fa-check"
            : "fa-circle-exclamation";

        const icon = document.createElement("div");
        icon.className = "notification-icon";

        const iconElement = document.createElement("i");
        iconElement.className = `fa-solid ${iconClass}`;

        icon.appendChild(iconElement);

        const messageElement = document.createElement("div");
        messageElement.className = "notification-message";
        messageElement.textContent = message;

        const closeButton = document.createElement("button");
        closeButton.className = "notification-close";
        closeButton.type = "button";
        closeButton.setAttribute("aria-label", "Close notification");

        const closeIcon = document.createElement("i");
        closeIcon.className = "fa-solid fa-xmark";

        closeButton.appendChild(closeIcon);

        notification.appendChild(icon);
        notification.appendChild(messageElement);
        notification.appendChild(closeButton);

        document.body.appendChild(notification);

        requestAnimationFrame(() => {
            notification.classList.add("show");
        });

        closeButton.addEventListener("click", () => {
            removeNotification(notification);
        });

        setTimeout(() => {
            removeNotification(notification);
        }, 4000);

    };


    function removeNotification(notification) {

        if (!notification) return;

        notification.classList.remove("show");

        setTimeout(() => {

            if (notification.parentNode) {
                notification.remove();
            }

        }, 300);

    }


    /* =====================================================
       11. NEWSLETTER FORM
       ===================================================== */

    const newsletterForms = document.querySelectorAll(".newsletter-form");

    newsletterForms.forEach(form => {

        form.addEventListener("submit", event => {

            event.preventDefault();

            const input = form.querySelector(".newsletter-input");

            if (!input) return;

            const email = input.value.trim();

            if (!email) {

                showNotification(
                    "Please enter your email address.",
                    "error"
                );

                return;
            }

            if (!isValidEmail(email)) {

                showNotification(
                    "Please enter a valid email address.",
                    "error"
                );

                return;
            }

            /*
             * Backend integration will be added later.
             */

            showNotification(
                "Thank you for subscribing to Glow360!",
                "success"
            );

            form.reset();

        });

    });


    /* =====================================================
       12. PREVENT DOUBLE FORM SUBMISSION
       ===================================================== */

    const forms = document.querySelectorAll("form");

    forms.forEach(form => {

        form.addEventListener("submit", () => {

            const submitButton = form.querySelector(
                'button[type="submit"]'
            );

            if (!submitButton) return;

            if (submitButton.dataset.loading === "true") {
                return;
            }

            submitButton.dataset.loading = "true";

            setTimeout(() => {

                submitButton.dataset.loading = "false";

            }, 2000);

        });

    });


    /* =====================================================
       13. BEAUTY TIPS SLIDER
       ===================================================== */

    const tips = document.querySelectorAll(".tip");

    if (tips.length > 0) {

        let currentTip = 0;

        // Find the initially active tip
        tips.forEach((tip, index) => {

            if (tip.classList.contains("active")) {
                currentTip = index;
            }

        });

        setInterval(() => {

            tips[currentTip].classList.remove("active");

            currentTip = (currentTip + 1) % tips.length;

            tips[currentTip].classList.add("active");

        }, 3500);

    }


    /* =====================================================
       14. THREE LINE - MORE PAGES MENU
       ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const moreMenu = document.getElementById("moreMenu");

    if (menuToggle && moreMenu) {

        menuToggle.addEventListener("click", event => {

            event.stopPropagation();

            const isOpen = moreMenu.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close more pages" : "Open more pages"
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });


        document.addEventListener("click", event => {

            if (
                !moreMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                moreMenu.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open more pages");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });


        moreMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                moreMenu.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* =====================================================
       15. ESC KEY
       ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMobileMenu();

            if (moreMenu && menuToggle) {

                moreMenu.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        }

    });

});