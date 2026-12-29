/* =========================================
   GLOW360 - REVIEWS JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // ELEMENTS
    // =====================================

    const reviewForm = document.getElementById("reviewForm");
    const reviewsGrid = document.getElementById("reviewsGrid");

    const filterButtons = document.querySelectorAll(".review-filter");
    const ratingStars = document.querySelectorAll(".rating-star");

    const ratingInput = document.getElementById("reviewRating");
    const ratingHint = document.getElementById("ratingHint");

    const noReviewsMessage = document.getElementById("noReviewsMessage");

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    const STORAGE_KEY = "glow360CustomerReviews";

    let selectedRating = 0;
    let activeFilter = "all";


    // =====================================
    // LOAD SAVED REVIEWS
    // =====================================

    function getSavedReviews() {

        try {

            const reviews = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            return Array.isArray(reviews) ? reviews : [];

        } catch (error) {

            console.error("Unable to load reviews:", error);

            return [];

        }

    }


    // =====================================
    // SAVE REVIEWS
    // =====================================

    function saveReviews(reviews) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(reviews)
            );

            return true;

        } catch (error) {

            console.error("Unable to save reviews:", error);

            showToast("Unable to save review. Please try again.", "error");

            return false;

        }

    }


    // =====================================
    // TOAST NOTIFICATION
    // =====================================

    function showToast(message, type = "success") {

        let toast = document.getElementById("reviewToast");

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "reviewToast";

            document.body.appendChild(toast);

        }

        toast.textContent = message;

        toast.className = "review-toast";

        if (type === "error") {
            toast.classList.add("error");
        }

        toast.classList.add("show");

        clearTimeout(toast.hideTimer);

        toast.hideTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 3000);

    }


    // =====================================
    // STAR RATING
    // =====================================

    function updateStars(rating) {

        ratingStars.forEach(function (star) {

            const value = Number(star.dataset.rating);

            const icon = star.querySelector("i");

            if (value <= rating) {

                star.classList.add("active");

                if (icon) {
                    icon.className = "fas fa-star";
                }

            } else {

                star.classList.remove("active");

                if (icon) {
                    icon.className = "far fa-star";
                }

            }

        });

    }


    ratingStars.forEach(function (star) {

        star.addEventListener("click", function () {

            selectedRating = Number(this.dataset.rating);

            ratingInput.value = selectedRating;

            updateStars(selectedRating);

            ratingHint.textContent =
                selectedRating + " out of 5 stars selected";

        });


        star.addEventListener("mouseenter", function () {

            updateStars(Number(this.dataset.rating));

        });

    });


    const ratingInputContainer = document.getElementById("ratingInput");

    if (ratingInputContainer) {

        ratingInputContainer.addEventListener("mouseleave", function () {

            updateStars(selectedRating);

        });

    }


    // =====================================
    // CREATE REVIEW CARD
    // =====================================

    function createReviewCard(review) {

        const card = document.createElement("article");

        card.className = "review-card";

        card.dataset.category = review.category;

        // User details
        const top = document.createElement("div");

        top.className = "review-card-top";

        const user = document.createElement("div");

        user.className = "review-user";

        const avatar = document.createElement("div");

        avatar.className = "review-avatar-placeholder";

        avatar.textContent = review.name.charAt(0).toUpperCase();

        const userInfo = document.createElement("div");

        const userName = document.createElement("h3");

        userName.textContent = review.name;

        const userType = document.createElement("span");

        userType.textContent = "Customer";

        userInfo.append(userName, userType);

        user.append(avatar, userInfo);

        const quote = document.createElement("i");

        quote.className = "fas fa-quote-right quote-icon";

        top.append(user, quote);


        // Stars
        const stars = document.createElement("div");

        stars.className = "review-stars";

        for (let i = 1; i <= 5; i++) {

            const icon = document.createElement("i");

            icon.className = i <= review.rating
                ? "fas fa-star"
                : "far fa-star";

            stars.appendChild(icon);

        }


        // Service
        const service = document.createElement("span");

        service.className = "review-service";

        service.textContent = getServiceName(review.category);


        // Review title
        const title = document.createElement("h4");

        title.textContent = review.title;


        // Review message
        const message = document.createElement("p");

        message.textContent = review.message;


        // Bottom
        const bottom = document.createElement("div");

        bottom.className = "review-card-bottom";

        const customer = document.createElement("span");

        const customerIcon = document.createElement("i");

        customerIcon.className = "fas fa-user-check";

        customer.append(customerIcon, document.createTextNode(" Customer Review"));

        const date = document.createElement("small");

        date.textContent = formatDate(review.date);

        bottom.append(customer, date);


        card.append(
            top,
            stars,
            service,
            title,
            message,
            bottom
        );

        return card;

    }


    // =====================================
    // SERVICE NAME
    // =====================================

    function getServiceName(category) {

        const services = {
            skin: "Skin Care",
            hair: "Hair Care",
            makeup: "Makeup",
            bridal: "Bridal",
            nails: "Nail Care"
        };

        return services[category] || "Beauty Service";

    }


    // =====================================
    // FORMAT DATE
    // =====================================

    function formatDate(dateValue) {

        if (!dateValue) return "Recently";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Recently";
        }

        return date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    }


    // =====================================
    // DISPLAY SAVED REVIEWS
    // =====================================

    function renderSavedReviews() {

        if (!reviewsGrid) return;

        // Remove only previously generated review cards
        reviewsGrid.querySelectorAll(".user-review-card").forEach(
            function (card) {
                card.remove();
            }
        );

        const savedReviews = getSavedReviews();

        savedReviews.forEach(function (review) {

            const card = createReviewCard(review);

            card.classList.add("user-review-card");

            reviewsGrid.appendChild(card);

        });

        applyFilter();

    }


    // =====================================
    // FILTER REVIEWS
    // =====================================

    function applyFilter() {

        if (!reviewsGrid) return;

        const allCards = reviewsGrid.querySelectorAll(".review-card");

        let visibleCount = 0;

        allCards.forEach(function (card) {

            const category = card.dataset.category;

            const shouldShow =
                activeFilter === "all" ||
                category === activeFilter;

            card.classList.toggle("hide", !shouldShow);

            if (shouldShow) {
                visibleCount++;
            }

        });


        if (noReviewsMessage) {

            noReviewsMessage.hidden = visibleCount !== 0;

        }

    }


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            activeFilter = this.dataset.filter || "all";

            applyFilter();

        });

    });


    // =====================================
    // SUBMIT REVIEW
    // =====================================

    if (reviewForm) {

        reviewForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const name = document.getElementById("reviewName").value.trim();

            const email = document.getElementById("reviewEmail").value.trim();

            const category = document.getElementById("reviewService").value;

            const title = document.getElementById("reviewTitle").value.trim();

            const message = document.getElementById("reviewMessage").value.trim();


            // Validation
            if (!name || !email || !category || !title || !message) {

                showToast("Please fill in all required fields.", "error");

                return;

            }


            if (selectedRating < 1 || selectedRating > 5) {

                showToast("Please select a star rating.", "error");

                ratingHint.textContent = "Please select your rating.";

                return;

            }


            if (message.length < 10) {

                showToast("Please write at least 10 characters in your review.", "error");

                return;

            }


            const newReview = {

                id: "review_" + Date.now(),

                name: name,

                email: email,

                category: category,

                rating: selectedRating,

                title: title,

                message: message,

                date: new Date().toISOString()

            };


            const savedReviews = getSavedReviews();

            savedReviews.unshift(newReview);


            if (!saveReviews(savedReviews)) {
                return;
            }


            // Refresh reviews
            renderSavedReviews();


            // Reset form
            reviewForm.reset();

            selectedRating = 0;

            ratingInput.value = "";

            updateStars(0);

            ratingHint.textContent = "Select your rating";


            // Show newly submitted review
            activeFilter = "all";

            filterButtons.forEach(function (button) {

                button.classList.toggle(
                    "active",
                    button.dataset.filter === "all"
                );

            });

            applyFilter();


            showToast("Thank you! Your review has been saved successfully.");

            // Scroll to reviews
            document.getElementById("allReviews").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }


    // =====================================
    // SCROLL TO TOP
    // =====================================

    if (scrollTopBtn) {

        window.addEventListener("scroll", function () {

            scrollTopBtn.classList.toggle(
                "show",
                window.scrollY > 300
            );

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
    // INITIALIZE
    // =====================================

    renderSavedReviews();

    console.log("Glow360 Reviews Initialized Successfully!");

});