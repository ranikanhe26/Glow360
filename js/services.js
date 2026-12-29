document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GLOW360 - SERVICES JAVASCRIPT
       ===================================================== */


    /* =====================================================
       1. WISHLIST
       ===================================================== */

    const wishlistButtons =
        document.querySelectorAll(".wishlist-btn");


    function getWishlist() {

        try {

            return JSON.parse(
                localStorage.getItem("glow360Wishlist")
            ) || [];

        } catch (error) {

            console.error(
                "Wishlist loading error:",
                error
            );

            return [];

        }

    }


    function saveWishlist(wishlist) {

        localStorage.setItem(
            "glow360Wishlist",
            JSON.stringify(wishlist)
        );

    }


    function updateWishlistButton(
        button,
        isActive
    ) {

        const icon =
            button.querySelector("i");


        if (isActive) {

            button.classList.add("active");

            if (icon) {

                icon.classList.remove(
                    "fa-regular"
                );

                icon.classList.add(
                    "fa-solid"
                );

            }

            button.setAttribute(
                "aria-label",
                "Remove from wishlist"
            );

        } else {

            button.classList.remove("active");

            if (icon) {

                icon.classList.remove(
                    "fa-solid"
                );

                icon.classList.add(
                    "fa-regular"
                );

            }

            button.setAttribute(
                "aria-label",
                "Add to wishlist"
            );

        }

    }


    wishlistButtons.forEach(
        function (button) {

            const card =
                button.closest(".service-card");

            if (!card) return;


            const serviceId =
                getServiceId(card);


            const wishlist =
                getWishlist();


            updateWishlistButton(
                button,
                wishlist.includes(serviceId)
            );


            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    event.stopPropagation();


                    let currentWishlist =
                        getWishlist();


                    const index =
                        currentWishlist.indexOf(
                            serviceId
                        );


                    if (index === -1) {

                        currentWishlist.push(
                            serviceId
                        );


                        updateWishlistButton(
                            button,
                            true
                        );


                        showToast(
                            "Added to your wishlist ❤️",
                            "success"
                        );

                    } else {

                        currentWishlist.splice(
                            index,
                            1
                        );


                        updateWishlistButton(
                            button,
                            false
                        );


                        showToast(
                            "Removed from wishlist",
                            "info"
                        );

                    }


                    saveWishlist(
                        currentWishlist
                    );

                }
            );

        }
    );


    /* =====================================================
       2. SERVICE ID
       ===================================================== */

    function getServiceId(card) {

        const link =
            card.querySelector(
                ".service-btn"
            );


        if (!link) {

            return (
                card.dataset.serviceId ||
                card
                    .querySelector("h3")
                    ?.textContent
                    .trim()
                    .toLowerCase()
                    .replace(
                        /[^a-z0-9]+/g,
                        "-"
                    )
                    .replace(
                        /^-|-$/g,
                        ""
                    ) ||
                "unknown-service"
            );

        }


        try {

            const url =
                new URL(
                    link.href,
                    window.location.href
                );


            const id =
                url.searchParams.get("id");


            if (id) {

                return id;

            }

        } catch (error) {

            console.warn(
                "Unable to read service ID",
                error
            );

        }


        return "unknown-service";

    }


    /* =====================================================
       3. SERVICE FILTERING
       ===================================================== */

    const filterButtons =
        document.querySelectorAll(
            "[data-service-filter]"
        );


    const serviceCards =
        document.querySelectorAll(
            ".service-card"
        );


    if (
        filterButtons.length > 0 &&
        serviceCards.length > 0
    ) {

        filterButtons.forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const filter =
                            button.dataset
                                .serviceFilter;


                        filterButtons.forEach(
                            function (btn) {

                                btn.classList.remove(
                                    "active"
                                );

                            }
                        );


                        button.classList.add(
                            "active"
                        );


                        serviceCards.forEach(
                            function (card) {

                                const category =
                                    card.dataset.category;


                                if (
                                    filter === "all" ||
                                    filter === category
                                ) {

                                    card.style.display =
                                        "";

                                } else {

                                    card.style.display =
                                        "none";

                                }

                            }
                        );

                    }
                );

            }
        );

    }


    /* =====================================================
       4. SMOOTH SCROLL
       ===================================================== */

    const serviceLinks =
        document.querySelectorAll(
            'a[href="#all-services"]'
        );


    serviceLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const target =
                        document.getElementById(
                            "all-services"
                        );


                    if (!target) return;


                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        }
    );


    /* =====================================================
       5. SERVICE CARD CLICK
       ===================================================== */

    serviceCards.forEach(
        function (card) {

            const detailsLink =
                card.querySelector(
                    ".service-btn"
                );


            if (!detailsLink) return;


            card.addEventListener(
                "click",
                function (event) {

                    /*
                     * Don't trigger when user
                     * clicks wishlist.
                     */

                    if (
                        event.target.closest(
                            ".wishlist-btn"
                        )
                    ) {

                        return;

                    }


                    /*
                     * Don't interfere with
                     * actual link click.
                     */

                    if (
                        event.target.closest(
                            "a"
                        )
                    ) {

                        return;

                    }


                    detailsLink.click();

                }
            );

        }
    );


    /* =====================================================
       6. TOAST NOTIFICATION
       ===================================================== */

    function showToast(
        message,
        type = "info"
    ) {

        /*
         * Remove old toast
         */

        const oldToast =
            document.querySelector(
                ".glow360-toast"
            );


        if (oldToast) {

            oldToast.remove();

        }


        const toast =
            document.createElement("div");


        toast.className =
            "glow360-toast " + type;


        let icon =
            "fa-circle-info";


        if (type === "success") {

            icon =
                "fa-circle-check";

        }


        if (type === "error") {

            icon =
                "fa-circle-exclamation";

        }


        toast.innerHTML = `

            <i class="fa-solid ${icon}"></i>

            <span>${message}</span>

            <button
                type="button"
                aria-label="Close notification"
            >
                <i class="fa-solid fa-xmark"></i>
            </button>

        `;


        document.body.appendChild(toast);


        const closeButton =
            toast.querySelector("button");


        closeButton.addEventListener(
            "click",
            function () {

                removeToast(toast);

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

                removeToast(toast);

            },
            3000
        );

    }


    function removeToast(toast) {

        if (!toast) return;


        toast.classList.remove(
            "show"
        );


        setTimeout(
            function () {

                if (toast.parentNode) {

                    toast.remove();

                }

            },
            300
        );

    }


    /* =====================================================
       7. CART COUNT
       ===================================================== */

    function updateCartCount() {

        const cartCount =
            document.querySelector(
                ".cart-count"
            );


        if (!cartCount) return;


        try {

            const cart =
                JSON.parse(
                    localStorage.getItem(
                        "glow360Cart"
                    )
                ) || [];


            let totalItems = 0;


            cart.forEach(
                function (item) {

                    totalItems +=
                        Number(
                            item.quantity || 1
                        );

                }
            );


            cartCount.textContent =
                totalItems;


            if (totalItems > 0) {

                cartCount.classList.add(
                    "has-items"
                );

            } else {

                cartCount.classList.remove(
                    "has-items"
                );

            }

        } catch (error) {

            cartCount.textContent = "0";

        }

    }


    updateCartCount();


    /* =====================================================
       8. CUSTOM EVENT
       ===================================================== */

    window.addEventListener(
        "cartUpdated",
        function () {

            updateCartCount();

        }
    );


    /* =====================================================
       9. SERVICE DATA HELPER
       ===================================================== */

    window.Glow360Services = {

        getServiceId: getServiceId,

        getWishlist: getWishlist,

        saveWishlist: saveWishlist,

        updateCartCount: updateCartCount,

        showToast: showToast

    };


    /* =====================================================
       10. PAGE READY
       ===================================================== */

    document.body.classList.add(
        "services-page-ready"
    );

});