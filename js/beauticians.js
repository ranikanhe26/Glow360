
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GLOW360 - BEAUTICIANS JAVASCRIPT
       ===================================================== */


    /* =====================================================
       1. ELEMENTS
       ===================================================== */

    const searchInput =
        document.getElementById("beauticianSearch");

    const filterButtons =
        document.querySelectorAll(
            "[data-beautician-filter]"
        );

    const beauticianCards =
        document.querySelectorAll(
            ".beautician-card"
        );

    const resultCount =
        document.getElementById(
            "beauticianResultCount"
        );

    const noResults =
        document.getElementById(
            "beauticianNoResults"
        );



    /* =====================================================
       2. FAVOURITES STORAGE
       ===================================================== */

    function getBeauticianFavourites() {

        try {

            return JSON.parse(
                localStorage.getItem(
                    "glow360BeauticianFavourites"
                )
            ) || [];

        } catch (error) {

            console.error(
                "Beautician favourites loading error:",
                error
            );

            return [];

        }

    }


    function saveBeauticianFavourites(
        favourites
    ) {

        localStorage.setItem(
            "glow360BeauticianFavourites",
            JSON.stringify(favourites)
        );

    }



    /* =====================================================
       3. UPDATE FAVOURITE BUTTON
       ===================================================== */

    function updateFavouriteButton(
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
                "Remove from favourites"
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
                "Add to favourites"
            );

        }

    }



    /* =====================================================
       4. INITIALIZE FAVOURITES
       ===================================================== */

    const favouriteButtons =
        document.querySelectorAll(
            ".beautician-favourite"
        );


    let favourites =
        getBeauticianFavourites();


    favouriteButtons.forEach(
        function (button) {

            const beauticianId =
                button.dataset.beauticianId;


            if (!beauticianId) return;


            updateFavouriteButton(
                button,
                favourites.includes(
                    beauticianId
                )
            );

        }
    );



    /* =====================================================
       5. FAVOURITE CLICK
       ===================================================== */

    favouriteButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    event.stopPropagation();


                    const beauticianId =
                        button.dataset.beauticianId;


                    if (!beauticianId) return;


                    let currentFavourites =
                        getBeauticianFavourites();


                    const index =
                        currentFavourites.indexOf(
                            beauticianId
                        );


                    if (index === -1) {

                        currentFavourites.push(
                            beauticianId
                        );


                        updateFavouriteButton(
                            button,
                            true
                        );


                        showToast(
                            "Added to favourites ❤️",
                            "success"
                        );


                    } else {

                        currentFavourites.splice(
                            index,
                            1
                        );


                        updateFavouriteButton(
                            button,
                            false
                        );


                        showToast(
                            "Removed from favourites",
                            "info"
                        );

                    }


                    saveBeauticianFavourites(
                        currentFavourites
                    );

                }
            );

        }
    );



    /* =====================================================
       6. SEARCH + FILTER STATE
       ===================================================== */

    let activeFilter = "all";


    function applyBeauticianFilters() {

        const searchTerm =
            searchInput
                ? searchInput.value
                    .trim()
                    .toLowerCase()
                : "";


        let visibleCount = 0;


        beauticianCards.forEach(
            function (card) {

                const category =
                    (
                        card.dataset.category ||
                        ""
                    ).toLowerCase();


                const name =
                    (
                        card.dataset.name ||
                        ""
                    ).toLowerCase();


                const specialty =
                    (
                        card.dataset.specialty ||
                        ""
                    ).toLowerCase();


                const searchableText =
                    name +
                    " " +
                    specialty +
                    " " +
                    category;


                const matchesFilter =
                    activeFilter === "all" ||
                    category
                        .split(" ")
                        .includes(activeFilter);


                const matchesSearch =
                    searchTerm === "" ||
                    searchableText.includes(
                        searchTerm
                    );


                if (
                    matchesFilter &&
                    matchesSearch
                ) {

                    card.style.display = "";

                    visibleCount++;


                } else {

                    card.style.display = "none";

                }

            }
        );


        updateResultCount(
            visibleCount
        );


        updateNoResults(
            visibleCount
        );

    }



    /* =====================================================
       7. FILTER BUTTONS
       ===================================================== */

    filterButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    activeFilter =
                        button.dataset
                            .beauticianFilter ||
                        "all";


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


                    applyBeauticianFilters();

                }
            );

        }
    );



    /* =====================================================
       8. SEARCH
       ===================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                applyBeauticianFilters();

            }
        );

    }



    /* =====================================================
       9. RESULT COUNT
       ===================================================== */

    function updateResultCount(
        count
    ) {

        if (!resultCount) return;


        resultCount.textContent =
            count +
            (
                count === 1
                    ? " Expert"
                    : " Experts"
            );

    }



    /* =====================================================
       10. NO RESULTS
       ===================================================== */

    function updateNoResults(
        count
    ) {

        if (!noResults) return;


        if (count === 0) {

            noResults.hidden = false;

        } else {

            noResults.hidden = true;

        }

    }



    /* =====================================================
       11. TOAST NOTIFICATION
       ===================================================== */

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
            "glow360-toast " +
            type;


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


        document.body.appendChild(
            toast
        );


        const closeButton =
            toast.querySelector(
                "button"
            );


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                function () {

                    removeToast(toast);

                }
            );

        }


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



    function removeToast(
        toast
    ) {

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
       12. CART COUNT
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

                    totalItems += Number(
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
       13. CART UPDATE EVENT
       ===================================================== */

    window.addEventListener(
        "cartUpdated",
        function () {

            updateCartCount();

        }
    );



    /* =====================================================
       14. EXPOSE HELPER FUNCTIONS
       ===================================================== */

    window.Glow360Beauticians = {

        getFavourites:
            getBeauticianFavourites,

        saveFavourites:
            saveBeauticianFavourites,

        updateCartCount:
            updateCartCount,

        showToast:
            showToast

    };



    /* =====================================================
       15. INITIAL PAGE LOAD
       ===================================================== */

    applyBeauticianFilters();


    document.body.classList.add(
        "beauticians-page-ready"
    );

});

