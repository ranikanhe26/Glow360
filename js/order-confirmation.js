document.addEventListener("DOMContentLoaded", () => {
  const currentOrderKey = "glow360CurrentOrder";
  const ordersKey = "glow360Orders";

  const noOrder = document.getElementById("noOrder");
  const content = document.getElementById("confirmationContent");
  const orderIdEl = document.getElementById("orderId");
  const copyBtn = document.getElementById("copyOrderId");
  const copyMessage = document.getElementById("copyMessage");

  function readJSON(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value ?? fallback;
    } catch (error) {
      return fallback;
    }
  }

  function money(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(Number(amount) || 0);
  }

  function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function formatDate(dateValue) {
    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  // आधी current order, नंतर saved orders मधील latest order.
  let order = readJSON(currentOrderKey, null);

  if (!order || !order.id) {
    const orders = readJSON(ordersKey, []);
    order = Array.isArray(orders) && orders.length
      ? orders[orders.length - 1]
      : null;
  }

  if (
    !order ||
    !order.id ||
    !Array.isArray(order.items) ||
    order.items.length === 0
  ) {
    noOrder.hidden = false;
    content.hidden = true;
    document.querySelector(".success-banner").hidden = true;
    return;
  }

  noOrder.hidden = true;
  content.hidden = false;
  orderIdEl.textContent = order.id;

  document.getElementById("orderDate").textContent =
    formatDate(order.createdAt);

  const status = String(order.status || "Placed");
  const statusEl = document.getElementById("orderStatus");

  statusEl.textContent = status;

  const statusLower = status.toLowerCase();

  if (statusLower === "cancelled") {
    statusEl.style.background = "#fbe4e7";
    statusEl.style.color = "#a83248";
  } else if (statusLower === "delivered") {
    statusEl.style.background = "#e3f4e8";
    statusEl.style.color = "#358452";
  }

  const items = order.items.filter(item =>
    item &&
    typeof item.name === "string" &&
    Number.isFinite(Number(item.price)) &&
    Number.isFinite(Number(item.quantity))
  );

  const totalQuantity = items.reduce(
    (sum, item) => sum + Number(item.quantity), 0
  );

  document.getElementById("productCount").textContent =
    `${totalQuantity} item${totalQuantity === 1 ? "" : "s"}`;

  document.getElementById("orderedProducts").innerHTML =
    items.map(item => `
      <article class="ordered-product">
        <img
          src="${safe(item.image || "")}"
          alt="${safe(item.name)}"
          onerror="this.onerror=null;this.style.visibility='hidden';"
        >

        <div>
          <h3>${safe(item.name)}</h3>
          <p>Quantity: ${Number(item.quantity)}</p>
          <p>Price: ${money(item.price)} each</p>
        </div>

        <strong>
          ${money(Number(item.price) * Number(item.quantity))}
        </strong>
      </article>
    `).join("");

  const customer = order.customer || {};
  const address = order.address || {};

  document.getElementById("customerDetails").innerHTML = `
    <div>
      <strong>Full Name</strong>
      <p>${safe(customer.fullName || "Not provided")}</p>
    </div>

    <div>
      <strong>Email</strong>
      <p>${safe(customer.email || "Not provided")}</p>
    </div>

    <div>
      <strong>Mobile</strong>
      <p>${safe(customer.phone || "Not provided")}</p>
    </div>
  `;

  const addressParts = [
    address.street,
    address.landmark ? "Landmark: " + address.landmark : "",
    address.city,
    address.state,
    address.pincode ? "PIN: " + address.pincode : ""
  ].filter(Boolean);

  document.getElementById("deliveryDetails").innerHTML = `
    <div>
      <strong>${safe(customer.fullName || "Customer")}</strong>
      <p>${addressParts.length
        ? addressParts.map(safe).join(", ")
        : "Address not provided"}</p>
    </div>

    ${address.notes ? `
      <div>
        <strong>Delivery Instructions</strong>
        <p>${safe(address.notes)}</p>
      </div>
    ` : ""}
  `;

  const paymentMethod = order.paymentMethod === "cod"
    ? "Cash on Delivery"
    : "Online Payment";

  document.getElementById("paymentMethod").textContent = paymentMethod;

  document.getElementById("paymentNote").textContent =
    order.paymentMethod === "cod"
      ? "Pay when your order arrives. This is a demo order confirmation."
      : "Online payment is not connected in this demo.";

  document.getElementById("confirmedSubtotal").textContent =
    money(order.subtotal);

  document.getElementById("confirmedShipping").textContent =
    Number(order.shipping) === 0
      ? "Free"
      : money(order.shipping);

  document.getElementById("confirmedDiscount").textContent =
    "−" + money(order.discount);

  document.getElementById("confirmedTotal").textContent =
    money(order.total);

  copyBtn.addEventListener("click", async () => {
    const value = String(order.id);

    try {
      await navigator.clipboard.writeText(value);
      copyMessage.textContent = "Order number copied!";
    } catch (error) {
      // Clipboard API उपलब्ध नसेल तर manual copy साठी ID दाखवा.
      copyMessage.textContent = "Your order number: " + value;
    }
  });

  document.getElementById("printOrder").addEventListener("click", () => {
    window.print();
  });
});