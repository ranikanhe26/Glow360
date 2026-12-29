/* =========================================
   GLOW360 BOOKING
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) {
        return;
    }


    /* =========================================
       ELEMENTS
    ========================================= */

    const serviceSelect = document.getElementById("service");
    const beauticianSelect = document.getElementById("beautician");
    const dateInput = document.getElementById("appointmentDate");
    const timeSelect = document.getElementById("appointmentTime");

    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const emailInput = document.getElementById("customerEmail");

    const termsCheckbox = document.getElementById("bookingTerms");

    const summaryService = document.getElementById("summaryService");
    const summaryBeautician = document.getElementById("summaryBeautician");
    const summaryDate = document.getElementById("summaryDate");
    const summaryTime = document.getElementById("summaryTime");

    const servicePrice = document.getElementById("servicePrice");
    const totalPrice = document.getElementById("totalPrice");

    const cartCount = document.getElementById("cartCount");


    /* =========================================
       URL PARAMETERS
    ========================================= */

    const params = new URLSearchParams(window.location.search);

    const serviceFromURL = params.get("service");
    const beauticianFromURL = params.get("beautician");


    /* =========================================
       DATE SETUP
    ========================================= */

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    const todayString = `${year}-${month}-${day}`;

    dateInput.min = todayString;


    /* =========================================
       SELECT SERVICE FROM URL
    ========================================= */

    if (serviceFromURL) {

        const decodedService = decodeURIComponent(serviceFromURL)
            .replace(/-/g, " ");

        let found = false;

        Array.from(serviceSelect.options).forEach(function (option) {

            if (
                option.value.toLowerCase() ===
                decodedService.toLowerCase()
            ) {

                option.selected = true;

                found = true;

            }

        });

        if (!found) {

            Array.from(serviceSelect.options).forEach(function (option) {

                if (
                    option.textContent
                        .toLowerCase()
                        .includes(decodedService.toLowerCase())
                ) {

                    option.selected = true;

                }

            });

        }

    }


    /* =========================================
       SELECT BEAUTICIAN FROM URL
    ========================================= */

    if (beauticianFromURL) {

        const decodedBeautician =
            decodeURIComponent(beauticianFromURL)
                .replace(/-/g, " ");

        Array.from(beauticianSelect.options).forEach(function (option) {

            if (
                option.value.toLowerCase() ===
                decodedBeautician.toLowerCase()
            ) {

                option.selected = true;

            }

        });

    }


    /* =========================================
       SERVICE CHANGE
    ========================================= */

    serviceSelect.addEventListener("change", updateSummary);


    /* =========================================
       BEAUTICIAN CHANGE
    ========================================= */

    beauticianSelect.addEventListener("change", updateSummary);


    /* =========================================
       DATE CHANGE
    ========================================= */

    dateInput.addEventListener("change", function () {

        updateSummary();

        clearError(dateInput);

    });


    /* =========================================
       TIME CHANGE
    ========================================= */

    timeSelect.addEventListener("change", function () {

        updateSummary();

        clearError(timeSelect);

    });


    /* =========================================
       PHONE INPUT
    ========================================= */

    phoneInput.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "");

        if (this.value.length > 10) {

            this.value = this.value.substring(0, 10);

        }

    });


    /* =========================================
       UPDATE SUMMARY
    ========================================= */

    function updateSummary() {

        /* SERVICE */

        const selectedService =
            serviceSelect.options[serviceSelect.selectedIndex];

        if (
            selectedService &&
            selectedService.value
        ) {

            summaryService.textContent =
                selectedService.value;

            const price =
                Number(selectedService.dataset.price || 0);

            servicePrice.textContent =
                formatCurrency(price);

            totalPrice.textContent =
                formatCurrency(price);

        } else {

            summaryService.textContent =
                "Not selected";

            servicePrice.textContent =
                "₹0";

            totalPrice.textContent =
                "₹0";

        }


        /* BEAUTICIAN */

        if (beauticianSelect.value) {

            summaryBeautician.textContent =
                beauticianSelect.value;

        } else {

            summaryBeautician.textContent =
                "Any available";

        }


        /* DATE */

        if (dateInput.value) {

            const date =
                new Date(dateInput.value + "T00:00:00");

            summaryDate.textContent =
                date.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                });

        } else {

            summaryDate.textContent =
                "Not selected";

        }


        /* TIME */

        if (timeSelect.value) {

            summaryTime.textContent =
                timeSelect.value;

        } else {

            summaryTime.textContent =
                "Not selected";

        }

    }


    /* =========================================
       FORM SUBMIT
    ========================================= */

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Booking form submitted!");


        clearAllErrors();


        if (!validateForm()) {

            showToast(
                "Please complete all required fields.",
                "error"
            );

            return;

        }


        const selectedService =
            serviceSelect.options[serviceSelect.selectedIndex];

        const price =
            Number(selectedService.dataset.price || 0);


        const bookingId =
            generateBookingId();


        const booking = {

            id: bookingId,

            service: serviceSelect.value,

            price: price,

            beautician:
                beauticianSelect.value ||
                "Any Available Beautician",

            date: dateInput.value,

            time: timeSelect.value,

            customerName: nameInput.value.trim(),

            phone: phoneInput.value.trim(),

            email: emailInput.value.trim(),

            notes:
                document.getElementById("bookingNotes")
                    .value.trim(),

            status: "Confirmed",

            createdAt:
                new Date().toISOString()

        };


        /* =========================================
           SAVE APPOINTMENT
        ========================================= */

        let appointments = [];

        try {

            appointments =
                JSON.parse(
                    localStorage.getItem(
                        "glow360Appointments"
                    )
                ) || [];

        } catch (error) {

            appointments = [];

        }


        appointments.push(booking);


        localStorage.setItem(
            "glow360Appointments",
            JSON.stringify(appointments)
        );


        /* =========================================
           SAVE CURRENT BOOKING
        ========================================= */

        localStorage.setItem(
            "glow360CurrentBooking",
            JSON.stringify(booking)
        );


        /* =========================================
           REDIRECT
        ========================================= */

        showToast(
            "Appointment booked successfully!",
            "success"
        );


        // setTimeout(function () {

        //     window.location.href =
        //         "booking-confirmation.html?id=" +
        //         encodeURIComponent(bookingId);

        // }, 700);

        console.log("Booking ID:", bookingId);

console.log(
    "Saved booking:",
    localStorage.getItem("glow360CurrentBooking")
);

window.location.assign("./booking-confirmation.html?id=" +
    encodeURIComponent(bookingId));

    });


    /* =========================================
       VALIDATION
    ========================================= */

    function validateForm() {

        let valid = true;


        /* SERVICE */

        if (!serviceSelect.value) {

            showError(
                serviceSelect,
                "Please select a service."
            );

            valid = false;

        }


        /* DATE */

        if (!dateInput.value) {

            showError(
                dateInput,
                "Please select appointment date."
            );

            valid = false;

        } else {

            const selectedDate =
                new Date(
                    dateInput.value + "T00:00:00"
                );

            const currentDate =
                new Date();

            currentDate.setHours(0, 0, 0, 0);


            if (selectedDate < currentDate) {

                showError(
                    dateInput,
                    "Please select a future date."
                );

                valid = false;

            }

        }


        /* TIME */

        if (!timeSelect.value) {

            showError(
                timeSelect,
                "Please select appointment time."
            );

            valid = false;

        }


        /* NAME */

        const customerName =
            nameInput.value.trim();

        if (customerName.length < 2) {

            showError(
                nameInput,
                "Please enter your full name."
            );

            valid = false;

        }


        /* PHONE */

        const phone =
            phoneInput.value.trim();

        if (!/^[6-9]\d{9}$/.test(phone)) {

            showError(
                phoneInput,
                "Enter a valid 10-digit mobile number."
            );

            valid = false;

        }


        /* EMAIL */

        const email =
            emailInput.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showError(
                emailInput,
                "Enter a valid email address."
            );

            valid = false;

        }


        /* TERMS */

        if (!termsCheckbox.checked) {

            document.getElementById("termsError")
                .textContent =
                "Please accept the appointment terms.";

            valid = false;

        }


        return valid;

    }


    /* =========================================
       ERROR HELPERS
    ========================================= */

    function showError(input, message) {

        input.classList.add("input-error");

        const errorElement =
            document.getElementById(
                getErrorId(input.id)
            );

        if (errorElement) {

            errorElement.textContent =
                message;

        }

    }


    function clearError(input) {

        input.classList.remove("input-error");

        const errorElement =
            document.getElementById(
                getErrorId(input.id)
            );

        if (errorElement) {

            errorElement.textContent =
                "";

        }

    }


    function clearAllErrors() {

        document
            .querySelectorAll(".input-error")
            .forEach(function (element) {

                element.classList.remove(
                    "input-error"
                );

            });

        document
            .querySelectorAll(".field-error")
            .forEach(function (element) {

                element.textContent = "";

            });

    }


    function getErrorId(inputId) {

        const map = {

            service:
                "serviceError",

            beautician:
                "beauticianError",

            appointmentDate:
                "dateError",

            appointmentTime:
                "timeError",

            customerName:
                "nameError",

            customerPhone:
                "phoneError",

            customerEmail:
                "emailError"

        };

        return map[inputId];

    }


    /* =========================================
       BOOKING ID
    ========================================= */

    function generateBookingId() {

        const random =
            Math.floor(
                100000 +
                Math.random() * 900000
            );

        return "GLW" + random;

    }


    /* =========================================
       CURRENCY
    ========================================= */

    function formatCurrency(amount) {

        return "₹" +
            amount.toLocaleString("en-IN");

    }


    /* =========================================
       TOAST
    ========================================= */

    function showToast(message, type) {

        const oldToast =
            document.querySelector(
                ".booking-toast"
            );

        if (oldToast) {

            oldToast.remove();

        }


        const toast =
            document.createElement("div");

        toast.className =
            "booking-toast " +
            (type || "");


        const icon =
            type === "success"
                ? "fa-circle-check"
                : "fa-circle-exclamation";


        toast.innerHTML = `
            <i class="fa-solid ${icon}"></i>
            <span>${message}</span>
        `;


        document.body.appendChild(toast);


        setTimeout(function () {

            toast.remove();

        }, 3000);

    }


    /* =========================================
       CART COUNT
    ========================================= */

    function updateCartCount() {

        if (!cartCount) {
            return;
        }


        let cart = [];

        try {

            cart =
                JSON.parse(
                    localStorage.getItem(
                        "glow360Cart"
                    )
                ) || [];

        } catch (error) {

            cart = [];

        }


        let count = 0;

        cart.forEach(function (item) {

            count +=
                Number(item.quantity || 1);

        });


        cartCount.textContent =
            count;

    }


    /* =========================================
       INITIAL
    ========================================= */

    updateSummary();

    updateCartCount();


    /* =========================================
       GLOBAL API
    ========================================= */

    window.Glow360Booking = {

        getAppointments: function () {

            try {

                return JSON.parse(
                    localStorage.getItem(
                        "glow360Appointments"
                    )
                ) || [];

            } catch (error) {

                return [];

            }

        },

        getCurrentBooking: function () {

            try {

                return JSON.parse(
                    localStorage.getItem(
                        "glow360CurrentBooking"
                    )
                ) || null;

            } catch (error) {

                return null;

            }

        },

        showToast: showToast

    };

});