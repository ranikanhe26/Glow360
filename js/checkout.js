document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "glow360Cart";
  const ORDERS_KEY = "glow360Orders";
  const PROMO_KEY = "glow360CartPromo";

  const form = document.getElementById("checkoutForm");
  const itemsEl = document.getElementById("checkoutItems");
  const subtotalEl = document.getElementById("summarySubtotal");
  const shippingEl = document.getElementById("summaryShipping");
  const discountEl = document.getElementById("summaryDiscount");
  const totalEl = document.getElementById("summaryTotal");
  const messageEl = document.getElementById("checkoutMessage");
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  const paymentMessage = document.getElementById("paymentMessage");

  let cart = [];
  let promoApplied = false;

  function readJSON(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value ?? fallback;
    } catch (error) {
      return fallback;
    }
  }

  try {
    promoApplied = sessionStorage.getItem(PROMO_KEY) === "GLOW10";
  } catch (error) {
    promoApplied = false;
  }

  cart = readJSON(CART_KEY, []);

  if (!Array.isArray(cart)) {
    cart = [];
  }

  cart = cart.filter(item =>
    item &&
    item.id !== undefined &&
    typeof item.name === "string" &&
    Number.isFinite(Number(item.price)) &&
    Number(item.price) >= 0 &&
    Number.isFinite(Number(item.quantity)) &&
    Number(item.quantity) >= 1
  ).map(item => ({
    ...item,
    price: Number(item.price),
    quantity: Math.min(99, Math.floor(Number(item.quantity)))
  }));

  function money(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(amount);
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function calculateTotals() {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 60;

    const discount = promoApplied
      ? Math.min(Math.round(subtotal * 0.10 * 100) / 100, 500)
      : 0;

    return {
      subtotal,
      shipping,
      discount,
      total: Math.max(0, subtotal + shipping - discount)
    };
  }

  function renderSummary() {
    const totals = calculateTotals();

    itemsEl.innerHTML = cart.map(item => {
      const image = escapeHTML(item.image || "");
      const name = escapeHTML(item.name);

      return `
        <div class="checkout-item">
          <img
            src="${image}"
            alt="${name}"
            onerror="this.onerror=null;this.style.visibility='hidden';"
          >

          <div>
            <h3 class="checkout-item-name">${name}</h3>
            <span class="checkout-item-qty">
              Qty: ${item.quantity}
            </span>
          </div>

          <strong class="checkout-item-price">
            ${money(item.price * item.quantity)}
          </strong>
        </div>
      `;
    }).join("");

    subtotalEl.textContent = money(totals.subtotal);
    shippingEl.textContent = totals.shipping === 0
      ? "Free"
      : money(totals.shipping);
    discountEl.textContent = "−" + money(totals.discount);
    totalEl.textContent = money(totals.total);

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <p>Your cart is empty. Please add products before checkout.</p>
        <a href="products.html">Explore Products</a>
      `;
      placeOrderBtn.disabled = true;
    }
  }

  function setError(field, message) {
    field.classList.toggle("invalid", Boolean(message));
    field.setAttribute("aria-invalid", message ? "true" : "false");

    const errorEl = field.parentElement.querySelector(".field-error");

    if (errorEl) {
      errorEl.textContent = message || "";
    }
  }

  function validateField(field) {
    const value = field.value.trim();
    let error = "";

    if (field.required && !value) {
      error = "This field is required.";
    } else if (field.id === "email" && value) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Enter a valid email address.";
      }
    } else if (field.id === "phone" && value) {
      if (!/^[6-9]\d{9}$/.test(value)) {
        error = "Enter a valid 10-digit Indian mobile number.";
      }
    } else if (field.id === "pincode" && value) {
      if (!/^\d{6}$/.test(value)) {
        error = "Enter a valid 6-digit PIN code.";
      }
    } else if (
      ["fullName", "city", "state"].includes(field.id) &&
      value &&
      value.length < 2
    ) {
      error = "Please enter at least 2 characters.";
    }

    setError(field, error);
    return !error;
  }

  form.querySelectorAll("input:not([type=radio]):not([type=checkbox]), textarea")
    .forEach(field => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.classList.contains("invalid")) {
          validateField(field);
        }
      });
    });

  form.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener("change", () => {
      paymentMessage.textContent = radio.value === "online"
        ? "Online payment is a demo option only. No payment will be charged."
        : "";
    });
  });

  const termsLink = document.getElementById("termsLink");

  termsLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Demo terms: Confirm that your delivery information is correct. Production terms should be provided by the website owner.");
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    messageEl.textContent = "";

    if (!cart.length) {
      messageEl.textContent = "Your cart is empty. Please add a product first.";
      return;
    }

    const fields = [
      ...form.querySelectorAll(
        "input[required]:not([type=checkbox]):not([type=radio]), textarea[required]"
      )
    ];

    let isValid = true;

    fields.forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    const terms = document.getElementById("agreeTerms");

    if (!terms.checked) {
      isValid = false;
      messageEl.textContent = "Please accept the terms and conditions.";
    }

    if (!isValid) {
      if (messageEl.textContent === "") {
        messageEl.textContent = "Please correct the highlighted fields.";
      }

      const firstInvalid = form.querySelector(".invalid");

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return;
    }

    const paymentMethod = form.querySelector(
      'input[name="paymentMethod"]:checked'
    ).value;

    if (paymentMethod === "online") {
      messageEl.textContent =
        "Online payment is not connected yet. Select Cash on Delivery for this demo.";
      return;
    }

    const totals = calculateTotals();

    const order = {
      id: "GLWORD" + Date.now().toString().slice(-8),
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image || "",
        quantity: item.quantity
      })),
      customer: {
        fullName: form.fullName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim()
      },
      address: {
        street: form.address.value.trim(),
        city: form.city.value.trim(),
        state: form.state.value.trim(),
        pincode: form.pincode.value.trim(),
        landmark: form.landmark.value.trim(),
        notes: form.notes.value.trim()
      },
      paymentMethod,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      discount: totals.discount,
      total: totals.total,
      status: "Placed",
      createdAt: new Date().toISOString()
    };

    const orders = readJSON(ORDERS_KEY, []);

    if (!Array.isArray(orders)) {
      messageEl.textContent = "Unable to save order. Please try again.";
      return;
    }

    orders.push(order);

    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      localStorage.removeItem(CART_KEY);

      try {
        sessionStorage.removeItem(PROMO_KEY);
      } catch (error) {}

      localStorage.setItem(
        "glow360CurrentOrder",
        JSON.stringify(order)
      );

      window.location.href = "order-confirmation.html";
    } catch (error) {
      messageEl.textContent =
        "Order save करता आला नाही. Browser storage space check करा.";
    }
  });

  renderSummary();
});