// =========================================================
// GLOW360 - SERVICE DETAILS
// Dynamic Service Details - Frontend Version
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       1. SERVICE DATABASE
       ===================================================== */

    const services = {

        "glow-hydrating-facial": {
            title: "Glow Hydrating Facial",
            category: "SKIN CARE",
            badge: "Popular",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmLlGBY_SpXXL1jGkBdurqtw19DqIWTDY_lkvvQ8m6uA&s=10",
            rating: "4.9",
            reviews: "128",
            duration: "60 Minutes",
            price: "₹1,499",

            description:
                "Deep hydration treatment designed to refresh tired-looking skin and restore a natural healthy glow.",

            longDescription:
                "Experience a relaxing professional facial designed to deeply cleanse, hydrate and refresh your skin. Our beauty expert begins with gentle cleansing followed by exfoliation, massage and a nourishing hydration treatment.",

            benefits: [
                {
                    icon: "fa-droplet",
                    text: "Deep Hydration"
                },
                {
                    icon: "fa-sparkles",
                    text: "Natural Glow"
                },
                {
                    icon: "fa-leaf",
                    text: "Fresh Skin"
                },
                {
                    icon: "fa-heart",
                    text: "Relaxing Experience"
                }
            ],

            included: [
                "Skin cleansing",
                "Exfoliation",
                "Face massage",
                "Hydration mask",
                "Finishing care"
            ]
        },


        "luxury-hair-spa": {
            title: "Luxury Hair Spa",
            category: "HAIR CARE",
            badge: "Bestseller",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyzJObSaODqxJDpwNv9IK3sIbD7QpX7-hwEp7QYSdtIg&s=10",
            rating: "4.8",
            reviews: "96",
            duration: "75 Minutes",
            price: "₹1,799",

            description:
                "A nourishing hair spa experience designed to restore softness, shine and healthy-looking hair.",

            longDescription:
                "Give your hair the care it deserves with our relaxing luxury hair spa. The treatment combines cleansing, nourishing products, scalp massage and conditioning for a smoother and healthier finish.",

            benefits: [
                {
                    icon: "fa-droplet",
                    text: "Deep Conditioning"
                },
                {
                    icon: "fa-spa",
                    text: "Scalp Relaxation"
                },
                {
                    icon: "fa-sparkles",
                    text: "Healthy Shine"
                },
                {
                    icon: "fa-leaf",
                    text: "Hair Nourishment"
                }
            ],

            included: [
                "Hair cleansing",
                "Scalp massage",
                "Hair mask",
                "Deep conditioning",
                "Finishing treatment"
            ]
        },


        "signature-nail-art": {
            title: "Signature Nail Art",
            category: "NAILS",
            badge: "Trending",
            image: "assets/images/services/nails.jpg",
            rating: "4.9",
            reviews: "84",
            duration: "60 Minutes",
            price: "₹999",

            description:
                "Creative and elegant nail styling designed to complete your beauty look.",

            longDescription:
                "Choose from elegant, minimal or statement nail designs created by our professional nail artists. Every session includes nail preparation and a customized finish.",

            benefits: [
                {
                    icon: "fa-hand-sparkles",
                    text: "Creative Designs"
                },
                {
                    icon: "fa-gem",
                    text: "Premium Finish"
                },
                {
                    icon: "fa-heart",
                    text: "Customized Style"
                },
                {
                    icon: "fa-sparkles",
                    text: "Long-Lasting Look"
                }
            ],

            included: [
                "Nail preparation",
                "Cuticle care",
                "Base application",
                "Custom nail art",
                "Finishing coat"
            ]
        },


        "party-makeup": {
            title: "Party Makeup",
            category: "MAKEUP",
            badge: "Popular",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSakGgiJGUBgoRWaOpmxz8tqbPEOdN03dO9eFnaifwVrQ&s=10",
            rating: "4.8",
            reviews: "112",
            duration: "90 Minutes",
            price: "₹2,499",

            description:
                "Elegant party makeup customized to your outfit, occasion and personal style.",

            longDescription:
                "Get camera-ready for your special event with professionally customized party makeup. Our beauty experts create a polished look that complements your features and outfit.",

            benefits: [
                {
                    icon: "fa-face-smile",
                    text: "Customized Look"
                },
                {
                    icon: "fa-sparkles",
                    text: "Flawless Finish"
                },
                {
                    icon: "fa-camera",
                    text: "Photo Ready"
                },
                {
                    icon: "fa-heart",
                    text: "Personal Styling"
                }
            ],

            included: [
                "Skin preparation",
                "Base makeup",
                "Eye makeup",
                "Lip styling",
                "Final touch-up"
            ]
        },


        "bridal-makeup": {
            title: "Bridal Makeup",
            category: "BRIDAL",
            badge: "Premium",
            image: "assets/images/services/bridal.jpg",
            rating: "5.0",
            reviews: "156",
            duration: "150 Minutes",
            price: "₹8,999",

            description:
                "A personalized bridal beauty experience designed to make your special day unforgettable.",

            longDescription:
                "Our bridal makeup experience is carefully customized around your outfit, jewellery, event style and personal preferences. From skin preparation to final touch-ups, every detail is planned for your special day.",

            benefits: [
                {
                    icon: "fa-crown",
                    text: "Bridal Styling"
                },
                {
                    icon: "fa-sparkles",
                    text: "Premium Makeup"
                },
                {
                    icon: "fa-camera",
                    text: "Photo Ready"
                },
                {
                    icon: "fa-heart",
                    text: "Personalized Look"
                }
            ],

            included: [
                "Skin preparation",
                "HD makeup",
                "Eye styling",
                "Lip styling",
                "Final bridal touch-up"
            ]
        },

        "deep-cleansing-facial": {
            title: "Deep Cleansing Facial",
            category: "SKIN CARE",
            badge: "Recommended",
            image: "assets/images/services/deep-cleansing.jpg",
            rating: "4.8",
            reviews: "90",
            duration: "60 Minutes",
            price: "₹1,299",

            description:
                "Deep pore cleansing treatment designed for fresh and balanced looking skin.",

            longDescription:
                "Enjoy a refreshing facial treatment designed to cleanse the skin and leave it feeling fresh and balanced.",

            benefits: [
                { icon: "fa-droplet", text: "Deep Cleansing" },
                { icon: "fa-sparkles", text: "Fresh Skin" },
                { icon: "fa-leaf", text: "Skin Refreshing" },
                { icon: "fa-heart", text: "Relaxing Experience" }
            ],

            included: [
                "Skin cleansing",
                "Exfoliation",
                "Face massage",
                "Face mask",
                "Finishing care"
            ]
        },


        "hydrating-hair-spa": {
            title: "Hydrating Hair Spa",
            category: "HAIR CARE",
            badge: "Recommended",
            image: "assets/images/services/hydrating-hair-spa.jpg",
            rating: "4.8",
            reviews: "85",
            duration: "75 Minutes",
            price: "₹1,399",

            description:
                "A moisture-rich hair treatment for soft and manageable hair.",

            longDescription:
                "Give your hair extra moisture and nourishment with this relaxing hair spa treatment designed for soft and manageable hair.",

            benefits: [
                { icon: "fa-droplet", text: "Deep Hydration" },
                { icon: "fa-spa", text: "Scalp Relaxation" },
                { icon: "fa-sparkles", text: "Soft Hair" },
                { icon: "fa-leaf", text: "Hair Nourishment" }
            ],

            included: [
                "Hair cleansing",
                "Scalp massage",
                "Hydrating hair mask",
                "Conditioning",
                "Finishing treatment"
            ]
        },


        "hair-fall-treatment": {
            title: "Hair Strength Treatment",
            category: "HAIR CARE",
            badge: "Recommended",
            image: "assets/images/services/hair-treatment.jpg",
            rating: "4.8",
            reviews: "92",
            duration: "60 Minutes",
            price: "₹1,799",

            description:
                "A salon hair-care treatment focused on scalp care and stronger-looking hair.",

            longDescription:
                "A nourishing hair-care experience focused on scalp care and conditioning to leave your hair feeling refreshed.",

            benefits: [
                { icon: "fa-leaf", text: "Scalp Care" },
                { icon: "fa-heart", text: "Hair Nourishment" },
                { icon: "fa-sparkles", text: "Healthy Appearance" },
                { icon: "fa-droplet", text: "Conditioning Care" }
            ],

            included: [
                "Hair and scalp assessment",
                "Hair cleansing",
                "Scalp massage",
                "Nourishing treatment",
                "Finishing care"
            ]
        },


        "bridal-hairstyle": {
            title: "Bridal Hairstyle",
            category: "BRIDAL",
            badge: "Premium",
            image: "assets/images/services/bridal-hairstyle.jpg",
            rating: "4.9",
            reviews: "105",
            duration: "90 Minutes",
            price: "₹3,999",

            description:
                "Elegant bridal hairstyling designed around your outfit and overall look.",

            longDescription:
                "Complete your bridal look with elegant hairstyling customized to your outfit, jewellery and personal preferences.",

            benefits: [
                { icon: "fa-crown", text: "Bridal Styling" },
                { icon: "fa-sparkles", text: "Elegant Hairstyle" },
                { icon: "fa-heart", text: "Customized Look" },
                { icon: "fa-camera", text: "Photo Ready" }
            ],

            included: [
                "Hair preparation",
                "Hairstyle consultation",
                "Bridal hairstyling",
                "Hair accessories setting",
                "Final touch-up"
            ]
        },


        "pre-bridal-facial": {
            title: "Pre-Bridal Facial",
            category: "BRIDAL",
            badge: "Premium",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxXvwVN8368cEgu2zoPsvbXoXxrB1vqe6-FWKexiUH0Q&s=10",
            rating: "4.9",
            reviews: "118",
            duration: "75 Minutes",
            price: "₹2,499",

            description:
                "A relaxing pre-bridal skincare session to help you prepare for your big day.",

            longDescription:
                "Enjoy a relaxing skincare session designed as part of your pre-bridal beauty preparation.",

            benefits: [
                { icon: "fa-sparkles", text: "Fresh Appearance" },
                { icon: "fa-droplet", text: "Skin Hydration" },
                { icon: "fa-heart", text: "Relaxing Care" },
                { icon: "fa-crown", text: "Bridal Preparation" }
            ],

            included: [
                "Skin cleansing",
                "Gentle exfoliation",
                "Face massage",
                "Nourishing mask",
                "Finishing care"
            ]
        }

    };

    


    /* =====================================================
       2. GET SERVICE ID FROM URL
       ===================================================== */

    const params =
        new URLSearchParams(window.location.search);

    const serviceId =
        params.get("id") || "glow-hydrating-facial";


    const service =
        services[serviceId];


    /* =====================================================
       3. INVALID SERVICE
       ===================================================== */

    if (!service) {

        showServiceNotFound();

        return;

    }


    /* =====================================================
       4. LOAD SERVICE DATA
       ===================================================== */

    loadService(service, serviceId);


    /* =====================================================
       5. WISHLIST
       ===================================================== */

    setupWishlist(serviceId);


    /* =====================================================
       6. ADD TO CART
       ===================================================== */

    setupCart(service, serviceId);


    /* =====================================================
       7. BOOKING BUTTON
       ===================================================== */

    setupBooking(serviceId);


    /* =====================================================
       8. CART COUNT
       ===================================================== */

    updateCartCount();

});


/* =========================================================
   LOAD SERVICE
   ========================================================= */

function loadService(service, serviceId) {

    const image =
        document.getElementById("serviceImage");

    const badge =
        document.getElementById("serviceBadge");

    const category =
        document.getElementById("serviceCategory");

    const title =
        document.getElementById("serviceTitle");

    const rating =
        document.getElementById("serviceRating");

    const description =
        document.getElementById("serviceDescription");

    const duration =
        document.getElementById("serviceDuration");

    const price =
        document.getElementById("servicePrice");

    const longDescription =
        document.getElementById(
            "serviceLongDescription"
        );


    if (image) {

        image.src = service.image;

        image.alt = service.title;

    }


    if (badge) {

        badge.textContent = service.badge;

    }


    if (category) {

        category.textContent = service.category;

    }


    if (title) {

        title.textContent = service.title;

    }


    if (rating) {

        rating.textContent = service.rating;

    }


    if (description) {

        description.textContent =
            service.description;

    }


    if (duration) {

        duration.textContent =
            service.duration;

    }


    if (price) {

        price.textContent =
            service.price;

    }


    if (longDescription) {

        longDescription.textContent =
            service.longDescription;

    }


    /* -----------------------------------------------------
       Breadcrumb
       ----------------------------------------------------- */

    const breadcrumb =
        document.getElementById(
            "breadcrumbService"
        );


    if (breadcrumb) {

        breadcrumb.textContent =
            service.title;

    }


    /* -----------------------------------------------------
       Page Title
       ----------------------------------------------------- */

    document.title =
        `${service.title} | Glow360`;


    /* -----------------------------------------------------
       Benefits
       ----------------------------------------------------- */

    const benefitsList =
        document.getElementById(
            "benefitsList"
        );


    if (benefitsList) {

        benefitsList.innerHTML =
            service.benefits
                .map(function (benefit) {

                    return `

                        <div class="benefit-item">

                            <i class="fa-solid ${benefit.icon}"></i>

                            <span>
                                ${benefit.text}
                            </span>

                        </div>

                    `;

                })
                .join("");

    }


    /* -----------------------------------------------------
       Included Services
       ----------------------------------------------------- */

    const includedList =
        document.getElementById(
            "includedList"
        );


    if (includedList) {

        includedList.innerHTML =
            service.included
                .map(function (item) {

                    return `

                        <li>

                            <i class="fa-solid fa-check"></i>

                            ${item}

                        </li>

                    `;

                })
                .join("");

    }


    /* -----------------------------------------------------
       Booking URL
       ----------------------------------------------------- */

    const bookingButtons =
        document.querySelectorAll(
            'a[href="booking.html"]'
        );


    bookingButtons.forEach(function (button) {

        button.href =
            `booking.html?service=${encodeURIComponent(serviceId)}`;

    });

}


/* =========================================================
   WISHLIST
   ========================================================= */

function setupWishlist(serviceId) {

    const button =
        document.getElementById(
            "wishlistButton"
        );


    if (!button) return;


    let wishlist =
        getWishlist();


    updateWishlistUI(
        button,
        wishlist.includes(serviceId)
    );


    button.addEventListener(
        "click",
        function () {

            wishlist =
                getWishlist();


            const index =
                wishlist.indexOf(serviceId);


            if (index === -1) {

                wishlist.push(serviceId);

                showToast(
                    "Added to your wishlist ❤️",
                    "success"
                );

            } else {

                wishlist.splice(
                    index,
                    1
                );

                showToast(
                    "Removed from wishlist",
                    "info"
                );

            }


            localStorage.setItem(
                "glow360Wishlist",
                JSON.stringify(wishlist)
            );


            updateWishlistUI(
                button,
                wishlist.includes(serviceId)
            );

        }
    );

}


/* =========================================================
   WISHLIST UI
   ========================================================= */

function updateWishlistUI(
    button,
    active
) {

    const icon =
        button.querySelector("i");


    if (active) {

        button.classList.add(
            "active"
        );


        if (icon) {

            icon.classList.remove(
                "fa-regular"
            );

            icon.classList.add(
                "fa-solid"
            );

        }

    } else {

        button.classList.remove(
            "active"
        );


        if (icon) {

            icon.classList.remove(
                "fa-solid"
            );

            icon.classList.add(
                "fa-regular"
            );

        }

    }

}


/* =========================================================
   GET WISHLIST
   ========================================================= */

function getWishlist() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "glow360Wishlist"
            )
        ) || [];

    } catch (error) {

        return [];

    }

}


/* =========================================================
   CART
   ========================================================= */

function setupCart(
    service,
    serviceId
) {

    const button =
        document.getElementById(
            "addToCartBtn"
        );


    if (!button) return;


    button.addEventListener(
        "click",
        function () {

            let cart =
                getCart();


            const existingItem =
                cart.find(function (item) {

                    return item.id === serviceId;

                });


            if (existingItem) {

                existingItem.quantity += 1;

            } else {

                cart.push({

                    id: serviceId,

                    name: service.title,

                    price: service.price,

                    image: service.image,

                    quantity: 1

                });

            }


            localStorage.setItem(
                "glow360Cart",
                JSON.stringify(cart)
            );


            updateCartCount();


            window.dispatchEvent(
                new Event("cartUpdated")
            );


            showToast(
                `${service.title} added to cart 🛍️`,
                "success"
            );

        }
    );

}


/* =========================================================
   GET CART
   ========================================================= */

function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "glow360Cart"
            )
        ) || [];

    } catch (error) {

        return [];

    }

}


/* =========================================================
   CART COUNT
   ========================================================= */

function updateCartCount() {

    const cartCount =
        document.querySelector(
            ".cart-count"
        );


    if (!cartCount) return;


    const cart =
        getCart();


    const total =
        cart.reduce(
            function (sum, item) {

                return sum +
                    Number(
                        item.quantity || 1
                    );

            },
            0
        );


    cartCount.textContent =
        total;

}


/* =========================================================
   BOOKING
   ========================================================= */

function setupBooking(serviceId) {

    const button =
        document.getElementById(
            "bookServiceBtn"
        );


    if (!button) return;


    button.href =
        `booking.html?service=${encodeURIComponent(serviceId)}`;

}


/* =========================================================
   SERVICE NOT FOUND
   ========================================================= */

function showServiceNotFound() {

    const title =
        document.getElementById(
            "serviceTitle"
        );


    if (title) {

        title.textContent =
            "Service Not Found";

    }


    const description =
        document.getElementById(
            "serviceDescription"
        );


    if (description) {

        description.textContent =
            "Sorry, the service you are looking for is not available.";

    }


    const actions =
        document.querySelector(
            ".service-actions"
        );


    if (actions) {

        actions.innerHTML = `

            <a
                href="services.html"
                class="btn btn-primary"
            >
                <i class="fa-solid fa-arrow-left"></i>

                Back to Services

            </a>

        `;

    }

}


/* =========================================================
   TOAST
   ========================================================= */

function showToast(
    message,
    type = "info"
) {

    const oldToast =
        document.querySelector(
            ".glow360-toast"
        );


    if (oldToast) {

        oldToast.remove();

    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        `glow360-toast ${type}`;


    const icon =
        type === "success"
            ? "fa-circle-check"
            : "fa-circle-info";


    toast.innerHTML = `

        <i class="fa-solid ${icon}"></i>

        <span>
            ${message}
        </span>

        <button
            type="button"
            aria-label="Close notification"
        >

            <i class="fa-solid fa-xmark"></i>

        </button>

    `;


    document.body.appendChild(
        toast
    );


    const closeButton =
        toast.querySelector(
            "button"
        );


    closeButton.addEventListener(
        "click",
        function () {

            toast.remove();

        }
    );


    requestAnimationFrame(
        function () {

            toast.classList.add(
                "show"
            );

        }
    );


    setTimeout(
        function () {

            if (
                toast &&
                toast.parentNode
            ) {

                toast.classList.remove(
                    "show"
                );

                setTimeout(
                    function () {

                        if (
                            toast.parentNode
                        ) {

                            toast.remove();

                        }

                    },
                    300
                );

            }

        },
        3000
    );

}