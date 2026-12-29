document.addEventListener("DOMContentLoaded", () => {

// =====================================
// 1. MAKEUP CATEGORY FILTER
// =====================================

const categoryButtons = document.querySelectorAll(".makeup-category");
const serviceCards = document.querySelectorAll(".makeup-service-card");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        serviceCards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
});


// =====================================
// 2. MAKEUP SERVICE DETAILS MODAL
// =====================================

const modal = document.getElementById("makeupDetailsModal");
const closeModalButton = document.getElementById("closeMakeupModal");

const modalName = document.getElementById("makeupModalName");
const modalDescription = document.getElementById("makeupModalDescription");
const modalDuration = document.getElementById("makeupModalDuration");
const modalPrice = document.getElementById("makeupModalPrice");
const modalBookButton = document.getElementById("makeupModalBook");

const detailsButtons = document.querySelectorAll(".makeup-details-btn");

let lastFocusedElement = null;

function openMakeupModal(button) {

    if (!modal) return;

    lastFocusedElement = button;

    const name = button.dataset.name || "Makeup Service";
    const description = button.dataset.description || "No description available.";
    const duration = button.dataset.duration || "N/A";
    const price = button.dataset.price || "0";

    if (modalName) modalName.textContent = name;
    if (modalDescription) modalDescription.textContent = description;
    if (modalDuration) modalDuration.textContent = duration;

    if (modalPrice) {
        modalPrice.textContent = "₹" + Number(price).toLocaleString("en-IN");
    }

    if (modalBookButton) {
        modalBookButton.href =
            "booking.html?service=" + encodeURIComponent(name);
    }

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (closeModalButton) closeModalButton.focus();
}

function closeMakeupModal() {

    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

detailsButtons.forEach(button => {
    button.addEventListener("click", () => {
        openMakeupModal(button);
    });
});

if (closeModalButton) {
    closeModalButton.addEventListener("click", closeMakeupModal);
}

if (modal) {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeMakeupModal();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal?.classList.contains("show")) {
        closeMakeupModal();
    }
});


// =====================================
// 3. MAKEUP FAQ ACCORDION
// =====================================

const faqItems = document.querySelectorAll(".makeup-faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".makeup-faq-question");
    const answer = item.querySelector(".makeup-faq-answer");

    if (!question || !answer) return;

    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("active");

        faqItems.forEach(otherItem => {

            otherItem.classList.remove("active");

            const otherQuestion = otherItem.querySelector(
                ".makeup-faq-question"
            );

            const otherAnswer = otherItem.querySelector(
                ".makeup-faq-answer"
            );

            if (otherQuestion) {
                otherQuestion.setAttribute("aria-expanded", "false");
            }

            if (otherAnswer) {
                otherAnswer.style.maxHeight = null;
            }
        });

        if (!isOpen) {
            item.classList.add("active");
            question.setAttribute("aria-expanded", "true");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});


// =====================================
// 4. SCROLL TO TOP BUTTON
// =====================================

const scrollTopButton = document.getElementById("makeupScrollTop");

function toggleScrollButton() {

    if (!scrollTopButton) return;

    if (window.scrollY > 300) {
        scrollTopButton.classList.add("show");
    } else {
        scrollTopButton.classList.remove("show");
    }
}

window.addEventListener("scroll", toggleScrollButton);

toggleScrollButton();

if (scrollTopButton) {
    scrollTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// =====================================
// 5. SMOOTH SECTION SCROLLING
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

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


console.log("Glow360 Makeup Page JavaScript Loaded Successfully!");

});