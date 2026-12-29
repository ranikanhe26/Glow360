/* =========================================================
   GLOW360 - FORGOT PASSWORD JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const form =
        document.getElementById("forgotPasswordForm");

    const emailInput =
        document.getElementById("recoveryEmail");

    const emailError =
        document.getElementById("recoveryEmailError");

    const button =
        document.getElementById("recoveryButton");

    const message =
        document.getElementById("recoveryMessage");


    /* =====================================================
       EMAIL VALIDATION
       ===================================================== */

    function isValidEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email);

    }


    /* =====================================================
       CLEAR ERROR
       ===================================================== */

    function clearError() {

        emailInput.classList.remove(
            "input-error-border"
        );

        emailError.textContent = "";

    }


    /* =====================================================
       SHOW MESSAGE
       ===================================================== */

    function showMessage(text, type) {

        message.textContent = text;

        message.className =
            "auth-message " + type;

    }


    /* =====================================================
       FORM SUBMIT
       ===================================================== */

    if (form) {

        form.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                clearError();

                message.textContent = "";

                message.className =
                    "auth-message";


                const email =
                    emailInput.value.trim();


                /* -----------------------------------------
                   VALIDATION
                   ----------------------------------------- */

                if (email === "") {

                    emailInput.classList.add(
                        "input-error-border"
                    );

                    emailError.textContent =
                        "Please enter your email address.";

                    return;

                }


                if (!isValidEmail(email)) {

                    emailInput.classList.add(
                        "input-error-border"
                    );

                    emailError.textContent =
                        "Please enter a valid email address.";

                    return;

                }


                /* -----------------------------------------
                   LOADING
                   ----------------------------------------- */

                button.disabled = true;

                button.classList.add("loading");


                const buttonText =
                    button.querySelector(".btn-text");


                if (buttonText) {

                    buttonText.textContent =
                        "Sending...";

                }


                try {

                    /*
                     * TEMPORARY FRONTEND MODE
                     *
                     * Later this will become:
                     *
                     * fetch("../backend/api/forgot-password.php", {
                     *
                     *     method: "POST",
                     *
                     *     headers: {
                     *         "Content-Type":
                     *             "application/json"
                     *     },
                     *
                     *     body: JSON.stringify({
                     *         email: email
                     *     })
                     *
                     * });
                     */


                    await new Promise(
                        function (resolve) {

                            setTimeout(
                                resolve,
                                1000
                            );

                        }
                    );


                    showMessage(
                        "If an account exists with this email, a password reset link will be sent.",
                        "success"
                    );


                    /*
                     * Security note:
                     *
                     * We intentionally don't reveal whether
                     * the email exists in the database.
                     */

                    emailInput.value = "";


                } catch (error) {

                    console.error(
                        "Password recovery error:",
                        error
                    );


                    showMessage(
                        "Unable to process your request. Please try again.",
                        "error"
                    );


                } finally {

                    button.disabled = false;

                    button.classList.remove(
                        "loading"
                    );


                    if (buttonText) {

                        buttonText.textContent =
                            "Send Reset Link";

                    }

                }

            }
        );

    }


    /* =====================================================
       CLEAR ERROR WHILE TYPING
       ===================================================== */

    if (emailInput) {

        emailInput.addEventListener(
            "input",
            function () {

                clearError();

                message.textContent = "";

                message.className =
                    "auth-message";

            }
        );

    }

});