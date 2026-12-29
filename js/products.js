document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: 101, name: "Hydrating Face Moisturizer", category: "skincare", price: 499, oldPrice: 599, rating: 4.8, reviews: 124, badge: "BESTSELLER", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7Xvbcw43WaeixnQckw74D5gn1M7Tvz2nweixTFqcyA&s=10" },
        { id: 102, name: "Vitamin C Face Serum", category: "skincare", price: 699, oldPrice: 849, rating: 4.7, reviews: 98, badge: "POPULAR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUOFtD5bnfbwW5dpbEdL3hoZ_V13FMxVSDQ5Mw8UJKlw&s" },
        { id: 103, name: "Gentle Facial Cleanser", category: "skincare", price: 349, oldPrice: 399, rating: 4.5, reviews: 76, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_YQHp-CXNdoGEr5imB9crkN89Rx69LfJDKaKznTi8OQ&s=10" },
        { id: 104, name: "Daily Sunscreen SPF 50", category: "skincare", price: 549, oldPrice: 649, rating: 4.8, reviews: 142, badge: "TOP RATED", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmbjOaJWzj76jQQmTdN4UMuDXNNHpdyeCTCZX9R4wxAQ&s=10" },

        { id: 105, name: "Nourishing Hair Shampoo", category: "haircare", price: 399, oldPrice: 449, rating: 4.4, reviews: 65, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfD8zIszj1n3TXyl3nzmqpm4d0iFZ9BsYRLN4zbefTSg&s=10" },
        { id: 106, name: "Repair Hair Conditioner", category: "haircare", price: 429, oldPrice: 499, rating: 4.6, reviews: 81, badge: "POPULAR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtHhNtK76L6njJrWlt97qPHEB_1NEHzP7i7tVKldnpNuOBuJOa5IwX12U&s=10" },
        { id: 107, name: "Argan Hair Serum", category: "haircare", price: 599, oldPrice: 699, rating: 4.7, reviews: 93, badge: "", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80" },
        { id: 108, name: "Deep Conditioning Hair Mask", category: "haircare", price: 649, oldPrice: 749, rating: 4.5, reviews: 59, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsm8gUcjFx4aVLra8JMoUzhh_8ZdTPV5AmwpXuZVbsBg&s=10" },

        { id: 109, name: "Velvet Matte Lipstick", category: "makeup", price: 399, oldPrice: 499, rating: 4.8, reviews: 188, badge: "BESTSELLER", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80" },
        { id: 110, name: "Everyday Makeup Foundation", category: "makeup", price: 799, oldPrice: 949, rating: 4.6, reviews: 112, badge: "", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80" },
        { id: 111, name: "Glow Highlighter Palette", category: "makeup", price: 599, oldPrice: 699, rating: 4.5, reviews: 84, badge: "NEW", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80" },
        { id: 112, name: "Volume Mascara", category: "makeup", price: 449, oldPrice: 549, rating: 4.4, reviews: 73, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwpwuROeRhmPS0-jCKJqHj_qSDIe9Z4uWWzBn6csPr5Q&s=10" },

        { id: 113, name: "Nail Polish Gift Set", category: "nails", price: 499, oldPrice: 599, rating: 4.6, reviews: 67, badge: "GIFT PICK", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmAVyhrU6GeV-alPSHtdWumm8WfYTWWPx-YLBM3CCGqg&s=10" },
        { id: 114, name: "Nail Care Treatment Oil", category: "nails", price: 249, oldPrice: 299, rating: 4.3, reviews: 42, badge: "", image: "https://m.media-amazon.com/images/I/71PKsVxjvWL.jpg" },
        { id: 115, name: "Manicure Essentials Kit", category: "nails", price: 549, oldPrice: 649, rating: 4.5, reviews: 54, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgz8FpqAdVU9pd27rRvG0Q2VnAEAgX6Z4nEOpFVWySAg&s=10" },
        { id: 116, name: "Nail Art Brush Set", category: "nails", price: 299, oldPrice: 349, rating: 4.2, reviews: 39, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC2D0786STmy0Qq0Y_SoCrdOJ-4TlNMK7aSijToEww7Q&s=10" },

        { id: 117, name: "Professional Makeup Brush Set", category: "tools", price: 699, oldPrice: 849, rating: 4.7, reviews: 101, badge: "POPULAR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtOZiN7zDMk5W4BSLtus9tJ53ffWgx3eC3dJMCoQXAeQ&s=10" },
        { id: 118, name: "Facial Massage Roller", category: "tools", price: 349, oldPrice: 399, rating: 4.4, reviews: 58, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh6Kz2jiC4gim8ArTAqZvUwZPBdUXr3MlIZqQjaVll0w&s=10" },
        { id: 119, name: "Beauty Blender Sponge Set", category: "tools", price: 299, oldPrice: 349, rating: 4.5, reviews: 88, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGm4kcwZnuEJGxxxX7EiwqCIJlQJFoxH_L-8b6-bcnjg&s=10" },
        { id: 120, name: "Compact Travel Beauty Mirror", category: "tools", price: 399, oldPrice: 499, rating: 4.3, reviews: 44, badge: "NEW", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh7F1bhbfBScyS_gRixp1_Uswp4GRORXNiarBWVXzHRA&s=10" }
    ];

    const grid = document.getElementById("productsGrid");
    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortSelect = document.getElementById("productSort");
    const resultCount = document.getElementById("productResultCount");
    const noProducts = document.getElementById("noProducts");

    if (!grid) return;

    const readStorage = (key) => {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    };

    const writeStorage = (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

    const money = (value) => "₹" + Number(value).toLocaleString("en-IN");

    const categoryNames = {
        skincare: "Skincare",
        haircare: "Haircare",
        makeup: "Makeup",
        nails: "Nail Care",
        tools: "Beauty Tools"
    };

    function syncCartCount() {
        const cart = readStorage("glow360Cart");
        const count = cart.reduce((total, item) => total + (Number(item.quantity) || 1), 0);
        document.querySelectorAll("#navCartCount, .cart-count").forEach(el => {
            el.textContent = count;
        });
    }

    function syncWishlistButtons() {
        const wishlist = readStorage("glow360Wishlist");
        document.querySelectorAll(".product-wishlist").forEach(button => {
            const saved = wishlist.some(item => Number(item.id) === Number(button.dataset.id));
            button.classList.toggle("is-saved", saved);
            button.setAttribute("aria-pressed", String(saved));
            button.innerHTML = saved
                ? '<i class="fa-solid fa-heart"></i>'
                : '<i class="fa-regular fa-heart"></i>';
        });
    }

    function renderProducts() {
        const search = searchInput.value.trim().toLowerCase();
        const category = categoryFilter.value;
        const sort = sortSelect.value;

        let filtered = products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(search) ||
                categoryNames[product.category].toLowerCase().includes(search);
            const matchesCategory = category === "all" || product.category === category;
            return matchesSearch && matchesCategory;
        });

        if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
        if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
        if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
        if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

        resultCount.textContent = `${filtered.length} products found`;
        noProducts.hidden = filtered.length !== 0;

        grid.innerHTML = filtered.map(product => {
            const discount = Math.round((1 - product.price / product.oldPrice) * 100);

            return `
                <article class="product-card">
                    <div class="product-image-wrap">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                        <button type="button" class="product-wishlist"
                            data-id="${product.id}" aria-label="Add ${product.name} to wishlist">
                            <i class="fa-regular fa-heart"></i>
                        </button>
                    </div>
                    <div class="product-info">
                        <span class="product-category-label">${categoryNames[product.category]}</span>
                        <h3>${product.name}</h3>
                        <div class="product-rating">
                            <i class="fa-solid fa-star"></i>
                            <strong>${product.rating}</strong>
                            <span>(${product.reviews} reviews)</span>
                        </div>
                        <div class="product-price">
                            <strong>${money(product.price)}</strong>
                            <del>${money(product.oldPrice)}</del>
                            <span class="discount-label">${discount}% OFF</span>
                        </div>
                        <div class="product-card-actions">
                            <button type="button" class="add-to-cart" data-id="${product.id}">
                                <i class="fa-solid fa-bag-shopping"></i> Add to Cart
                            </button>
                            <a class="product-details-link"
                               href="product-details.html?id=${product.id}" aria-label="View ${product.name}">
                                <i class="fa-solid fa-eye"></i> Details
                            </a>
                        </div>
                    </div>
                </article>`;
        }).join("");

        syncWishlistButtons();
    }

    grid.addEventListener("click", event => {
        const cartButton = event.target.closest(".add-to-cart");
        const wishlistButton = event.target.closest(".product-wishlist");

        if (cartButton) {
            const product = products.find(p => p.id === Number(cartButton.dataset.id));
            if (!product) return;

            const cart = readStorage("glow360Cart");
            const existing = cart.find(item => Number(item.id) === product.id);

            if (existing) {
                existing.quantity = (Number(existing.quantity) || 1) + 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }

            writeStorage("glow360Cart", cart);
            syncCartCount();

            const oldText = cartButton.innerHTML;
            cartButton.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
            setTimeout(() => {
                cartButton.innerHTML = oldText;
            }, 1000);
        }

        if (wishlistButton) {
            const product = products.find(p => p.id === Number(wishlistButton.dataset.id));
            if (!product) return;

            let wishlist = readStorage("glow360Wishlist");
            const exists = wishlist.some(item => Number(item.id) === product.id);

            if (exists) {
                wishlist = wishlist.filter(item => Number(item.id) !== product.id);
            } else {
                wishlist.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image
                });
            }

            writeStorage("glow360Wishlist", wishlist);
            syncWishlistButtons();
        }
    });

    searchInput.addEventListener("input", renderProducts);
    categoryFilter.addEventListener("change", () => {
        document.querySelectorAll(".category-card").forEach(button => {
            button.classList.toggle("selected", button.dataset.category === categoryFilter.value);
        });
        renderProducts();
    });
    sortSelect.addEventListener("change", renderProducts);

    document.querySelectorAll(".category-card").forEach(button => {
        button.addEventListener("click", () => {
            categoryFilter.value = button.dataset.category;
            document.querySelectorAll(".category-card").forEach(card => {
                card.classList.toggle("selected", card === button);
            });
            renderProducts();
            document.getElementById("all-products").scrollIntoView({ behavior: "smooth" });
        });
    });

    document.getElementById("resetProducts").addEventListener("click", () => {
        searchInput.value = "";
        categoryFilter.value = "all";
        sortSelect.value = "featured";
        document.querySelectorAll(".category-card").forEach(card => {
            card.classList.toggle("selected", card.dataset.category === "all");
        });
        renderProducts();
    });

    syncCartCount();
    renderProducts();
});