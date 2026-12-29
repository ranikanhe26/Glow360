/* =====================================
   GLOW360 - WISHLIST JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const wishlistContainer = document.getElementById("wishlistContainer");
    const emptyWishlist = document.getElementById("emptyWishlist");
    const wishlistCount = document.getElementById("wishlistCount");
    const clearWishlistBtn = document.getElementById("clearWishlistBtn");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    const WISHLIST_KEY = "glow360Wishlist";
    const CART_KEY = "glow360Cart";


    // Get Wishlist Data
    function getWishlist() {
        try {
            const data = JSON.parse(localStorage.getItem(WISHLIST_KEY));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Wishlist data error:", error);
            return [];
        }
    }


    // Save Wishlist Data
    function saveWishlist(wishlist) {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    }


    // Format Price
    function formatPrice(price) {
        return "₹" + Number(price || 0).toLocaleString("en-IN");
    }


    // Show Wishlist Products
    function displayWishlist() {

        const wishlist = getWishlist();

        wishlistContainer.innerHTML = "";

        wishlistCount.textContent =
            wishlist.length + (wishlist.length === 1 ? " Item" : " Items");


        // Empty Wishlist
        if (wishlist.length === 0) {

            emptyWishlist.style.display = "block";
            wishlistContainer.style.display = "none";
            clearWishlistBtn.style.display = "none";

            return;
        }

        emptyWishlist.style.display = "none";
        wishlistContainer.style.display = "grid";
        clearWishlistBtn.style.display = "inline-block";


        wishlist.forEach(function (product, index) {

            const productName = product.name || "Beauty Product";
            const productImage = product.image || "https://via.placeholder.com/400x300?text=Glow360+Product";
            const productPrice = Number(product.price) || 0;
            const productOldPrice = Number(product.oldPrice) || 0;
            const productDescription = product.description || "Discover this beauty essential from Glow360.";
            const productId = product.id || product.productId || index;

            const card = document.createElement("div");

            card.className = "wishlist-card";

            card.innerHTML = `

                <div class="wishlist-product-image">

                    <img
                        src="${escapeHTML(productImage)}"
                        alt="${escapeHTML(productName)}"
                        onerror="this.src='https://via.placeholder.com/400x300?text=Glow360+Product'"
                    >

                    <button
                        class="wishlist-remove-btn"
                        data-index="${index}"
                        aria-label="Remove ${escapeHTML(productName)} from wishlist"
                        title="Remove from Wishlist"
                    >
                        <i class="fa-solid fa-heart"></i>
                    </button>

                </div>


                <div class="wishlist-product-info">

                    <h3>${escapeHTML(productName)}</h3>

                    <p>${escapeHTML(productDescription)}</p>

                    <div class="wishlist-product-price">

                        <span class="current-price">
                            ${formatPrice(productPrice)}
                        </span>

                        ${
                            productOldPrice > productPrice
                            ? `<span class="old-price">${formatPrice(productOldPrice)}</span>`
                            : ""
                        }

                    </div>


                    <div class="wishlist-product-actions">

                        <button
                            class="wishlist-add-cart"
                            data-index="${index}"
                        >
                            <i class="fa-solid fa-cart-shopping"></i>
                            Add to Cart
                        </button>

                        <a
                            href="product-details.html?id=${encodeURIComponent(productId)}"
                            class="wishlist-view-btn"
                        >
                            <i class="fa-regular fa-eye"></i>
                            View
                        </a>

                    </div>

                </div>

            `;

            wishlistContainer.appendChild(card);

        });

    }


    // Escape HTML to safely display product values
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];
        });
    }


    // Remove Product from Wishlist
    wishlistContainer.addEventListener("click", function (event) {

        const removeButton = event.target.closest(".wishlist-remove-btn");

        if (removeButton) {

            const index = Number(removeButton.dataset.index);
            const wishlist = getWishlist();

            wishlist.splice(index, 1);

            saveWishlist(wishlist);
            displayWishlist();

            showToast("Product removed from wishlist.");

            return;
        }


        // Add Product to Cart
        const cartButton = event.target.closest(".wishlist-add-cart");

        if (cartButton) {

            const index = Number(cartButton.dataset.index);
            const wishlist = getWishlist();
            const product = wishlist[index];

            if (!product) return;

            addToCart(product);

        }

    });


    // Add Product to Cart
    function addToCart(product) {

        let cart = [];

        try {
            const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
            cart = Array.isArray(savedCart) ? savedCart : [];
        } catch (error) {
            cart = [];
        }

        const productId = String(
            product.id || product.productId || product.name
        );

        const existingProduct = cart.find(function (item) {
            return String(item.id || item.productId || item.name) === productId;
        });


        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;

        } else {

            cart.push({
                id: product.id || product.productId || Date.now(),
                name: product.name,
                price: Number(product.price) || 0,
                image: product.image || "",
                quantity: 1
            });

        }


        localStorage.setItem(CART_KEY, JSON.stringify(cart));

        showToast("Product added to cart!");

        updateCartCount();

    }


    // Update Cart Count if Navbar has Cart Badge
    function updateCartCount() {

        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
        } catch (error) {
            cart = [];
        }

        const totalItems = cart.reduce(function (total, item) {
            return total + (Number(item.quantity) || 1);
        }, 0);

        const cartBadge = document.querySelector(".cart-count");

        if (cartBadge) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = totalItems > 0 ? "flex" : "none";
        }

    }


    // Clear Entire Wishlist
    clearWishlistBtn.addEventListener("click", function () {

        const wishlist = getWishlist();

        if (wishlist.length === 0) return;

        const confirmClear = confirm(
            "Are you sure you want to clear your entire wishlist?"
        );

        if (confirmClear) {

            saveWishlist([]);
            displayWishlist();

            showToast("Your wishlist has been cleared.");

        }

    });


    // Toast Notification
    function showToast(message) {

        let toast = document.getElementById("wishlistToast");

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "wishlistToast";

            toast.style.cssText = `
                position: fixed;
                bottom: 25px;
                left: 50%;
                transform: translateX(-50%);
                background: #30232a;
                color: #fff;
                padding: 13px 24px;
                border-radius: 6px;
                font-size: 14px;
                z-index: 9999;
                opacity: 0;
                transition: opacity 0.3s ease;
                box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            `;

            document.body.appendChild(toast);

        }

        toast.textContent = message;
        toast.style.opacity = "1";

        clearTimeout(toast.hideTimer);

        toast.hideTimer = setTimeout(function () {
            toast.style.opacity = "0";
        }, 2500);

    }


    // Scroll To Top
    if (scrollTopBtn) {

        window.addEventListener("scroll", function () {

            scrollTopBtn.style.display =
                window.scrollY > 300 ? "flex" : "none";

        });

        scrollTopBtn.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // Initial Load
    displayWishlist();
    updateCartCount();

});