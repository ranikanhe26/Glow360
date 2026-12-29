/* ==============================
GLOW360 - PACKAGES PAGE JS
================================ */

document.addEventListener("DOMContentLoaded", function () {

// 1. Package Category Filter
const filterButtons = document.querySelectorAll(".package-filter");
const packageCards = document.querySelectorAll(".package-card");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        // Active button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        const selectedCategory = this.dataset.filter;

        // Filter cards
        packageCards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                cardCategory === selectedCategory
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });

    });
});


// 2. FAQ Accordion
const faqItems = document.querySelectorAll(".packages-faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".packages-faq-question");

    if (!question) return;

    question.addEventListener("click", function () {

        // Close other FAQ items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });

        // Toggle current FAQ
        item.classList.toggle("active");

    });
});


// // 3. Scroll To Top Button
// const scrollTopButton = document.getElementById("packagesScrollTop");

// if (scrollTopButton) {

//     window.addEventListener("scroll", function () {
//         if (window.scrollY > 300) {
//             scrollTopButton.classList.add("show");
//         } else {
//             scrollTopButton.classList.remove("show");
//         }
//     });

//     scrollTopButton.addEventListener("click", function () {
//         window.scrollTo({
//             top: 0,
//             behavior: "smooth"
//         });
//     });

// }

const scrollTopButton = document.querySelector(".scroll-top");

if (scrollTopButton) {
    window.addEventListener("scroll", function () {
        scrollTopButton.style.display =
            window.scrollY > 300 ? "flex" : "none";
    });

    scrollTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// 4. Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 5. Booking Link Validation
const bookingLinks = document.querySelectorAll(
    '.package-card a[href*="booking.html"]'
);

bookingLinks.forEach(link => {
    link.addEventListener("click", function () {
        console.log("Package selected:", this.href);
    });
});


console.log("Glow360 Packages Page Loaded Successfully!");

});