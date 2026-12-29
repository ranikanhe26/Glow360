/* =========================================
   GLOW360 - GALLERY JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // ELEMENTS
    // =====================================

    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const filterButtons = document.querySelectorAll(".gallery-filter");

    const viewButtons = document.querySelectorAll(".gallery-view-btn");

    const lightbox = document.getElementById("galleryLightbox");

    const lightboxImage = document.getElementById("lightboxImage");

    const lightboxTitle = document.getElementById("lightboxTitle");

    const lightboxCategory = document.getElementById("lightboxCategory");

    const lightboxClose = document.getElementById("lightboxClose");

    const lightboxPrev = document.getElementById("lightboxPrev");

    const lightboxNext = document.getElementById("lightboxNext");

    const scrollTopBtn = document.getElementById("scrollTopBtn");


    // =====================================
    // GALLERY DATA
    // =====================================

    let currentImages = [];
    let currentIndex = 0;


    // =====================================
    // CATEGORY FILTER
    // =====================================

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = this.dataset.filter;

            // Active button
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");


            // Filter images
            galleryItems.forEach(function (item) {

                const itemCategory = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    itemCategory === selectedCategory
                ) {

                    item.classList.remove("hide");

                } else {

                    item.classList.add("hide");

                }

            });

        });

    });


    // =====================================
    // GET VISIBLE GALLERY IMAGES
    // =====================================

    function getVisibleImages() {

        return galleryItems.filter(function (item) {
            return !item.classList.contains("hide");
        });

    }


    // =====================================
    // LIGHTBOX OPEN
    // =====================================

    function openLightbox(button) {

        const parentItem = button.closest(".gallery-item");

        currentImages = getVisibleImages();

        currentIndex = currentImages.indexOf(parentItem);

        if (currentIndex < 0) return;

        showLightboxImage(currentIndex);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

        lightbox.setAttribute("aria-hidden", "false");

        if (lightboxClose) {
            lightboxClose.focus();
        }

    }


    // =====================================
    // DISPLAY LIGHTBOX IMAGE
    // =====================================

    function showLightboxImage(index) {

        if (!currentImages.length) return;

        if (index < 0) {
            index = currentImages.length - 1;
        }

        if (index >= currentImages.length) {
            index = 0;
        }

        currentIndex = index;

        const selectedItem = currentImages[currentIndex];

        const viewButton = selectedItem.querySelector(
            ".gallery-view-btn"
        );

        if (!viewButton) return;

        const imageURL = viewButton.dataset.image;

        const imageTitle = viewButton.dataset.title;

        const imageCategory = viewButton.dataset.category;


        lightboxImage.src = imageURL;

        lightboxImage.alt = imageTitle || "Gallery Image";

        lightboxTitle.textContent = imageTitle || "";

        lightboxCategory.textContent = imageCategory || "";

    }


    // =====================================
    // OPEN IMAGE EVENTS
    // =====================================

    viewButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            openLightbox(this);

        });

    });


    // =====================================
    // CLOSE LIGHTBOX
    // =====================================

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        lightboxImage.src = "";

    }


    if (lightboxClose) {

        lightboxClose.addEventListener("click", closeLightbox);

    }


    // Close when clicking outside the image
    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }


    // =====================================
    // PREVIOUS IMAGE
    // =====================================

    if (lightboxPrev) {

        lightboxPrev.addEventListener("click", function () {

            showLightboxImage(currentIndex - 1);

        });

    }


    // =====================================
    // NEXT IMAGE
    // =====================================

    if (lightboxNext) {

        lightboxNext.addEventListener("click", function () {

            showLightboxImage(currentIndex + 1);

        });

    }


    // =====================================
    // KEYBOARD CONTROLS
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (!lightbox || !lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowLeft") {

            showLightboxImage(currentIndex - 1);

        }

        if (event.key === "ArrowRight") {

            showLightboxImage(currentIndex + 1);

        }

    });


    // =====================================
    // TOUCH SWIPE SUPPORT
    // =====================================

    let touchStartX = 0;
    let touchEndX = 0;

    if (lightbox) {

        lightbox.addEventListener("touchstart", function (event) {

            touchStartX = event.changedTouches[0].screenX;

        }, { passive: true });


        lightbox.addEventListener("touchend", function (event) {

            touchEndX = event.changedTouches[0].screenX;

            const swipeDistance = touchEndX - touchStartX;

            if (Math.abs(swipeDistance) < 50) return;

            if (swipeDistance > 0) {

                showLightboxImage(currentIndex - 1);

            } else {

                showLightboxImage(currentIndex + 1);

            }

        }, { passive: true });

    }


    // =====================================
    // SCROLL TO TOP
    // =====================================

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


    // =====================================
    // MOBILE NAVBAR
    // =====================================

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");

    const navMenu = document.getElementById("navMenu");

    if (mobileMenuBtn && navMenu) {

        mobileMenuBtn.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const icon = mobileMenuBtn.querySelector("i");

            if (icon) {

                icon.classList.toggle("fa-bars");

                icon.classList.toggle("fa-times");

            }

        });

    }


    // =====================================
    // DROPDOWN MENU
    // =====================================

    const dropdownToggle = document.querySelector(".dropdown-toggle");

    const navDropdown = document.querySelector(".nav-dropdown");

    if (dropdownToggle && navDropdown) {

        dropdownToggle.addEventListener("click", function (event) {

            if (window.innerWidth <= 768) {

                event.preventDefault();

                navDropdown.classList.toggle("active");

            }

        });

    }


    // =====================================
    // INITIALIZE GALLERY
    // =====================================

    if (lightbox) {
        lightbox.setAttribute("aria-hidden", "true");
    }

    console.log("Glow360 Gallery Initialized Successfully!");

});