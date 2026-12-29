// document.addEventListener("DOMContentLoaded", () => {
//   const CART_KEY = "glow360Cart";
//   const SHIPPING_LIMIT = 999;
//   const SHIPPING_FEE = 60;
//   const PROMO_KEY = "glow360CartPromo";

//   const cartItemsEl = document.getElementById("cartItems");
//   const emptyCartEl = document.getElementById("emptyCart");
//   const countEl = document.getElementById("cartItemCount");
//   const subtotalEl = document.getElementById("cartSubtotal");
//   const shippingEl = document.getElementById("cartShipping");
//   const discountEl = document.getElementById("cartDiscount");
//   const totalEl = document.getElementById("cartTotal");
//   const clearBtn = document.getElementById("clearCartBtn");
//   const checkoutBtn = document.getElementById("checkoutBtn");
//   const promoInput = document.getElementById("promoCode");
//   const applyPromoBtn = document.getElementById("applyPromoBtn");
//   const promoMessage = document.getElementById("promoMessage");

//   let promoApplied = false;

//   try {
//     promoApplied = sessionStorage.getItem(PROMO_KEY) === "GLOW10";
//   } catch (error) {
//     promoApplied = false;
//   }

//   function readCart() {
//     try {
//       const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

//       if (!Array.isArray(saved)) return [];

//       return saved
//         .filter(item =>
//           item &&
//           item.id !== undefined &&
//           typeof item.name === "string" &&
//           Number.isFinite(Number(item.price)) &&
//           Number(item.price) >= 0
//         )
//         .map(item => ({
//           ...item,
//           price: Number(item.price),
//           quantity: Math.max(
//             1,
//             Math.min(99, Math.floor(Number(item.quantity) || 1))
//           )
//         }));
//     } catch (error) {
//       return [];
//     }
//   }

//   let cart = readCart();

//   function saveCart() {
//     try {
//       localStorage.setItem(CART_KEY, JSON.stringify(cart));
//     } catch (error) {
//       alert("Cart save करता आला नाही. Browser storage check करा.");
//     }
//   }

//   function money(amount) {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 2
//     }).format(amount);
//   }

//   function safeText(value) {
//     return String(value ?? "").replace(/[&<>"']/g, char => ({
//       "&": "&amp;",
//       "<": "&lt;",
//       ">": "&gt;",
//       '"': "&quot;",
//       "'": "&#39;"
//     })[char]);
//   }

//   function calculateTotals() {
//     const subtotal = cart.reduce(
//       (sum, item) => sum + item.price * item.quantity,
//       0
//     );

//     const shipping = subtotal === 0 || subtotal >= SHIPPING_LIMIT
//       ? 0
//       : SHIPPING_FEE;

//     const discount = promoApplied
//       ? Math.min(Math.round(subtotal * 0.10 * 100) / 100, 500)
//       : 0;

//     const total = Math.max(0, subtotal + shipping - discount);

//     return { subtotal, shipping, discount, total };
//   }

//   function renderCart() {
//     const totalQuantity = cart.reduce(
//       (sum, item) => sum + item.quantity,
//       0
//     );

//     countEl.textContent = `(${totalQuantity})`;
//     emptyCartEl.hidden = cart.length !== 0;
//     cartItemsEl.hidden = cart.length === 0;
//     clearBtn.hidden = cart.length === 0;
//     checkoutBtn.disabled = cart.length === 0;

//     cartItemsEl.innerHTML = cart.map((item, index) => {
//       const image = safeText(item.image || "");
//       const name = safeText(item.name);
//       const category = safeText(item.category || "Beauty Product");
//       const quantity = item.quantity;
//       const lineTotal = item.price * quantity;

//       return `
//         <article class="cart-item">
//           <img
//             class="cart-item-image"
//             src="${image}"
//             alt="${name}"
//             loading="lazy"
//             onerror="this.onerror=null;this.src='assets/images/product-placeholder.png';"
//           >

//           <div class="cart-item-info">
//             <div class="cart-item-top">
//               <div>
//                 <h3 class="cart-item-name">${name}</h3>
//                 <p class="cart-item-category">${category}</p>
//               </div>

//               <strong class="cart-item-price">
//                 ${money(lineTotal)}
//               </strong>
//             </div>

//             <div class="cart-item-controls">
//               <div class="quantity-control" aria-label="Product quantity">
//                 <button
//                   type="button"
//                   data-action="decrease"
//                   data-index="${index}"
//                   aria-label="Decrease quantity"
//                   ${quantity <= 1 ? "disabled" : ""}
//                 >−</button>

//                 <span class="quantity-value">${quantity}</span>

//                 <button
//                   type="button"
//                   data-action="increase"
//                   data-index="${index}"
//                   aria-label="Increase quantity"
//                   ${quantity >= 99 ? "disabled" : ""}
//                 >+</button>
//               </div>

//               <button
//                 type="button"
//                 class="remove-item"
//                 data-action="remove"
//                 data-index="${index}"
//               >
//                 <i class="fa-regular fa-trash-can"></i>
//                 Remove
//               </button>
//             </div>
//           </div>
//         </article>
//       `;
//     }).join("");

//     const totals = calculateTotals();

//     subtotalEl.textContent = money(totals.subtotal);
//     shippingEl.textContent = totals.shipping === 0
//       ? "Free"
//       : money(totals.shipping);
//     discountEl.textContent = "−" + money(totals.discount);
//     totalEl.textContent = money(totals.total);

//     updateNavbarCartCount(totalQuantity);
//   }

//   function updateNavbarCartCount(quantity) {
//     const badge = document.querySelector(".cart-count");

//     if (badge) {
//       badge.textContent = quantity;
//       badge.hidden = quantity === 0;
//     }
//   }

//   cartItemsEl.addEventListener("click", event => {
//     const button = event.target.closest("button[data-action]");
//     if (!button) return;

//     const index = Number(button.dataset.index);
//     const action = button.dataset.action;

//     if (!Number.isInteger(index) || !cart[index]) return;

//     if (action === "increase" && cart[index].quantity < 99) {
//       cart[index].quantity++;
//     } else if (
//       action === "decrease" &&
//       cart[index].quantity > 1
//     ) {
//       cart[index].quantity--;
//     } else if (action === "remove") {
//       cart.splice(index, 1);
//     }

//     saveCart();
//     renderCart();
//   });

//   clearBtn.addEventListener("click", () => {
//     if (!cart.length) return;

//     if (confirm("तुम्हाला cart मधील सर्व products remove करायचे आहेत का?")) {
//       cart = [];
//       promoApplied = false;

//       try {
//         sessionStorage.removeItem(PROMO_KEY);
//       } catch (error) {}

//       promoMessage.textContent = "";
//       saveCart();
//       renderCart();
//     }
//   });

//   applyPromoBtn.addEventListener("click", () => {
//     const code = promoInput.value.trim().toUpperCase();

//     if (!cart.length) {
//       promoMessage.textContent = "Promo apply करण्यासाठी cart मध्ये product add करा.";
//       promoApplied = false;
//     } else if (code === "GLOW10") {
//       promoApplied = true;

//       try {
//         sessionStorage.setItem(PROMO_KEY, "GLOW10");
//       } catch (error) {}

//       promoMessage.textContent = "GLOW10 applied! You saved 10%.";
//     } else {
//       promoApplied = false;

//       try {
//         sessionStorage.removeItem(PROMO_KEY);
//       } catch (error) {}

//       promoMessage.textContent = "Invalid promo code. Please try GLOW10.";
//     }

//     renderCart();
//   });

//   checkoutBtn.addEventListener("click", () => {
//     if (!cart.length) return;

//     // Checkout page पुढील step मध्ये तयार करू.
//     window.location.href = "checkout.html";
//   });

//   renderCart();
// });










document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "glow360Cart";
  const SHIPPING_LIMIT = 999;
  const SHIPPING_FEE = 60;
  const PROMO_KEY = "glow360CartPromo";

  const cartItemsEl = document.getElementById("cartItems");
  const emptyCartEl = document.getElementById("emptyCart");
  const countEl = document.getElementById("cartItemCount");
  const subtotalEl = document.getElementById("cartSubtotal");
  const shippingEl = document.getElementById("cartShipping");
  const discountEl = document.getElementById("cartDiscount");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const promoInput = document.getElementById("promoCode");
  const applyPromoBtn = document.getElementById("applyPromoBtn");
  const promoMessage = document.getElementById("promoMessage");

  if (!cartItemsEl) return;

  let promoApplied = false;

  try {
    promoApplied = sessionStorage.getItem(PROMO_KEY) === "GLOW10";
  } catch (error) {
    promoApplied = false;
  }

  /* =====================================
     IMAGE FALLBACK
  ===================================== */

  const placeholderSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
      <rect width="300" height="300" rx="24" fill="#fff0f5"/>
      <rect x="35" y="75" width="230" height="150" rx="18" fill="#c45b83"/>
      <rect x="50" y="90" width="200" height="120" rx="12" fill="none" stroke="#ffffff" stroke-opacity=".5"/>
      <text x="150" y="135" font-family="Arial" font-size="16" text-anchor="middle" fill="#ffffff">GLOW360</text>
      <text x="150" y="170" font-family="Arial" font-size="25" font-weight="bold" text-anchor="middle" fill="#ffffff">Gift Card</text>
      <text x="150" y="195" font-family="Arial" font-size="12" text-anchor="middle" fill="#ffffff">A little beauty, a lot of love</text>
    </svg>
  `;

  const IMAGE_PLACEHOLDER =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(placeholderSvg);

  /* =====================================
     READ CART
  ===================================== */

  function readCart() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
      );

      if (!Array.isArray(saved)) return [];

      return saved
        .filter(item =>
          item &&
          item.id !== undefined &&
          typeof item.name === "string" &&
          Number.isFinite(Number(item.price)) &&
          Number(item.price) >= 0
        )
        .map(item => ({
          ...item,
          price: Number(item.price),
          quantity: Math.max(
            1,
            Math.min(99, Math.floor(Number(item.quantity) || 1))
          )
        }));
    } catch (error) {
      return [];
    }
  }

  let cart = readCart();

  /* =====================================
     SAVE CART
  ===================================== */

  function saveCart() {
    try {
      localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
      );
    } catch (error) {
      alert("Cart save करता आला नाही. Browser storage check करा.");
    }
  }

  /* =====================================
     FORMAT PRICE
  ===================================== */

  function money(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(amount);
  }

  /* =====================================
     SAFE TEXT
  ===================================== */

  function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  /* =====================================
     CALCULATE TOTALS
  ===================================== */

  function calculateTotals() {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const shipping =
      subtotal === 0 || subtotal >= SHIPPING_LIMIT
        ? 0
        : SHIPPING_FEE;

    const discount = promoApplied
      ? Math.min(
          Math.round(subtotal * 0.10 * 100) / 100,
          500
        )
      : 0;

    const total = Math.max(
      0,
      subtotal + shipping - discount
    );

    return {
      subtotal,
      shipping,
      discount,
      total
    };
  }

  /* =====================================
     GIFT DETAILS HTML
  ===================================== */

  function renderGiftDetails(item) {
    if (
      item.category !== "Gift Card" ||
      !item.giftDetails
    ) {
      return "";
    }

    const details = item.giftDetails;

    return `
      <div class="cart-gift-details">
        <p>
          <strong>To:</strong>
          ${safeText(details.receiverName || "Recipient")}
        </p>

        <p>
          <strong>Email:</strong>
          ${safeText(details.receiverEmail || "Not provided")}
        </p>

        ${
          details.message
            ? `
              <p>
                <strong>Message:</strong>
                ${safeText(details.message)}
              </p>
            `
            : ""
        }
      </div>
    `;
  }

  /* =====================================
     RENDER CART
  ===================================== */

  function renderCart() {
    const totalQuantity = cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    if (countEl) {
      countEl.textContent = `(${totalQuantity})`;
    }

    if (emptyCartEl) {
      emptyCartEl.hidden = cart.length !== 0;
    }

    cartItemsEl.hidden = cart.length === 0;

    if (clearBtn) {
      clearBtn.hidden = cart.length === 0;
    }

    if (checkoutBtn) {
      checkoutBtn.disabled = cart.length === 0;
    }

    cartItemsEl.innerHTML = cart.map((item, index) => {
      const image = safeText(item.image || "");
      const name = safeText(item.name);
      const category = safeText(
        item.category || "Beauty Product"
      );

      const quantity = item.quantity;
      const lineTotal = item.price * quantity;

      const displayImage = image || IMAGE_PLACEHOLDER;

      return `
        <article class="cart-item">

          <img
            class="cart-item-image"
            src="${displayImage}"
            alt="${name}"
            loading="lazy"
          >

          <div class="cart-item-info">

            <div class="cart-item-top">
              <div>
                <h3 class="cart-item-name">${name}</h3>
                <p class="cart-item-category">${category}</p>
              </div>

              <strong class="cart-item-price">
                ${money(lineTotal)}
              </strong>
            </div>

            ${renderGiftDetails(item)}

            <div class="cart-item-controls">

              <div class="quantity-control" aria-label="Product quantity">
                <button
                  type="button"
                  data-action="decrease"
                  data-index="${index}"
                  aria-label="Decrease quantity"
                  ${quantity <= 1 ? "disabled" : ""}
                >−</button>

                <span class="quantity-value">${quantity}</span>

                <button
                  type="button"
                  data-action="increase"
                  data-index="${index}"
                  aria-label="Increase quantity"
                  ${quantity >= 99 ? "disabled" : ""}
                >+</button>
              </div>

              <button
                type="button"
                class="remove-item"
                data-action="remove"
                data-index="${index}"
              >
                <i class="fa-regular fa-trash-can"></i>
                Remove
              </button>

            </div>
          </div>
        </article>
      `;
    }).join("");

    /* Set image fallback if image path is broken */

    cartItemsEl.querySelectorAll(".cart-item-image").forEach(img => {
      img.addEventListener("error", function () {
        if (this.src !== IMAGE_PLACEHOLDER) {
          this.src = IMAGE_PLACEHOLDER;
        }
      });
    });

    const totals = calculateTotals();

    if (subtotalEl) {
      subtotalEl.textContent = money(totals.subtotal);
    }

    if (shippingEl) {
      shippingEl.textContent =
        totals.shipping === 0
          ? "Free"
          : money(totals.shipping);
    }

    if (discountEl) {
      discountEl.textContent =
        "−" + money(totals.discount);
    }

    if (totalEl) {
      totalEl.textContent = money(totals.total);
    }

    updateNavbarCartCount(totalQuantity);
  }

  /* =====================================
     NAVBAR CART COUNT
  ===================================== */

  function updateNavbarCartCount(quantity) {
    const badge = document.querySelector(".cart-count");

    if (badge) {
      badge.textContent = quantity;
      badge.hidden = quantity === 0;
    }
  }

  /* =====================================
     QUANTITY AND REMOVE BUTTONS
  ===================================== */

  cartItemsEl.addEventListener("click", event => {
    const button = event.target.closest(
      "button[data-action]"
    );

    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (!Number.isInteger(index) || !cart[index]) {
      return;
    }

    if (
      action === "increase" &&
      cart[index].quantity < 99
    ) {
      cart[index].quantity++;
    } else if (
      action === "decrease" &&
      cart[index].quantity > 1
    ) {
      cart[index].quantity--;
    } else if (action === "remove") {
      cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  });

  /* =====================================
     CLEAR CART
  ===================================== */

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (!cart.length) return;

      if (
        confirm(
          "तुम्हाला cart मधील सर्व products remove करायचे आहेत का?"
        )
      ) {
        cart = [];
        promoApplied = false;

        try {
          sessionStorage.removeItem(PROMO_KEY);
        } catch (error) {}

        if (promoMessage) {
          promoMessage.textContent = "";
        }

        if (promoInput) {
          promoInput.value = "";
        }

        saveCart();
        renderCart();
      }
    });
  }

  /* =====================================
     PROMO CODE
  ===================================== */

  if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", () => {
      const code = promoInput
        ? promoInput.value.trim().toUpperCase()
        : "";

      if (!cart.length) {
        if (promoMessage) {
          promoMessage.textContent =
            "Promo apply करण्यासाठी cart मध्ये product add करा.";
        }

        promoApplied = false;
      } else if (code === "GLOW10") {
        promoApplied = true;

        try {
          sessionStorage.setItem(
            PROMO_KEY,
            "GLOW10"
          );
        } catch (error) {}

        if (promoMessage) {
          promoMessage.textContent =
            "GLOW10 applied! You saved 10%.";
        }
      } else {
        promoApplied = false;

        try {
          sessionStorage.removeItem(PROMO_KEY);
        } catch (error) {}

        if (promoMessage) {
          promoMessage.textContent =
            "Invalid promo code. Please try GLOW10.";
        }
      }

      renderCart();
    });
  }

  /* =====================================
     CHECKOUT
  ===================================== */

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (!cart.length) return;

      window.location.href = "checkout.html";
    });
  }

  /* =====================================
     INITIAL RENDER
  ===================================== */

  renderCart();
});