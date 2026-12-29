// Glow360 - My Orders

document.addEventListener("DOMContentLoaded", function () {
  const ordersList = document.getElementById("ordersList");
  const ordersEmpty = document.getElementById("ordersEmpty");
  const ordersSummary = document.getElementById("ordersSummary");
  const orderSearch = document.getElementById("orderSearch");
  const orderStatusFilter = document.getElementById("orderStatusFilter");
  const emptyTitle = document.getElementById("emptyTitle");
  const emptyMessage = document.getElementById("emptyMessage");

  function getOrders() {
    try {
      const storedOrders = JSON.parse(
        localStorage.getItem("glow360Orders") || "[]"
      );

      return Array.isArray(storedOrders) ? storedOrders : [];
    } catch (error) {
      console.error("Unable to read orders:", error);
      return [];
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };

      return entities[character];
    });
  }

  function formatPrice(amount) {
    const number = Number(amount);

    return "₹" + (Number.isFinite(number) ? number : 0).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    );
  }

  function formatDate(dateValue) {
    if (!dateValue) return "Date not available";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Date not available";
    }

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function normalizeStatus(status) {
    const value = String(status || "Placed").toLowerCase();

    const allowedStatuses = [
      "placed",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled"
    ];

    return allowedStatuses.includes(value) ? value : "placed";
  }

  function statusLabel(status) {
    const labels = {
      placed: "Placed",
      confirmed: "Confirmed",
      processing: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled"
    };

    return labels[status] || "Placed";
  }

  function getPaymentLabel(method) {
    const paymentMethods = {
      cod: "Cash on Delivery",
      online: "Online Payment"
    };

    return paymentMethods[String(method || "").toLowerCase()]
      || "Not specified";
  }

  function getOrderItems(order) {
    return Array.isArray(order.items) ? order.items : [];
  }

  function getOrderTotal(order) {
    if (order.total !== undefined && order.total !== null) {
      return Number(order.total) || 0;
    }

    const itemsTotal = getOrderItems(order).reduce(function (sum, item) {
      return sum + (Number(item.price) || 0) *
        Math.max(0, Number(item.quantity) || 0);
    }, 0);

    return itemsTotal;
  }

  function renderItemPreview(item) {
    const name = escapeHTML(item.name || "Product");
    const image = escapeHTML(item.image || "");
    const quantity = Math.max(0, Number(item.quantity) || 0);
    const price = formatPrice(item.price);

    return `
      <div class="order-item-preview">
        <img
          src="${image}"
          alt="${name}"
          loading="lazy"
          onerror="this.style.display='none'">

        <div class="order-item-info">
          <h4>${name}</h4>
          <p>Qty: ${quantity}</p>
          <p>${price} each</p>
        </div>
      </div>
    `;
  }

  function renderAddress(order) {
    const address = order.address || {};
    const customer = order.customer || {};

    const addressParts = [
      address.street,
      address.landmark,
      address.city,
      address.state,
      address.pincode
    ].filter(Boolean);

    return `
      <div class="order-detail-block">
        <h4><i class="fa-solid fa-location-dot"></i> Delivery Address</h4>
        <p>${escapeHTML(addressParts.join(", ") || "Address not available")}</p>
        <p><strong>Customer:</strong> ${escapeHTML(customer.fullName || "Not provided")}</p>
        <p><strong>Phone:</strong> ${escapeHTML(customer.phone || "Not provided")}</p>
        <p><strong>Email:</strong> ${escapeHTML(customer.email || "Not provided")}</p>
        ${address.notes
          ? `<p><strong>Notes:</strong> ${escapeHTML(address.notes)}</p>`
          : ""}
      </div>
    `;
  }

  function renderBreakdown(order) {
    const subtotal = Number(order.subtotal) || 0;
    const shipping = Number(order.shipping) || 0;
    const discount = Number(order.discount) || 0;
    const total = getOrderTotal(order);

    return `
      <div class="order-breakdown">
        <div class="order-breakdown-row">
          <span>Subtotal</span>
          <span>${formatPrice(subtotal)}</span>
        </div>

        <div class="order-breakdown-row">
          <span>Shipping</span>
          <span>${shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>

        ${discount > 0 ? `
          <div class="order-breakdown-row">
            <span>Discount</span>
            <span>−${formatPrice(discount)}</span>
          </div>
        ` : ""}

        <div class="order-breakdown-row total">
          <span>Total Paid / Due</span>
          <span>${formatPrice(total)}</span>
        </div>
      </div>
    `;
  }

  function renderOrder(order, index) {
    const id = escapeHTML(order.id || "Order " + (index + 1));
    const status = normalizeStatus(order.status);
    const items = getOrderItems(order);
    const createdAt = formatDate(order.createdAt);
    const payment = escapeHTML(getPaymentLabel(order.paymentMethod));
    const total = formatPrice(getOrderTotal(order));
    const detailsId = "order-details-" + index;

    const previewItems = items.length
      ? items.slice(0, 2).map(renderItemPreview).join("")
      : '<p>No product details available.</p>';

    const moreItems = items.length > 2
      ? `<p class="order-payment">And ${items.length - 2} more item(s)</p>`
      : "";

    return `
      <article class="order-card">
        <div class="order-card-header">
          <div>
            <div class="order-id-label">ORDER ID</div>
            <h3 class="order-id">${id}</h3>
            <p class="order-date">Placed on ${createdAt}</p>
          </div>

          <div class="order-header-right">
            <span class="order-status status-${status}">
              <i class="fa-solid fa-circle"></i>
              ${statusLabel(status)}
            </span>
            <div class="order-total">${total}</div>
          </div>
        </div>

        <div class="order-card-body">
          <div class="order-items-preview">
            ${previewItems}
          </div>
          ${moreItems}
        </div>

        <div class="order-card-footer">
          <div class="order-payment">
            Payment: <strong>${payment}</strong>
          </div>

          <button
            class="order-details-btn"
            type="button"
            aria-expanded="false"
            aria-controls="${detailsId}"
            data-details="${detailsId}">
            View Details
            <i class="fa-solid fa-chevron-down"></i>
          </button>
        </div>

        <div class="order-details" id="${detailsId}" hidden>
          <h3>Order Details</h3>

          <div class="order-detail-grid">
            <div class="order-detail-block">
              <h4><i class="fa-solid fa-receipt"></i> Order Information</h4>
              <p><strong>Order ID:</strong> ${id}</p>
              <p><strong>Order Date:</strong> ${createdAt}</p>
              <p><strong>Status:</strong> ${statusLabel(status)}</p>
              <p><strong>Payment:</strong> ${payment}</p>
            </div>

            ${renderAddress(order)}
          </div>

          <div class="order-full-items">
            <h3 style="margin-top:20px">Items in this order</h3>
            <div class="order-items-preview">
              ${items.length
                ? items.map(renderItemPreview).join("")
                : "<p>No item details available.</p>"}
            </div>
          </div>

          ${renderBreakdown(order)}
        </div>
      </article>
    `;
  }

  function renderOrders() {
    const orders = getOrders().slice().reverse();
    const searchTerm = orderSearch.value.trim().toLowerCase();
    const selectedStatus = orderStatusFilter.value;

    const filteredOrders = orders.filter(function (order) {
      const status = normalizeStatus(order.status);
      const items = getOrderItems(order);

      const searchableText = [
        order.id || "",
        ...items.map(function (item) {
          return item.name || "";
        })
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);
      const matchesStatus =
        selectedStatus === "all" || status === selectedStatus;

      return matchesSearch && matchesStatus;
    });

    ordersSummary.textContent =
      `${filteredOrders.length} of ${orders.length} order(s)`;

    if (filteredOrders.length === 0) {
      ordersList.innerHTML = "";
      ordersEmpty.hidden = false;

      if (orders.length === 0) {
        emptyTitle.textContent = "No orders yet";
        emptyMessage.textContent =
          "You have not placed an order yet. Explore our products and find your beauty essentials.";
      } else {
        emptyTitle.textContent = "No matching orders";
        emptyMessage.textContent =
          "Try a different search term or select another order status.";
      }

      return;
    }

    ordersEmpty.hidden = true;

    ordersList.innerHTML = filteredOrders.map(function (order, index) {
      return renderOrder(order, index);
    }).join("");
  }

  // Expand and collapse order details.
  ordersList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-details]");

    if (!button) return;

    const detailsId = button.dataset.details;
    const details = document.getElementById(detailsId);

    if (!details) return;

    const isOpening = details.hidden;
    details.hidden = !isOpening;

    button.setAttribute("aria-expanded", String(isOpening));
    button.innerHTML = isOpening
      ? 'Hide Details <i class="fa-solid fa-chevron-up"></i>'
      : 'View Details <i class="fa-solid fa-chevron-down"></i>';
  });

  orderSearch.addEventListener("input", renderOrders);
  orderStatusFilter.addEventListener("change", renderOrders);

  renderOrders();
});