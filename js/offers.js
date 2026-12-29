// Glow360 Offers Page

document.addEventListener("DOMContentLoaded", function () {
  const offerCards = Array.from(document.querySelectorAll(".offer-card"));
  const filterButtons = document.querySelectorAll(".offer-filter");
  const searchInput = document.getElementById("offerSearch");
  const noOffers = document.getElementById("noOffers");
  const copyPromo = document.getElementById("copyPromo");
  const promoMessage = document.getElementById("promoMessage");

  let activeCategory = "all";

  function filterOffers() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    offerCards.forEach(function (card) {
      const category = card.dataset.category || "";
      const searchableText = (
        card.dataset.search + " " + card.textContent
      ).toLowerCase();

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const matchesSearch = searchableText.includes(searchTerm);
      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    noOffers.hidden = visibleCount !== 0;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.category;

      filterButtons.forEach(function (item) {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      filterOffers();
    });

    button.setAttribute(
      "aria-pressed",
      String(button.classList.contains("active"))
    );
  });

  searchInput.addEventListener("input", filterOffers);

  copyPromo.addEventListener("click", async function () {
    const code = copyPromo.dataset.code;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = code;
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();

        const copied = document.execCommand("copy");
        temporaryInput.remove();

        if (!copied) throw new Error("Copy was not successful");
      }

      promoMessage.textContent = "Code " + code + " copied!";
      copyPromo.innerHTML =
        '<i class="fa-solid fa-check"></i> Copied!';
    } catch (error) {
      promoMessage.textContent = "Your promo code is: " + code;
    }
  });

  filterOffers();
});