document.addEventListener("DOMContentLoaded", () => {

// =====================================
// 1. BRIDAL FAQ ACCORDION
// =====================================

const faqItems = document.querySelectorAll(".bridal-faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".bridal-faq-question");
    const answer = item.querySelector(".bridal-faq-answer");

    if (!question || !answer) return;

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("active");

        // Close all FAQ items
        faqItems.forEach(otherItem => {

            otherItem.classList.remove("active");

            const otherQuestion = otherItem.querySelector(
                ".bridal-faq-question"
            );

            const otherAnswer = otherItem.querySelector(
                ".bridal-faq-answer"
            );

            if (otherQuestion) {
                otherQuestion.setAttribute("aria-expanded", "false");
            }

            if (otherAnswer) {
                otherAnswer.style.maxHeight = null;
            }
        });

        // Open selected FAQ item
        if (!isOpen) {

            item.classList.add("active");

            question.setAttribute("aria-expanded", "true");

            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});


// =====================================
// 2. SCROLL TO TOP BUTTON
// =====================================

const scrollTopButton = document.getElementById("bridalScrollTop");

function handleScroll() {

    if (!scrollTopButton) return;

    if (window.scrollY > 300) {
        scrollTopButton.classList.add("show");
    } else {
        scrollTopButton.classList.remove("show");
    }
}

window.addEventListener("scroll", handleScroll);

handleScroll();

if (scrollTopButton) {

    scrollTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 3. SMOOTH SECTION SCROLLING
// =====================================

const sectionLinks = document.querySelectorAll('a[href^="#"]');

sectionLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// =====================================
// 4. BRIDAL BOOKING LINKS
// =====================================

const bookingLinks = document.querySelectorAll(
    'a[href*="booking.html?service="]'
);

bookingLinks.forEach(link => {

    link.addEventListener("click", () => {

        const serviceName = new URL(link.href).searchParams.get("service");

        if (serviceName) {
            console.log("Selected Bridal Service:", serviceName);
        }

    });

});


console.log("Glow360 Bridal Page JavaScript Loaded Successfully!");

});