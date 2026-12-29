/* =========================================
   GLOW360 - GIFT CARDS PAGE
   Gift selection, preview, validation,
   and add-to-cart functionality
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const giftButtons = document.querySelectorAll(".gift-select-btn");
    const giftForm = document.getElementById("giftCardForm");

    const senderNameInput = document.getElementById("senderName");
    const receiverNameInput = document.getElementById("receiverName");
    const receiverEmailInput = document.getElementById("receiverEmail");
    const giftMessageInput = document.getElementById("giftMessage");

    const selectedGiftName = document.getElementById("selectedGiftName");
    const selectedGiftPrice = document.getElementById("selectedGiftPrice");

    const previewGiftPrice = document.getElementById("previewGiftPrice");
    const previewReceiver = document.getElementById("previewReceiver");
    const previewMessage = document.getElementById("previewMessage");

    const giftToast = document.getElementById("giftToast");

    let selectedGift = null;
    let toastTimer = null;

    /* =====================================
       FORMAT PRICE
    ===================================== */

    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    /* =====================================
       TOAST MESSAGE
    ===================================== */

    function showToast(message) {
        if (!giftToast) {
            alert(message);
            return;
        }

        giftToast.textContent = message;
        giftToast.hidden = false;

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            giftToast.hidden = true;
        }, 3000);
    }

    /* =====================================
       SELECT GIFT CARD
    ===================================== */

    function selectGiftCard(button) {
        const giftId = button.dataset.giftId;
        const giftName = button.dataset.giftName;
        const giftPrice = Number(button.dataset.giftPrice);

        if (!giftId || !giftName || !Number.isFinite(giftPrice)) {
            showToast("Gift card details are missing.");
            return;
        }

        selectedGift = {
            id: giftId,
            name: giftName,
            price: giftPrice,
            image: button.dataset.giftImage || ""
        };

        /* Update selected button appearance */

        giftButtons.forEach(function (giftButton) {
            giftButton.classList.remove("active");
            giftButton.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        /* Update selected gift summary */

        if (selectedGiftName) {
            selectedGiftName.textContent = selectedGift.name;
        }

        if (selectedGiftPrice) {
            selectedGiftPrice.textContent = formatPrice(selectedGift.price);
        }

        /* Update preview price */

        if (previewGiftPrice) {
            previewGiftPrice.textContent = formatPrice(selectedGift.price);
        }

        showToast(selectedGift.name + " selected.");
    }

    giftButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectGiftCard(button);
        });

        button.setAttribute("aria-pressed", "false");
    });

    /* =====================================
       LIVE PREVIEW
    ===================================== */

    function updateGiftPreview() {
        const receiverName = receiverNameInput
            ? receiverNameInput.value.trim()
            : "";

        const giftMessage = giftMessageInput
            ? giftMessageInput.value.trim()
            : "";

        if (previewReceiver) {
            previewReceiver.textContent =
                receiverName || "Your loved one";
        }

        if (previewMessage) {
            previewMessage.textContent =
                giftMessage || "A little beauty and happiness, just for you!";
        }
    }

    if (receiverNameInput) {
        receiverNameInput.addEventListener(
            "input",
            updateGiftPreview
        );
    }

    if (giftMessageInput) {
        giftMessageInput.addEventListener(
            "input",
            updateGiftPreview
        );
    }

    /* =====================================
       GET CART FROM LOCAL STORAGE
    ===================================== */

    function getCart() {
        try {
            const savedCart = localStorage.getItem("glow360Cart");

            if (!savedCart) {
                return [];
            }

            const parsedCart = JSON.parse(savedCart);

            return Array.isArray(parsedCart) ? parsedCart : [];
        } catch (error) {
            console.error("Could not read Glow360 cart:", error);
            return [];
        }
    }

    /* =====================================
       SAVE CART TO LOCAL STORAGE
    ===================================== */

    function saveCart(cart) {
        try {
            localStorage.setItem(
                "glow360Cart",
                JSON.stringify(cart)
            );

            return true;
        } catch (error) {
            console.error("Could not save Glow360 cart:", error);
            showToast("Could not update cart. Please try again.");
            return false;
        }
    }

    /* =====================================
       ADD GIFT CARD TO CART
    ===================================== */

    function addGiftCardToCart() {
        if (!selectedGift) {
            showToast("Please select a gift card first.");
            return;
        }

        const senderName = senderNameInput
            ? senderNameInput.value.trim()
            : "";

        const receiverName = receiverNameInput
            ? receiverNameInput.value.trim()
            : "";

        const receiverEmail = receiverEmailInput
            ? receiverEmailInput.value.trim()
            : "";

        const giftMessage = giftMessageInput
            ? giftMessageInput.value.trim()
            : "";

        if (!senderName) {
            showToast("Please enter your name.");
            senderNameInput.focus();
            return;
        }

        if (!receiverName) {
            showToast("Please enter the recipient's name.");
            receiverNameInput.focus();
            return;
        }

        if (!receiverEmail) {
            showToast("Please enter the recipient's email.");
            receiverEmailInput.focus();
            return;
        }

        if (
            receiverEmailInput &&
            !receiverEmailInput.checkValidity()
        ) {
            showToast("Please enter a valid email address.");
            receiverEmailInput.focus();
            return;
        }

        const cart = getCart();

        /*
           Each personalized gift card gets a unique cart ID.
           This allows different recipients or messages to
           have separate gift card items in the cart.
        */

        const giftCartItem = {
            id: selectedGift.id + "_" + Date.now(),
            giftCardId: selectedGift.id,
            name: selectedGift.name,
            price: selectedGift.price,
            image: selectedGift.image,
            quantity: 1,
            category: "Gift Card",
            giftDetails: {
                senderName: senderName,
                receiverName: receiverName,
                receiverEmail: receiverEmail,
                message: giftMessage
            }
        };

        cart.push(giftCartItem);

        if (saveCart(cart)) {
            showToast("Gift card added to your cart!");

            /*
               Update cart count if the shared navbar
               has a cart count element.
            */

            if (typeof window.updateCartCount === "function") {
                window.updateCartCount();
            }

            /*
               If your main.js uses another cart count
               function, it can remain unchanged.
            */
        }
    }

    /* =====================================
       FORM SUBMIT
    ===================================== */

    if (giftForm) {
        giftForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!giftForm.checkValidity()) {
                giftForm.reportValidity();
                return;
            }

            addGiftCardToCart();
        });
    }

    /* =====================================
       INITIAL PREVIEW
    ===================================== */

    updateGiftPreview();

    if (selectedGiftPrice && !selectedGift) {
        selectedGiftPrice.textContent = "Select a gift card";
    }

    if (previewGiftPrice && !selectedGift) {
        previewGiftPrice.textContent = "₹0";
    }
});