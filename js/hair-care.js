document.addEventListener("DOMContentLoaded", function () {

    // ================= FAQ ACCORDION =================

    const faqItems = document.querySelectorAll(".hair-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".hair-faq-question");
        const answer = item.querySelector(".hair-faq-answer");

        if (!question || !answer) return;

        question.addEventListener("click", function () {

            const isActive = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (faq) {

                faq.classList.remove("active");

                const faqAnswer = faq.querySelector(".hair-faq-answer");

                if (faqAnswer) {
                    faqAnswer.style.maxHeight = null;
                }

            });

            // Open selected FAQ
            if (!isActive) {

                item.classList.add("active");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });


    // ================= SCROLL TO TOP =================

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


    // ================= SMOOTH SCROLL =================

    const sectionLinks = document.querySelectorAll('a[href^="#"]');

    sectionLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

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


    console.log("Glow360 Hair Care Page Loaded Successfully!");

});

