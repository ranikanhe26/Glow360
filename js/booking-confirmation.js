/* =========================================
   GLOW360 BOOKING CONFIRMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    let bookingData = null;

try {
    bookingData = JSON.parse(
        localStorage.getItem("glow360CurrentBooking") || "null"
    );
} catch (error) {
    console.error("Booking data read error:", error);
}

    const bookingIdElement =
        document.getElementById("bookingId");

    const serviceElement =
        document.getElementById("confirmationService");

    const beauticianElement =
        document.getElementById("confirmationBeautician");

    const dateElement =
        document.getElementById("confirmationDate");

    const timeElement =
        document.getElementById("confirmationTime");

    const customerElement =
        document.getElementById("confirmationCustomer");

    const phoneElement =
        document.getElementById("confirmationPhone");

    const priceElement =
        document.getElementById("confirmationPrice");


    /* =========================================
       NO BOOKING FOUND
    ========================================= */

    if (!bookingData) {

        bookingIdElement.textContent = "Not Available";

        serviceElement.textContent = "No booking found";

        beauticianElement.textContent = "—";

        dateElement.textContent = "—";

        timeElement.textContent = "—";

        customerElement.textContent = "—";

        phoneElement.textContent = "—";

        priceElement.textContent = "₹0";

        return;
    }


    /* =========================================
       DISPLAY BOOKING DATA
    ========================================= */

    bookingIdElement.textContent =
    bookingData.id ||
    bookingData.bookingId ||
    "GLW000000";

serviceElement.textContent =
    bookingData.service ||
    bookingData.serviceName ||
    "—";


beauticianElement.textContent =
    bookingData.beautician ||
    bookingData.beauticianName ||
    "Any available";


dateElement.textContent =
    formatDate(
        bookingData.appointmentDate ||
        bookingData.date
    );


timeElement.textContent =
    bookingData.appointmentTime ||
    bookingData.time ||
    "—";


customerElement.textContent =
    bookingData.customerName ||
    bookingData.name ||
    "—";


phoneElement.textContent =
    bookingData.customerPhone ||
    bookingData.phone ||
    "—";


const price = Number(
    bookingData.price ??
    bookingData.totalPrice ??
    bookingData.amount ??
    0
);

priceElement.textContent = formatCurrency(price);

    /* =========================================
       COPY BOOKING ID
    ========================================= */

    const copyButton =
        document.getElementById("copyBookingId");

    copyButton.addEventListener("click", async function () {

        const bookingId =
            bookingIdElement.textContent;

        try {

            await navigator.clipboard.writeText(
                bookingId
            );

            showToast(
                "Booking ID copied!"
            );

        } catch (error) {

            showToast(
                "Unable to copy booking ID.",
                "error"
            );

        }

    });


    /* =========================================
       CART COUNT
    ========================================= */

    updateCartCount();

});


/* =========================================
   FORMAT DATE
========================================= */

function formatDate(dateValue) {

    if (!dateValue) {
        return "—";
    }

    const date =
        new Date(dateValue + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
        return dateValue;
    }

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}


/* =========================================
   FORMAT CURRENCY
========================================= */

function formatCurrency(amount) {

    return "₹" +
        Number(amount).toLocaleString("en-IN");
}


/* =========================================
   CART COUNT
========================================= */

function updateCartCount() {

    const cartCountElements =
        document.querySelectorAll(".cart-count");

    let cart = [];

    try {

        cart = JSON.parse(
            localStorage.getItem("glow360Cart") || "[]"
        );

    } catch (error) {

        cart = [];

    }

    let count = 0;

    if (Array.isArray(cart)) {

        cart.forEach(function (item) {

            count += Number(
                item.quantity || 1
            );

        });

    }


    cartCountElements.forEach(function (element) {

        element.textContent = count;

    });

}


/* =========================================
   TOAST
========================================= */

function showToast(message, type = "success") {

    const existingToast =
        document.querySelector(".confirmation-toast");

    if (existingToast) {
        existingToast.remove();
    }


    const toast =
        document.createElement("div");

    toast.className =
        "confirmation-toast " + type;

    toast.innerHTML = `
        <i class="fa-solid ${
            type === "error"
                ? "fa-circle-exclamation"
                : "fa-circle-check"
        }"></i>

        <span>${message}</span>
    `;


    document.body.appendChild(toast);


    setTimeout(function () {

        toast.classList.add("hide");

        setTimeout(function () {
            toast.remove();
        }, 300);

    }, 2500);

}