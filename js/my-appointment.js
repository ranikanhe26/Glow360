/* =========================================
   GLOW360 MY APPOINTMENTS
   Cancel Appointment Feature
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const appointmentsList = document.getElementById("appointmentsList");
    const appointmentCount = document.getElementById("appointmentCount");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let activeFilter = "all";
    let appointments = [];

    function loadAppointments() {
        try {
            const saved = JSON.parse(
                localStorage.getItem("glow360Appointments") || "[]"
            );

            appointments = Array.isArray(saved) ? saved : [];
        } catch (error) {
            appointments = [];
        }
    }

    function saveAppointments() {
        localStorage.setItem(
            "glow360Appointments",
            JSON.stringify(appointments)
        );
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function getBookingId(item) {
        return String(item.id || item.bookingId || "");
    }

    function formatDate(value) {
        if (!value) return "Not selected";

        const date = new Date(value + "T00:00:00");

        if (Number.isNaN(date.getTime())) return value;

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function formatCurrency(value) {
        return "₹" + (Number(value) || 0).toLocaleString("en-IN");
    }

    function isCancelled(item) {
        return String(item.status || "").toLowerCase() === "cancelled";
    }

    function isPastAppointment(item) {
        const dateValue = item.date || item.appointmentDate;

        if (!dateValue) return false;

        const appointmentDate = new Date(dateValue + "T23:59:59");

        return !Number.isNaN(appointmentDate.getTime()) &&
            appointmentDate < new Date();
    }

    function renderAppointments() {
        const filtered = appointments.filter(function (item) {
            if (activeFilter === "upcoming") {
                return !isCancelled(item) && !isPastAppointment(item);
            }

            if (activeFilter === "past") {
                return isPastAppointment(item);
            }

            return true;
        });

        appointmentCount.textContent =
            filtered.length +
            (filtered.length === 1 ? " appointment" : " appointments");

        if (filtered.length === 0) {
            appointmentsList.innerHTML = `
                <div class="appointment-empty">
                    <i class="fa-regular fa-calendar-xmark"></i>
                    <h3>No appointments found</h3>
                    <p>Your bookings will appear here after you book an appointment.</p>
                    <a href="booking.html" class="book-new-btn">
                        <i class="fa-solid fa-plus"></i>
                        Book an Appointment
                    </a>
                </div>
            `;
            return;
        }

        const sorted = [...filtered].sort(function (a, b) {
            return String(b.createdAt || "").localeCompare(
                String(a.createdAt || "")
            );
        });

        appointmentsList.innerHTML = sorted.map(function (item) {
            const past = isPastAppointment(item);
            const cancelled = isCancelled(item);

            const service =
                item.service || item.serviceName || "Beauty Service";

            const beautician =
                item.beautician ||
                item.beauticianName ||
                "Any Available Beautician";

            const bookingId = getBookingId(item) || "Not available";
            const date = item.date || item.appointmentDate || "";
            const time = item.time || item.appointmentTime || "Not selected";
            const customer = item.customerName || item.name || "—";
            const phone = item.phone || item.customerPhone || "—";
            const price = item.price ?? item.totalPrice ?? item.amount ?? 0;

            let statusText = item.status || "Confirmed";
            let statusClass = "";
            let statusIcon = "fa-circle-check";

            if (cancelled) {
                statusText = "Cancelled";
                statusClass = "cancelled";
                statusIcon = "fa-ban";
            } else if (past) {
                statusText = "Past Appointment";
                statusClass = "past";
                statusIcon = "fa-clock";
            }

            const cancelButton = (!past && !cancelled && bookingId !== "Not available")
                ? `
                    <button
                        type="button"
                        class="cancel-appointment-btn"
                        data-booking-id="${escapeHTML(bookingId)}"
                    >
                        <i class="fa-solid fa-calendar-xmark"></i>
                        Cancel Appointment
                    </button>
                `
                : "";

            return `
                <article class="appointment-card">
                    <div class="appointment-card-top">
                        <div>
                            <h3 class="appointment-service">
                                ${escapeHTML(service)}
                            </h3>
                            <span class="appointment-id">
                                Booking ID: ${escapeHTML(bookingId)}
                            </span>
                        </div>

                        <span class="appointment-status ${statusClass}">
                            <i class="fa-solid ${statusIcon}"></i>
                            ${escapeHTML(statusText)}
                        </span>
                    </div>

                    <div class="appointment-details">
                        <div class="appointment-detail">
                            <div class="appointment-detail-icon">
                                <i class="fa-solid fa-user-check"></i>
                            </div>
                            <div>
                                <small>Beautician</small>
                                <strong>${escapeHTML(beautician)}</strong>
                            </div>
                        </div>

                        <div class="appointment-detail">
                            <div class="appointment-detail-icon">
                                <i class="fa-regular fa-calendar"></i>
                            </div>
                            <div>
                                <small>Appointment Date</small>
                                <strong>${escapeHTML(formatDate(date))}</strong>
                            </div>
                        </div>

                        <div class="appointment-detail">
                            <div class="appointment-detail-icon">
                                <i class="fa-regular fa-clock"></i>
                            </div>
                            <div>
                                <small>Time</small>
                                <strong>${escapeHTML(time)}</strong>
                            </div>
                        </div>

                        <div class="appointment-detail">
                            <div class="appointment-detail-icon">
                                <i class="fa-regular fa-user"></i>
                            </div>
                            <div>
                                <small>Customer</small>
                                <strong>${escapeHTML(customer)}</strong>
                            </div>
                        </div>

                        <div class="appointment-detail">
                            <div class="appointment-detail-icon">
                                <i class="fa-solid fa-phone"></i>
                            </div>
                            <div>
                                <small>Phone</small>
                                <strong>${escapeHTML(phone)}</strong>
                            </div>
                        </div>
                    </div>

                    <div class="appointment-card-bottom">
                        <div>
                            <span class="appointment-price-label">Total Amount</span>
                            <strong class="appointment-price">
                                ${escapeHTML(formatCurrency(price))}
                            </strong>
                        </div>

                        ${cancelButton}
                    </div>
                </article>
            `;
        }).join("");
    }

    /* CANCEL APPOINTMENT */

    appointmentsList.addEventListener("click", function (event) {
        const button = event.target.closest(".cancel-appointment-btn");

        if (!button) return;

        const bookingId = button.dataset.bookingId;

        const confirmed = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (!confirmed) return;

        const appointment = appointments.find(function (item) {
            return getBookingId(item) === bookingId;
        });

        if (!appointment || isCancelled(appointment)) {
            window.alert("This appointment is already cancelled or unavailable.");
            return;
        }

        if (isPastAppointment(appointment)) {
            window.alert("Past appointments cannot be cancelled.");
            return;
        }

        appointment.status = "Cancelled";
        appointment.cancelledAt = new Date().toISOString();

        try {
            saveAppointments();
        } catch (error) {
            appointment.status = "Confirmed";
            delete appointment.cancelledAt;

            window.alert("Unable to save cancellation. Please try again.");
            return;
        }

        // Update the current booking too, if it is the same appointment.
        try {
            const current = JSON.parse(
                localStorage.getItem("glow360CurrentBooking") || "null"
            );

            if (current && getBookingId(current) === bookingId) {
                current.status = "Cancelled";
                current.cancelledAt = appointment.cancelledAt;

                localStorage.setItem(
                    "glow360CurrentBooking",
                    JSON.stringify(current)
                );
            }
        } catch (error) {
            console.warn("Could not update current booking:", error);
        }

        window.alert("Appointment cancelled successfully.");
        renderAppointments();
    });

    /* FILTER BUTTONS */

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            activeFilter = button.dataset.filter || "all";

            filterButtons.forEach(function (item) {
                item.classList.toggle("active", item === button);
            });

            renderAppointments();
        });
    });

    /* CART COUNT */

    function updateCartCount() {
        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("glow360Cart") || "[]");
        } catch (error) {
            cart = [];
        }

        const count = Array.isArray(cart)
            ? cart.reduce(function (sum, item) {
                return sum + Number(item.quantity || 1);
            }, 0)
            : 0;

        document.querySelectorAll(".cart-count").forEach(function (element) {
            element.textContent = count;
        });
    }

    loadAppointments();
    renderAppointments();
    updateCartCount();
});