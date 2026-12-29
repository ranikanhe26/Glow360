document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // 1. CATEGORY FILTER
    // ==================================

    const categoryButtons = document.querySelectorAll(".category-card");
    const serviceCards = document.querySelectorAll(".nail-service-card");

    categoryButtons.forEach(button => {
        button.addEventListener("click", function () {

            categoryButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const selectedCategory = this.dataset.filter;

            serviceCards.forEach(card => {
                const cardCategory = card.dataset.category;

                if (selectedCategory === "all" || cardCategory === selectedCategory) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });


    // ==================================
    // 2. SERVICE DETAILS MODAL
    // ==================================

    const modal = document.getElementById("nailDetailsModal");
    const closeModalButton = document.getElementById("closeNailModal");

    const modalName = document.getElementById("modalServiceName");
    const modalDescription = document.getElementById("modalServiceDescription");
    const modalDuration = document.getElementById("modalServiceDuration");
    const modalPrice = document.getElementById("modalServicePrice");
    const modalBookButton = document.getElementById("modalBookButton");

    const detailButtons = document.querySelectorAll(".details-btn");

    function openNailModal(button) {

        const name = button.dataset.name;
        const description = button.dataset.description;
        const price = button.dataset.price;
        const duration = button.dataset.duration;

        modalName.textContent = name;
        modalDescription.textContent = description;
        modalDuration.textContent = duration;
        modalPrice.textContent = "₹" + Number(price).toLocaleString("en-IN");

        modalBookButton.href =
            "booking.html?service=" + encodeURIComponent(name);

        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        closeModalButton.focus();
    }

    function closeNailModal() {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    detailButtons.forEach(button => {
        button.addEventListener("click", function () {
            openNailModal(this);
        });
    });

    if (closeModalButton) {
        closeModalButton.addEventListener("click", closeNailModal);
    }

    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeNailModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeNailModal();
        }
    });


    // ==================================
    // 3. FAQ ACCORDION
    // ==================================

    const faqItems = document.querySelectorAll(".nail-faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector(".nail-faq-question");
        const answer = item.querySelector(".nail-faq-answer");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            faqItems.forEach(otherItem => {
                otherItem.classList.remove("active");

                const otherAnswer = otherItem.querySelector(".nail-faq-answer");
                otherAnswer.style.maxHeight = null;

                const otherButton = otherItem.querySelector(".nail-faq-question");
                otherButton.setAttribute("aria-expanded", "false");
            });

            if (!isOpen) {
                item.classList.add("active");
                answer.style.maxHeight = answer.scrollHeight + "px";
                question.setAttribute("aria-expanded", "true");
            }
        });

        question.setAttribute("aria-expanded", "false");
    });


    // ==================================
    // 4. SCROLL TO TOP
    // ==================================

    const scrollTopButton = document.getElementById("scrollTopBtn");

    if (scrollTopButton) {

        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                scrollTopButton.classList.add("show");
            } else {
                scrollTopButton.classList.remove("show");
            }
        });

        scrollTopButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ==================================
    // 5. MOBILE NAVBAR FALLBACK
    // ==================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        });
    }


    // ==================================
    // 6. SMOOTH SECTION LINKS
    // ==================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    console.log("Glow360 Nails Page JavaScript Loaded Successfully!");

});