
// =========================================================
// GLOW360 - RECOMMENDATIONS
// Dynamic Beauty Quiz Results
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------------------------------
    // ELEMENTS
    // -----------------------------------------------------

    const profileSummary =
        document.getElementById("profileSummary");

    const servicesContainer =
        document.getElementById("recommendedServices");

    const productsContainer =
        document.getElementById("recommendedProducts");

    const serviceEmpty =
        document.getElementById("serviceEmpty");

    const productEmpty =
        document.getElementById("productEmpty");


    // -----------------------------------------------------
    // GET QUIZ RESULT
    // -----------------------------------------------------

    const storedResult =
        localStorage.getItem("glow360QuizResult");


    // No quiz result found
    if (!storedResult) {

        showEmptyState();

        return;
    }


    let quizResult;

    try {

        quizResult =
            JSON.parse(storedResult);

    } catch (error) {

        console.error(
            "Unable to read quiz result:",
            error
        );

        showEmptyState();

        return;
    }


    const answers =
        quizResult.answers || {};

    const recommendations =
        quizResult.recommendations || {};


    // -----------------------------------------------------
    // DATA
    // -----------------------------------------------------

    const services =
        getServiceDatabase();

    const products =
        getProductDatabase();


    // -----------------------------------------------------
    // DISPLAY PROFILE
    // -----------------------------------------------------

    renderProfileSummary(
        answers
    );


    // -----------------------------------------------------
    // DISPLAY SERVICES
    // -----------------------------------------------------

    renderRecommendedServices(
        recommendations.services || [],
        services
    );


    // -----------------------------------------------------
    // DISPLAY PRODUCTS
    // -----------------------------------------------------

    renderRecommendedProducts(
        recommendations.products || [],
        products
    );


    // -----------------------------------------------------
    // PROFILE SUMMARY
    // -----------------------------------------------------

    function renderProfileSummary(answers) {

        if (!profileSummary) return;


        const profileData = [

            {
                icon: "fa-droplet",
                label: "Skin Type",
                value: formatValue(
                    answers.skinType
                )
            },

            {
                icon: "fa-sparkles",
                label: "Skin Concern",
                value: formatValue(
                    answers.skinConcern
                )
            },

            {
                icon: "fa-wand-magic-sparkles",
                label: "Hair Type",
                value: formatValue(
                    answers.hairType
                )
            },

            {
                icon: "fa-scissors",
                label: "Hair Concern",
                value: formatValue(
                    answers.hairConcern
                )
            },

            {
                icon: "fa-heart",
                label: "Beauty Goal",
                value: formatValue(
                    answers.beautyGoal
                )
            },

            {
                icon: "fa-indian-rupee-sign",
                label: "Budget",
                value: formatBudget(
                    answers.budget
                )
            }

        ];


        profileSummary.innerHTML =
            profileData
                .map(function (item) {

                    return `
                        <div class="profile-card">

                            <div class="profile-card-icon">

                                <i class="fa-solid ${item.icon}"></i>

                            </div>

                            <span class="profile-card-label">
                                ${item.label}
                            </span>

                            <div class="profile-card-value">
                                ${item.value}
                            </div>

                        </div>
                    `;

                })
                .join("");

    }


    // -----------------------------------------------------
    // SERVICE CARDS
    // -----------------------------------------------------

    function renderRecommendedServices(
        serviceIds,
        database
    ) {

        if (!servicesContainer) return;


        const matchedServices =
            serviceIds
                .map(function (id) {

                    return database[id];

                })
                .filter(Boolean);


        if (
            matchedServices.length === 0
        ) {

            servicesContainer.innerHTML = "";

            if (serviceEmpty) {
                serviceEmpty.classList.add("show");
            }

            return;
        }


        if (serviceEmpty) {
            serviceEmpty.classList.remove("show");
        }


        servicesContainer.innerHTML =
            matchedServices
                .map(function (service) {

                    return `
                        <article class="recommendation-service-card">

                            <div class="recommendation-service-image">

                                <img
                                    src="${service.image}"
                                    alt="${service.name}"
                                    loading="lazy"
                                >

                                <span class="recommendation-badge">
                                    Recommended
                                </span>

                            </div>


                            <div class="recommendation-service-content">

                                <h3>
                                    ${service.name}
                                </h3>

                                <p>
                                    ${service.description}
                                </p>


                                <div class="recommendation-service-meta">

                                    <span class="recommendation-price">
                                        ₹${service.price}
                                    </span>


                                    <a
                                        href="service-details.html?id=${service.id}"
                                        class="btn btn-primary"
                                    >
                                        View Service
                                    </a>

                                </div>

                            </div>

                        </article>
                    `;

                })
                .join("");

    }


    // -----------------------------------------------------
    // PRODUCT CARDS
    // -----------------------------------------------------

    function renderRecommendedProducts(
        productIds,
        database
    ) {

        if (!productsContainer) return;


        const matchedProducts =
            productIds
                .map(function (id) {

                    return database[id];

                })
                .filter(Boolean);


        if (
            matchedProducts.length === 0
        ) {

            productsContainer.innerHTML = "";

            if (productEmpty) {
                productEmpty.classList.add("show");
            }

            return;
        }


        if (productEmpty) {
            productEmpty.classList.remove("show");
        }


        productsContainer.innerHTML =
            matchedProducts
                .map(function (product) {

                    return `
                        <article
                            class="recommendation-product-card"
                        >

                            <div
                                class="recommendation-product-image"
                            >

                                <img
                                    src="${product.image}"
                                    alt="${product.name}"
                                    loading="lazy"
                                >

                                <span
                                    class="product-recommendation-tag"
                                >
                                    For You
                                </span>

                            </div>


                            <div
                                class="recommendation-product-content"
                            >

                                <h3>
                                    ${product.name}
                                </h3>

                                <p>
                                    ${product.description}
                                </p>


                                <div
                                    class="recommendation-product-bottom"
                                >

                                    <span
                                        class="recommendation-product-price"
                                    >
                                        ₹${product.price}
                                    </span>


                                    <button
                                        type="button"
                                        class="add-recommended-product"
                                        data-product-id="${product.id}"
                                        aria-label="Add ${product.name} to cart"
                                    >

                                        <i
                                            class="fa-solid fa-plus"
                                        ></i>

                                    </button>

                                </div>

                            </div>

                        </article>
                    `;

                })
                .join("");


        attachCartButtons();

    }


    // -----------------------------------------------------
    // CART BUTTONS
    // -----------------------------------------------------

    function attachCartButtons() {

        const buttons =
            document.querySelectorAll(
                ".add-recommended-product"
            );


        buttons.forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const productId =
                        button.dataset.productId;


                    addToCart(productId);


                    button.innerHTML =
                        '<i class="fa-solid fa-check"></i>';


                    button.disabled = true;


                    setTimeout(
                        function () {

                            button.innerHTML =
                                '<i class="fa-solid fa-plus"></i>';

                            button.disabled = false;

                        },
                        1200
                    );

                }
            );

        });

    }


    // -----------------------------------------------------
    // ADD TO CART
    // -----------------------------------------------------

    function addToCart(productId) {

        const productDatabase =
            getProductDatabase();

        const product =
            productDatabase[productId];


        if (!product) return;


        let cart = [];


        try {

            cart =
                JSON.parse(
                    localStorage.getItem(
                        "glow360Cart"
                    )
                ) || [];

        } catch (error) {

            cart = [];

        }


        const existingProduct =
            cart.find(function (item) {

                return item.id === product.id;

            });


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({

                id: product.id,

                name: product.name,

                price: product.price,

                image: product.image,

                quantity: 1

            });

        }


        localStorage.setItem(
            "glow360Cart",
            JSON.stringify(cart)
        );


        updateCartCount();

    }


    // -----------------------------------------------------
    // UPDATE CART COUNT
    // -----------------------------------------------------

    function updateCartCount() {

        const cartCount =
            document.querySelector(
                ".cart-count"
            );


        if (!cartCount) return;


        let cart = [];


        try {

            cart =
                JSON.parse(
                    localStorage.getItem(
                        "glow360Cart"
                    )
                ) || [];

        } catch (error) {

            cart = [];

        }


        const totalItems =
            cart.reduce(
                function (total, item) {

                    return total +
                        Number(item.quantity || 0);

                },
                0
            );


        cartCount.textContent =
            totalItems;

    }


    // -----------------------------------------------------
    // SERVICE DATABASE
    // -----------------------------------------------------

    // function getServiceDatabase() {

    //     return {

    //         "glow-hydrating-facial": {

    //             id: "glow-hydrating-facial",

    //             name: "Glow Hydrating Facial",

    //             price: "1,499",

    //             image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmLlGBY_SpXXL1jGkBdurqtw19DqIWTDY_lkvvQ8m6uA&s=10",

    //             description:
    //                 "A refreshing facial designed to hydrate, nourish and restore natural skin glow."

    //         },


    //         "deep-cleansing-facial": {

    //             id: "deep-cleansing-facial",

    //             name: "Deep Cleansing Facial",

    //             price: "1,299",

    //             image: "assets/images/services/deep-cleansing.jpg",

    //             description:
    //                 "Deep pore cleansing treatment designed for fresh and balanced looking skin."

    //         },


    //         "balance-skin-facial": {

    //             id: "balance-skin-facial",

    //             name: "Balance Skin Facial",

    //             price: "1,399",

    //             image: "assets/images/services/balance-facial.jpg",

    //             description:
    //                 "A balanced facial experience designed for combination skin."

    //         },


    //         "sensitive-skin-facial": {

    //             id: "sensitive-skin-facial",

    //             name: "Sensitive Skin Facial",

    //             price: "1,499",

    //             image: "assets/images/services/sensitive-facial.jpg",

    //             description:
    //                 "A gentle beauty treatment created for delicate and sensitive skin."

    //         },


    //         "clarifying-facial": {

    //             id: "clarifying-facial",

    //             name: "Clarifying Facial",

    //             price: "1,599",

    //             image: "assets/images/services/clarifying-facial.jpg",

    //             description:
    //                 "A clarifying facial focused on refreshing congested and blemish-prone skin."

    //         },


    //         "brightening-facial": {

    //             id: "brightening-facial",

    //             name: "Brightening Facial",

    //             price: "1,699",

    //             image: "assets/images/services/brightening-facial.jpg",

    //             description:
    //                 "A brightening treatment designed to give your skin a fresh and radiant appearance."

    //         },


    //         "hydration-therapy": {

    //             id: "hydration-therapy",

    //             name: "Hydration Therapy",

    //             price: "1,799",

    //             image: "assets/images/services/hydration-therapy.jpg",

    //             description:
    //                 "A moisture-focused treatment for skin that needs extra hydration."

    //         },


    //         "age-defying-facial": {

    //             id: "age-defying-facial",

    //             name: "Age Defying Facial",

    //             price: "1,999",

    //             image: "assets/images/services/age-defying.jpg",

    //             description:
    //                 "A relaxing facial focused on nourishment and a refreshed appearance."

    //         },


    //         "luxury-hair-spa": {

    //             id: "luxury-hair-spa",

    //             name: "Luxury Hair Spa",

    //             price: "1,299",

    //             image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyzJObSaODqxJDpwNv9IK3sIbD7QpX7-hwEp7QYSdtIg&s=10",

    //             description:
    //                 "A nourishing hair spa designed to leave hair feeling soft, smooth and refreshed."

    //         },


    //         "hydrating-hair-spa": {

    //             id: "hydrating-hair-spa",

    //             name: "Hydrating Hair Spa",

    //             price: "1,399",

    //             image: "assets/images/services/hydrating-hair-spa.jpg",

    //             description:
    //                 "A moisture-rich hair treatment for soft and manageable hair."

    //         },


    //         "curl-care-hair-spa": {

    //             id: "curl-care-hair-spa",

    //             name: "Curl Care Hair Spa",

    //             price: "1,499",

    //             image: "assets/images/services/curl-care.jpg",

    //             description:
    //                 "A nourishing treatment specially designed for textured and curly hair."

    //         },


    //         "deep-nourishing-hair-spa": {

    //             id: "deep-nourishing-hair-spa",

    //             name: "Deep Nourishing Hair Spa",

    //             price: "1,599",

    //             image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6JbQAIKDerIygJuzuy-3-ofSIn_jVt6z_fUeJbavpRw&s=10",

    //             description:
    //                 "A rich conditioning experience for deeply nourished hair."

    //         },


    //         "hair-fall-treatment": {

    //             id: "hair-fall-treatment",

    //             name: "Hair Strength Treatment",

    //             price: "1,799",

    //             image: "assets/images/services/hair-treatment.jpg",

    //             description:
    //                 "A salon hair-care treatment focused on scalp care and stronger-looking hair."

    //         },


    //         "anti-frizz-hair-treatment": {

    //             id: "anti-frizz-hair-treatment",

    //             name: "Anti-Frizz Treatment",

    //             price: "1,699",

    //             image: "assets/images/services/anti-frizz.jpg",

    //             description:
    //                 "A smoothing treatment for a polished and manageable finish."

    //         },


    //         "hair-repair-treatment": {

    //             id: "hair-repair-treatment",

    //             name: "Hair Repair Treatment",

    //             price: "1,899",

    //             image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnEpM7eJzbHJWkkJzRFqUWEPUjQezvcedLpNtgDRkcvQ&s=10",

    //             description:
    //                 "A restorative salon treatment for hair that needs extra care."

    //         },


    //         "party-makeup": {

    //             id: "party-makeup",

    //             name: "Party Makeup",

    //             price: "2,499",

    //             image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSakGgiJGUBgoRWaOpmxz8tqbPEOdN03dO9eFnaifwVrQ&s=10",

    //             description:
    //                 "A polished makeup look designed for celebrations and special occasions."

    //         },


    //         "signature-nail-art": {

    //             id: "signature-nail-art",

    //             name: "Signature Nail Art",

    //             price: "899",

    //             image: "assets/images/services/nail-art.jpg",

    //             description:
    //                 "Elegant nail styling customized to your occasion and personal style."

    //         },


    //         "bridal-makeup": {

    //             id: "bridal-makeup",

    //             name: "Bridal Makeup",

    //             price: "8,999",

    //             image: "assets/images/services/bridal-makeup.jpg",

    //             description:
    //                 "A personalized bridal makeup experience for your special day."

    //         },


    //         "bridal-hairstyle": {

    //             id: "bridal-hairstyle",

    //             name: "Bridal Hairstyle",

    //             price: "3,999",

    //             image: "assets/images/services/bridal-hairstyle.jpg",

    //             description:
    //                 "Elegant bridal hairstyling designed around your outfit and overall look."

    //         },


    //         "pre-bridal-facial": {

    //             id: "pre-bridal-facial",

    //             name: "Pre-Bridal Facial",

    //             price: "2,499",

    //             image: "assets/images/services/pre-bridal.jpg",

    //             description:
    //                 "A relaxing pre-bridal skincare session to help you prepare for your big day."

    //         }

    //     };

    // }

    function getServiceDatabase() {

    return {

        "glow-hydrating-facial": {
            id: "glow-hydrating-facial",
            name: "Glow Hydrating Facial",
            price: "1,499",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmLlGBY_SpXXL1jGkBdurqtw19DqIWTDY_lkvvQ8m6uA&s=10",
            description: "A refreshing facial designed to hydrate, nourish and restore natural skin glow."
        },

        "deep-cleansing-facial": {
            id: "deep-cleansing-facial",
            name: "Deep Cleansing Facial",
            price: "1,299",
            image: "assets/images/services/deep-cleansing.jpg",
            description: "Deep pore cleansing treatment designed for fresh and balanced looking skin."
        },

        "luxury-hair-spa": {
            id: "luxury-hair-spa",
            name: "Luxury Hair Spa",
            price: "1,299",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyzJObSaODqxJDpwNv9IK3sIbD7QpX7-hwEp7QYSdtIg&s=10",
            description: "A nourishing hair spa designed to leave hair feeling soft, smooth and refreshed."
        },

        "hydrating-hair-spa": {
            id: "hydrating-hair-spa",
            name: "Hydrating Hair Spa",
            price: "1,399",
            image: "assets/images/services/hydrating-hair-spa.jpg",
            description: "A moisture-rich hair treatment for soft and manageable hair."
        },

        "hair-fall-treatment": {
            id: "hair-fall-treatment",
            name: "Hair Strength Treatment",
            price: "1,799",
            image: "assets/images/services/hair-treatment.jpg",
            description: "A salon hair-care treatment focused on scalp care and stronger-looking hair."
        },

        "signature-nail-art": {
            id: "signature-nail-art",
            name: "Signature Nail Art",
            price: "899",
            image: "assets/images/services/nail-art.jpg",
            description: "Elegant nail styling customized to your occasion and personal style."
        },

        "party-makeup": {
            id: "party-makeup",
            name: "Party Makeup",
            price: "2,499",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSakGgiJGUBgoRWaOpmxz8tqbPEOdN03dO9eFnaifwVrQ&s=10",
            description: "A polished makeup look designed for celebrations and special occasions."
        },

        "bridal-makeup": {
            id: "bridal-makeup",
            name: "Bridal Makeup",
            price: "8,999",
            image: "assets/images/services/bridal-makeup.jpg",
            description: "A personalized bridal makeup experience for your special day."
        },

        "bridal-hairstyle": {
            id: "bridal-hairstyle",
            name: "Bridal Hairstyle",
            price: "3,999",
            image: "assets/images/services/bridal-hairstyle.jpg",
            description: "Elegant bridal hairstyling designed around your outfit and overall look."
        },

        "pre-bridal-facial": {
            id: "pre-bridal-facial",
            name: "Pre-Bridal Facial",
            price: "2,499",
            image: "assets/images/services/pre-bridal.jpg",
            description: "A relaxing pre-bridal skincare session to help you prepare for your big day."
        }

    };

}


    // -----------------------------------------------------
    // PRODUCT DATABASE
    // -----------------------------------------------------

    function getProductDatabase() {

        return {

            "hydrating-face-serum": {

                id: "hydrating-face-serum",

                name: "Hydrating Face Serum",

                price: "799",

                image: "assets/images/products/hydrating-serum.jpg",

                description:
                    "A lightweight serum for a fresh and hydrated skin feel."

            },


            "oil-control-face-wash": {

                id: "oil-control-face-wash",

                name: "Oil Control Face Wash",

                price: "499",

                image: "assets/images/products/oil-control-facewash.jpg",

                description:
                    "A refreshing daily cleanser for a clean skin feel."

            },


            "balancing-face-serum": {

                id: "balancing-face-serum",

                name: "Balancing Face Serum",

                price: "899",

                image: "assets/images/products/balancing-serum.jpg",

                description:
                    "A lightweight skincare essential for a balanced routine."

            },


            "daily-glow-moisturizer": {

                id: "daily-glow-moisturizer",

                name: "Daily Glow Moisturizer",

                price: "649",

                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE3YllYUEblAujsuSnRv-KgdAVjk_FnEfnRX2HgByddw&s",

                description:
                    "A daily moisturizer for a soft and comfortable skin feel."

            },


            "gentle-skin-cleanser": {

                id: "gentle-skin-cleanser",

                name: "Gentle Skin Cleanser",

                price: "599",

                image: "assets/images/products/gentle-cleanser.jpg",

                description:
                    "A mild cleanser designed for a simple and gentle skincare routine."

            },


            "acne-care-serum": {

                id: "acne-care-serum",

                name: "Acne Care Serum",

                price: "899",

                image: "assets/images/products/acne-serum.jpg",

                description:
                    "A targeted skincare serum for a balanced-looking complexion."

            },


            "vitamin-c-serum": {

                id: "vitamin-c-serum",

                name: "Vitamin C Glow Serum",

                price: "999",

                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnYJwG7ajR4t5Zqc8ACuDpgWUV7lqPDmk7RuXY4VTZHQ&s=10",

                description:
                    "A glow-focused serum for a bright and refreshed-looking complexion."

            },


            "deep-hydration-cream": {

                id: "deep-hydration-cream",

                name: "Deep Hydration Cream",

                price: "749",

                image: "assets/images/products/hydration-cream.jpg",

                description:
                    "A rich moisturizer for a comfortable hydrated skin feel."

            },


            "brightening-serum": {

                id: "brightening-serum",

                name: "Brightening Serum",

                price: "1,099",

                image: "assets/images/products/brightening-serum.jpg",

                description:
                    "A lightweight serum for a radiant-looking complexion."

            },


            "renewal-face-serum": {

                id: "renewal-face-serum",

                name: "Renewal Face Serum",

                price: "1,199",

                image: "assets/images/products/renewal-serum.jpg",

                description:
                    "A nourishing addition to a complete evening skincare routine."

            },


            "smooth-hair-serum": {

                id: "smooth-hair-serum",

                name: "Smooth Hair Serum",

                price: "699",

                image: "assets/images/products/hair-serum.jpg",

                description:
                    "A lightweight finishing serum for smooth and manageable hair."

            },


            "wave-defining-cream": {

                id: "wave-defining-cream",

                name: "Wave Defining Cream",

                price: "799",

                image: "assets/images/products/wave-cream.jpg",

                description:
                    "A styling cream designed to enhance natural waves."

            },


            "curl-defining-cream": {

                id: "curl-defining-cream",

                name: "Curl Defining Cream",

                price: "849",

                image: "assets/images/products/curl-cream.jpg",

                description:
                    "A nourishing styling cream for defined-looking curls."

            },


            "deep-nourishment-mask": {

                id: "deep-nourishment-mask",

                name: "Deep Nourishment Hair Mask",

                price: "899",

                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvIahRb4ydvPn3AI5mN0JFzdefu8K5FDI1GaQxDOkQuA&s=10",

                description:
                    "A rich hair mask for a soft and nourished hair feel."

            },


            "scalp-strengthening-serum": {

                id: "scalp-strengthening-serum",

                name: "Scalp Care Serum",

                price: "999",

                image: "assets/images/products/scalp-serum.jpg",

                description:
                    "A scalp-focused serum for a complete hair-care routine."

            },


            "deep-hydration-hair-mask": {

                id: "deep-hydration-hair-mask",

                name: "Deep Hydration Hair Mask",

                price: "849",

                image: "assets/images/products/hydration-hair-mask.jpg",

                description:
                    "A rich conditioning mask for dry-feeling hair."

            },


            "anti-frizz-serum": {

                id: "anti-frizz-serum",

                name: "Anti-Frizz Hair Serum",

                price: "749",

                image: "assets/images/products/anti-frizz-serum.jpg",

                description:
                    "A smoothing serum for a polished and manageable finish."

            },


            "bond-repair-hair-mask": {

                id: "bond-repair-hair-mask",

                name: "Bond Repair Hair Mask",

                price: "1,099",

                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaw0SghKKQyU2J3jXP9pdYK_6KtKmcqUowmOdEhUXtKA&s",

                description:
                    "A restorative hair mask for hair that needs extra nourishment."

            }

        };

    }


    // -----------------------------------------------------
    // FORMAT VALUES
    // -----------------------------------------------------

    function formatValue(value) {

        if (!value) {
            return "Not specified";
        }


        return value

            .replace(/-/g, " ")

            .replace(/\b\w/g, function (letter) {

                return letter.toUpperCase();

            });

    }


    // -----------------------------------------------------
    // FORMAT BUDGET
    // -----------------------------------------------------

    function formatBudget(value) {

        const budgetMap = {

            "under-1000":
                "Under ₹1,000",

            "1000-2500":
                "₹1,000 – ₹2,500",

            "2500-5000":
                "₹2,500 – ₹5,000",

            "5000-plus":
                "₹5,000+"

        };


        return budgetMap[value] ||
            "Not specified";

    }


    // -----------------------------------------------------
    // EMPTY STATE
    // -----------------------------------------------------

    function showEmptyState() {

        if (profileSummary) {

            profileSummary.innerHTML = `

                <div class="recommendation-empty show">

                    <i class="fa-solid fa-wand-magic-sparkles"></i>

                    <h3>
                        Take the Beauty Quiz first
                    </h3>

                    <p>
                        Answer a few simple questions
                        and we'll create your personalized
                        beauty recommendations.
                    </p>

                    <a
                        href="beauty-quiz.html"
                        class="btn btn-primary"
                    >
                        Start Beauty Quiz
                    </a>

                </div>

            `;

        }


        if (servicesContainer) {
            servicesContainer.innerHTML = "";
        }


        if (productsContainer) {
            productsContainer.innerHTML = "";
        }

    }


    // -----------------------------------------------------
    // INITIAL CART COUNT
    // -----------------------------------------------------

    updateCartCount();

});


