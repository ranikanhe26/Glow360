document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // MOBILE NAVIGATION
    // ================================

    const mobileMenuBtn = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            mobileMenuBtn.classList.toggle("active");
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                mobileMenuBtn.classList.remove("active");
            });
        });

        document.addEventListener("click", function (event) {
            if (
                !navMenu.contains(event.target) &&
                !mobileMenuBtn.contains(event.target)
            ) {
                navMenu.classList.remove("active");
                mobileMenuBtn.classList.remove("active");
            }
        });
    }

    // ================================
    // MOBILE DROPDOWN
    // ================================

    document.querySelectorAll(".dropdown-toggle").forEach(function (toggle) {
        toggle.addEventListener("click", function (event) {
            if (window.innerWidth <= 992) {
                event.preventDefault();

                const dropdown = toggle.closest(".nav-dropdown");

                if (dropdown) {
                    dropdown.classList.toggle("active");
                }
            }
        });
    });

    // ================================
    // CART COUNT
    // ================================

    function updateCartCount() {
        const cartBadges = document.querySelectorAll(".cart-count");

        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("glow360Cart")) || [];
        } catch (error) {
            cart = [];
        }

        const totalItems = cart.reduce(function (total, item) {
            return total + (Number(item.quantity) || 1);
        }, 0);

        cartBadges.forEach(function (badge) {
            badge.textContent = totalItems;
        });
    }

    updateCartCount();

    // ================================
    // SCROLL TO TOP
    // ================================

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (scrollTopBtn) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }
        });

        scrollTopBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ================================
    // CONTACT FORM
    // ================================

    const contactForm = document.getElementById("contactForm");

    const contactToast = document.getElementById("contactToast");

    function showToast(message, type = "success") {
        if (!contactToast) {
            alert(message);
            return;
        }

        contactToast.textContent = message;
        contactToast.className = "show " + type;

        setTimeout(function () {
            contactToast.className = "";
        }, 3500);
    }

    function setError(errorId, message) {
        const errorElement = document.getElementById(errorId);

        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    function clearErrors() {
        [
            "nameError",
            "emailError",
            "phoneError",
            "subjectError",
            "messageError"
        ].forEach(function (id) {
            setError(id, "");
        });
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePhone(phone) {
        const cleanedPhone = phone.replace(/[\s-]/g, "");
        return /^(\+91)?[6-9]\d{9}$/.test(cleanedPhone);
    }

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            clearErrors();

            const name = document.getElementById("contactName")?.value.trim() || "";
            const email = document.getElementById("contactEmail")?.value.trim() || "";
            const phone = document.getElementById("contactPhone")?.value.trim() || "";
            const subject = document.getElementById("contactSubject")?.value.trim() || "";
            const message = document.getElementById("contactMessage")?.value.trim() || "";

            let isValid = true;

            // Name validation
            if (name.length < 2) {
                setError("nameError", "Please enter your name.");
                isValid = false;
            }

            // Email validation
            if (!validateEmail(email)) {
                setError("emailError", "Please enter a valid email address.");
                isValid = false;
            }

            // Phone validation
            if (!validatePhone(phone)) {
                setError("phoneError", "Please enter a valid 10-digit Indian mobile number.");
                isValid = false;
            }

            // Subject validation
            if (!subject) {
                setError("subjectError", "Please select a subject.");
                isValid = false;
            }

            // Message validation
            if (message.length < 10) {
                setError("messageError", "Message must contain at least 10 characters.");
                isValid = false;
            }

            if (!isValid) {
                showToast("Please correct the highlighted fields.", "error");
                return;
            }

            // Create contact message
            const contactMessage = {
                id: Date.now(),
                name: name,
                email: email,
                phone: phone,
                subject: subject,
                message: message,
                date: new Date().toISOString(),
                status: "New"
            };

            // Save message in localStorage
            try {
                const savedMessages = JSON.parse(
                    localStorage.getItem("glow360ContactMessages") || "[]"
                );

                savedMessages.push(contactMessage);

                localStorage.setItem(
                    "glow360ContactMessages",
                    JSON.stringify(savedMessages)
                );

                contactForm.reset();

                showToast(
                    "Thank you! Your message has been saved successfully.",
                    "success"
                );

            } catch (error) {
                console.error("Contact message storage error:", error);

                showToast(
                    "Unable to save your message. Please try again.",
                    "error"
                );
            }
        });
    }



// Save message in localStorage
try {
let savedMessages = [];

const existingMessages = localStorage.getItem("glow360ContactMessages");

if (existingMessages) {
    const parsedMessages = JSON.parse(existingMessages);

    if (Array.isArray(parsedMessages)) {
        savedMessages = parsedMessages;
    }
}

savedMessages.push(contactMessage);

localStorage.setItem(
    "glow360ContactMessages",
    JSON.stringify(savedMessages)
);

contactForm.reset();

clearErrors();

showToast(
    "Thank you! Your message has been saved successfully.",
    "success"
);

} catch (error) {
console.error("Contact message storage error:", error);

showToast(
    "Unable to save your message. Please try again.",
    "error"
);

}







    // ================================
    // CLEAR FIELD ERROR WHILE TYPING
    // ================================

    const fieldErrorMap = {
        contactName: "nameError",
        contactEmail: "emailError",
        contactPhone: "phoneError",
        contactSubject: "subjectError",
        contactMessage: "messageError"
    };

    Object.keys(fieldErrorMap).forEach(function (fieldId) {
        const field = document.getElementById(fieldId);

        if (field) {
            field.addEventListener("input", function () {
                setError(fieldErrorMap[fieldId], "");
            });

            field.addEventListener("change", function () {
                setError(fieldErrorMap[fieldId], "");
            });
        }
    });

});