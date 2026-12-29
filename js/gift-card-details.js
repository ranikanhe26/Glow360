/* =========================================
   GLOW360 - GIFT CARD DETAILS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Gift Card Data
    const giftCards = {
        gift500: {
            id: "gift500",
            name: "Glow Starter",
            title: "Glow Starter Gift Card",
            price: 500,
            description:
                "Give your loved ones the joy of beauty and self-care with our Glow Starter Gift Card. A thoughtful little surprise for someone special.",
            icon: "fa-spa"
        },

        gift1000: {
            id: "gift1000",
            name: "Glow Celebration",
            title: "Glow Celebration Gift Card",
            price: 1000,
            description:
                "Celebrate special moments with the Glow Celebration Gift Card. Let your loved ones enjoy a refreshing beauty and self-care experience.",
            icon: "fa-gem"
        },

        gift2000: {
            id: "gift2000",
            name: "Glow Luxe",
            title: "Glow Luxe Gift Card",
            price: 2000,
            description:
                "Make someone feel truly special with our Glow Luxe Gift Card. A premium beauty gift for unforgettable moments.",
            icon: "fa-crown"
        }
    };


    // Get Gift Card ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const giftId = urlParams.get("id") || "gift500";

    const selectedGift = giftCards[giftId];


    // HTML Elements
    const titleElement = document.getElementById("giftDetailsTitle");
    const descriptionElement = document.getElementById("giftDetailsDescription");
    const priceElement = document.getElementById("giftDetailsPrice");
    const cardAmountElement = document.getElementById("giftCardAmount");
    const cardNameElement = document.getElementById("giftCardName");
    const personalizeButton = document.getElementById("personalizeGiftBtn");


    // Currency Formatter
    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }


    // Show Gift Card Details
    function displayGiftDetails(gift) {

        if (!gift) return;

        document.title = gift.title + " | Glow360";

        if (titleElement) {
            titleElement.textContent = gift.title;
        }

        if (descriptionElement) {
            descriptionElement.textContent = gift.description;
        }

        if (priceElement) {
            priceElement.textContent = formatPrice(gift.price);
        }

        if (cardAmountElement) {
            cardAmountElement.textContent = formatPrice(gift.price);
        }

        if (cardNameElement) {
            cardNameElement.textContent = gift.name;
        }

    }


    // Invalid Gift Card ID
    if (!selectedGift) {

        const detailsInfo = document.querySelector(".gift-details-info");

        if (detailsInfo) {
            detailsInfo.innerHTML = `
                <div class="gift-not-found">
                    <i class="fas fa-gift"></i>
                    <h2>Gift Card Not Found</h2>
                    <p>
                        Sorry, this gift card is unavailable.
                        Please explore our available gift cards.
                    </p>
                    <a href="gift-cards.html" class="gift-buy-btn">
                        Explore Gift Cards
                    </a>
                </div>
            `;
        }

        return;
    }


    // Display Selected Gift Card
    displayGiftDetails(selectedGift);


    // Personalise Gift Button
    if (personalizeButton) {

        personalizeButton.addEventListener("click", function () {

            // Save selected gift for gift-cards page
            localStorage.setItem(
                "glow360SelectedGift",
                JSON.stringify(selectedGift)
            );

            // Open gift cards page personalization section
            window.location.href =
                "gift-cards.html#personalizeGift";

        });

    }


    // Scroll To Top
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


    // Mobile Menu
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

});