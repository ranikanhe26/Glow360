document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: 101, name: "Hydrating Face Moisturizer", category: "skincare", price: 499, oldPrice: 599, rating: 4.8, reviews: 124, badge: "BESTSELLER", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7Xvbcw43WaeixnQckw74D5gn1M7Tvz2nweixTFqcyA&s=10", description: "A daily skincare essential for a soft, comfortable-feeling skin routine.", longDescription: "Add this moisturizer to your everyday skincare routine. Apply according to the product label and your personal skincare needs." },
        { id: 102, name: "Vitamin C Face Serum", category: "skincare", price: 699, oldPrice: 849, rating: 4.7, reviews: 98, badge: "POPULAR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUOFtD5bnfbwW5dpbEdL3hoZ_V13FMxVSDQ5Mw8UJKlw&s", description: "A lightweight serum for a fresh-looking skincare routine.", longDescription: "Use as directed on the product packaging. Patch-test new skincare products before regular use." },
        { id: 103, name: "Gentle Facial Cleanser", category: "skincare", price: 349, oldPrice: 399, rating: 4.5, reviews: 76, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_YQHp-CXNdoGEr5imB9crkN89Rx69LfJDKaKznTi8OQ&s=10", description: "A simple cleansing essential for your daily beauty routine.", longDescription: "Use as directed on the label. Avoid contact with eyes and discontinue use if irritation occurs." },
        { id: 104, name: "Daily Sunscreen SPF 50", category: "skincare", price: 549, oldPrice: 649, rating: 4.8, reviews: 142, badge: "TOP RATED", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmbjOaJWzj76jQQmTdN4UMuDXNNHpdyeCTCZX9R4wxAQ&s=10", description: "A sun-care essential for your daytime skincare routine.", longDescription: "Follow the label directions and reapply as indicated by the product instructions." },
        { id: 105, name: "Nourishing Hair Shampoo", category: "haircare", price: 399, oldPrice: 449, rating: 4.4, reviews: 65, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfD8zIszj1n3TXyl3nzmqpm4d0iFZ9BsYRLN4zbefTSg&s=10", description: "An everyday hair-wash essential for your haircare routine.", longDescription: "Use according to the instructions on the product packaging." },
        { id: 106, name: "Repair Hair Conditioner", category: "haircare", price: 429, oldPrice: 499, rating: 4.6, reviews: 81, badge: "POPULAR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtHhNtK76L6njJrWlt97qPHEB_1NEHzP7i7tVKldnpNuOBuJOa5IwX12U&s=10", description: "A conditioning step to complement your regular hair wash.", longDescription: "Apply and rinse according to the instructions on the product packaging." },
        { id: 107, name: "Argan Hair Serum", category: "haircare", price: 599, oldPrice: 699, rating: 4.7, reviews: 93, badge: "", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80", description: "A styling essential for a polished haircare routine.", longDescription: "Use the quantity and method recommended on the label." },
        { id: 108, name: "Deep Conditioning Hair Mask", category: "haircare", price: 649, oldPrice: 749, rating: 4.5, reviews: 59, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsm8gUcjFx4aVLra8JMoUzhh_8ZdTPV5AmwpXuZVbsBg&s=10", description: "A pampering haircare step for your self-care routine.", longDescription: "Follow the product label for application time and frequency." },
        { id: 109, name: "Velvet Matte Lipstick", category: "makeup", price: 399, oldPrice: 499, rating: 4.8, reviews: 188, badge: "BESTSELLER", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80", description: "A makeup-bag essential for completing your favourite looks.", longDescription: "Choose a shade that suits your preference and follow the label instructions." },
        { id: 110, name: "Everyday Makeup Foundation", category: "makeup", price: 799, oldPrice: 949, rating: 4.6, reviews: 112, badge: "", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80", description: "A complexion makeup essential for everyday looks.", longDescription: "Choose a suitable shade and check the ingredient list before use." },
        { id: 111, name: "Glow Highlighter Palette", category: "makeup", price: 599, oldPrice: 699, rating: 4.5, reviews: 84, badge: "NEW", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80", description: "A makeup palette to add a finishing touch to your look.", longDescription: "Apply with a suitable makeup brush or applicator." },
        { id: 112, name: "Volume Mascara", category: "makeup", price: 449, oldPrice: 549, rating: 4.4, reviews: 73, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwpwuROeRhmPS0-jCKJqHj_qSDIe9Z4uWWzBn6csPr5Q&s=10", description: "An eye makeup essential for your beauty collection.", longDescription: "Use carefully around the eye area and follow the product instructions." },
        { id: 113, name: "Nail Polish Gift Set", category: "nails", price: 499, oldPrice: 599, rating: 4.6, reviews: 67, badge: "GIFT PICK", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmAVyhrU6GeV-alPSHtdWumm8WfYTWWPx-YLBM3CCGqg&s=10", description: "A colourful nail-care pick for your beauty collection.", longDescription: "Use according to the product label and allow polish to dry fully." },
        { id: 114, name: "Nail Care Treatment Oil", category: "nails", price: 249, oldPrice: 299, rating: 4.3, reviews: 42, badge: "", image: "https://m.media-amazon.com/images/I/71PKsVxjvWL.jpg", description: "A nail-care accessory for your manicure routine.", longDescription: "Apply according to the product label." },
        { id: 115, name: "Manicure Essentials Kit", category: "nails", price: 549, oldPrice: 649, rating: 4.5, reviews: 54, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgz8FpqAdVU9pd27rRvG0Q2VnAEAgX6Z4nEOpFVWySAg&s=10", description: "Useful essentials for a neat at-home manicure routine.", longDescription: "Use tools carefully and clean them according to their care instructions." },
        { id: 116, name: "Nail Art Brush Set", category: "nails", price: 299, oldPrice: 349, rating: 4.2, reviews: 39, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC2D0786STmy0Qq0Y_SoCrdOJ-4TlNMK7aSijToEww7Q&s=10", description: "Brushes for creative nail-art looks.", longDescription: "Clean and store the brushes after use." },
        { id: 117, name: "Professional Makeup Brush Set", category: "tools", price: 699, oldPrice: 849, rating: 4.7, reviews: 101, badge: "POPULAR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtOZiN7zDMk5W4BSLtus9tJ53ffWgx3eC3dJMCoQXAeQ&s=10", description: "A brush set for applying and blending makeup.", longDescription: "Clean brushes regularly and allow them to dry fully before storing." },
        { id: 118, name: "Facial Massage Roller", category: "tools", price: 349, oldPrice: 399, rating: 4.4, reviews: 58, badge: "", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80", description: "A beauty accessory for a relaxing self-care routine.", longDescription: "Clean before and after use. Use gently and follow the care instructions." },
        { id: 119, name: "Beauty Blender Sponge Set", category: "tools", price: 299, oldPrice: 349, rating: 4.5, reviews: 88, badge: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGm4kcwZnuEJGxxxX7EiwqCIJlQJFoxH_L-8b6-bcnjg&s=10", description: "Makeup sponges for blending your favourite products.", longDescription: "Clean the sponges regularly and replace them when worn." },
        { id: 120, name: "Compact Travel Beauty Mirror", category: "tools", price: 399, oldPrice: 499, rating: 4.3, reviews: 44, badge: "NEW", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh7F1bhbfBScyS_gRixp1_Uswp4GRORXNiarBWVXzHRA&s=10", description: "A compact accessory for your everyday beauty bag.", longDescription: "Handle carefully and store in a protective case when travelling." }
    ];

    const categoryNames = {
        skincare: "Skincare",
        haircare: "Haircare",
        makeup: "Makeup",
        nails: "Nail Care",
        tools: "Beauty Tools"
    };

    const readStorage = key => {
        try {
            const value = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(value) ? value : [];
        } catch {
            return [];
        }
    };

    const saveStorage = (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

    const money = value => "₹" + Number(value).toLocaleString("en-IN");

    const params = new URLSearchParams(window.location.search);
    const requestedId = Number(params.get("id"));
    const product = products.find(item => item.id === requestedId) || products[0];

    document.title = `${product.name} | Glow360`;

    document.getElementById("breadcrumbProduct").textContent = product.name;
    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailImage").alt = product.name;
    document.getElementById("detailBadge").textContent = product.badge;
    document.getElementById("detailCategory").textContent = categoryNames[product.category];
    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailRating").textContent = product.rating;
    document.getElementById("detailReviews").textContent = `(${product.reviews} reviews)`;
    document.getElementById("detailPrice").textContent = money(product.price);
    document.getElementById("detailOldPrice").textContent = money(product.oldPrice);
    document.getElementById("detailDiscount").textContent =
        Math.round((1 - product.price / product.oldPrice) * 100) + "% OFF";
    document.getElementById("detailDescription").textContent = product.description;
    document.getElementById("detailLongDescription").textContent = product.longDescription;

    const quantityInput = document.getElementById("productQuantity");

    document.getElementById("quantityMinus").addEventListener("click", () => {
        quantityInput.value = Math.max(1, Number(quantityInput.value || 1) - 1);
    });

    document.getElementById("quantityPlus").addEventListener("click", () => {
        quantityInput.value = Math.min(10, Number(quantityInput.value || 1) + 1);
    });

    quantityInput.addEventListener("change", () => {
        quantityInput.value = Math.max(1, Math.min(10, Math.floor(Number(quantityInput.value) || 1)));
    });

    function updateCartCount() {
        const cart = readStorage("glow360Cart");
        const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);

        document.querySelectorAll("#navCartCount, .cart-count").forEach(el => {
            el.textContent = count;
        });
    }

    document.getElementById("detailAddCart").addEventListener("click", () => {
        const cart = readStorage("glow360Cart");
        const quantity = Math.max(1, Math.min(10, Number(quantityInput.value) || 1));
        const existing = cart.find(item => Number(item.id) === product.id);

        if (existing) {
            existing.quantity = (Number(existing.quantity) || 1) + quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity
            });
        }

        saveStorage("glow360Cart", cart);
        updateCartCount();

        const button = document.getElementById("detailAddCart");
        button.innerHTML = '<i class="fa-solid fa-check"></i> Added to Cart';
        setTimeout(() => {
            button.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> Add to Cart';
        }, 1300);
    });

    const wishlistButton = document.getElementById("detailWishlist");

    function updateWishlistButton() {
        const wishlist = readStorage("glow360Wishlist");
        const saved = wishlist.some(item => Number(item.id) === product.id);

        wishlistButton.classList.toggle("is-saved", saved);
        wishlistButton.setAttribute("aria-pressed", String(saved));
        wishlistButton.innerHTML = saved
            ? '<i class="fa-solid fa-heart"></i>'
            : '<i class="fa-regular fa-heart"></i>';
    }

    wishlistButton.addEventListener("click", () => {
        let wishlist = readStorage("glow360Wishlist");
        const saved = wishlist.some(item => Number(item.id) === product.id);

        if (saved) {
            wishlist = wishlist.filter(item => Number(item.id) !== product.id);
        } else {
            wishlist.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image
            });
        }

        saveStorage("glow360Wishlist", wishlist);
        updateWishlistButton();
    });

    updateCartCount();
    updateWishlistButton();
});