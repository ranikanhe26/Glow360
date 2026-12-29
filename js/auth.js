/* =========================================================
   GLOW360 - AUTHENTICATION JAVASCRIPT
   Login Page
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
       ===================================================== */

    const loginForm = document.getElementById("loginForm");

    const emailInput = document.getElementById("loginEmail");

    const passwordInput = document.getElementById("loginPassword");

    const togglePassword =
        document.getElementById("togglePassword");

    const rememberMe =
        document.getElementById("rememberMe");

    const loginMessage =
        document.getElementById("loginMessage");

    const loginButton =
        document.querySelector(".auth-submit");

    const googleLogin =
        document.getElementById("googleLogin");


    /* =====================================================
       PASSWORD SHOW / HIDE
       ===================================================== */

    if (togglePassword && passwordInput) {

        togglePassword.addEventListener("click", function () {

            const icon =
                togglePassword.querySelector("i");


            if (passwordInput.type === "password") {

                passwordInput.type = "text";

                icon.classList.remove("fa-eye");

                icon.classList.add("fa-eye-slash");

                togglePassword.setAttribute(
                    "aria-label",
                    "Hide password"
                );

            } else {

                passwordInput.type = "password";

                icon.classList.remove("fa-eye-slash");

                icon.classList.add("fa-eye");

                togglePassword.setAttribute(
                    "aria-label",
                    "Show password"
                );

            }

        });

    }


    /* =====================================================
       HELPERS
       ===================================================== */

    function showError(input, errorElement, message) {

        if (input) {
            input.classList.add("input-error-border");
        }

        if (errorElement) {
            errorElement.textContent = message;
        }

    }


    function clearError(input, errorElement) {

        if (input) {
            input.classList.remove("input-error-border");
        }

        if (errorElement) {
            errorElement.textContent = "";
        }

    }


    function showMessage(message, type) {

        if (!loginMessage) return;

        loginMessage.textContent = message;

        loginMessage.className =
            "auth-message " + type;

    }


    function clearMessage() {

        if (!loginMessage) return;

        loginMessage.textContent = "";

        loginMessage.className = "auth-message";

    }


    /* =====================================================
       EMAIL VALIDATION
       ===================================================== */

    function isValidEmail(email) {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);

    }


    /* =====================================================
       VALIDATE LOGIN FORM
       ===================================================== */

    function validateLoginForm() {

        let isValid = true;


        const emailError =
            document.getElementById("emailError");

        const passwordError =
            document.getElementById("passwordError");


        clearError(emailInput, emailError);

        clearError(passwordInput, passwordError);

        clearMessage();


        /* ---------- EMAIL ---------- */

        const email =
            emailInput.value.trim();


        if (email === "") {

            showError(
                emailInput,
                emailError,
                "Please enter your email address."
            );

            isValid = false;

        } else if (!isValidEmail(email)) {

            showError(
                emailInput,
                emailError,
                "Please enter a valid email address."
            );

            isValid = false;

        }


        /* ---------- PASSWORD ---------- */

        const password =
            passwordInput.value;


        if (password === "") {

            showError(
                passwordInput,
                passwordError,
                "Please enter your password."
            );

            isValid = false;

        } else if (password.length < 6) {

            showError(
                passwordInput,
                passwordError,
                "Password must contain at least 6 characters."
            );

            isValid = false;

        }


        return isValid;

    }


    /* =====================================================
       LOGIN FORM SUBMIT
       ===================================================== */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                /* Validate */

                if (!validateLoginForm()) {
                    return;
                }


                const email =
                    emailInput.value.trim();

                const password =
                    passwordInput.value;


                /* Loading */

                if (loginButton) {

                    loginButton.classList.add("loading");

                    loginButton.disabled = true;

                    const buttonText =
                        loginButton.querySelector(".btn-text");

                    if (buttonText) {
                        buttonText.textContent =
                            "Signing in...";
                    }

                }


                try {

                    /*
                     * =================================================
                     * TEMPORARY FRONTEND MODE
                     *
                     * Backend PHP will be connected later.
                     *
                     * Example future API:
                     *
                     * fetch("../backend/api/login.php", {
                     *     method: "POST",
                     *     headers: {
                     *         "Content-Type": "application/json"
                     *     },
                     *     body: JSON.stringify({
                     *         email,
                     *         password,
                     *         remember: rememberMe.checked
                     *     })
                     * });
                     * =================================================
                     */


                    await new Promise(function (resolve) {

                        setTimeout(resolve, 900);

                    });


                    /*
                     * Temporary demo response
                     */

                    showMessage(
                        "Login form is working. Backend authentication will be connected next.",
                        "success"
                    );


                    /*
                     * Do NOT redirect yet.
                     *
                     * Once PHP backend is ready:
                     *
                     * window.location.href =
                     *     "profile.html";
                     */

                } catch (error) {

                    console.error(
                        "Login error:",
                        error
                    );

                    showMessage(
                        "Something went wrong. Please try again.",
                        "error"
                    );

                } finally {

                    if (loginButton) {

                        loginButton.classList.remove("loading");

                        loginButton.disabled = false;

                        const buttonText =
                            loginButton.querySelector(".btn-text");

                        if (buttonText) {

                            buttonText.textContent =
                                "Login";

                        }

                    }

                }

            }
        );

    }


    /* =====================================================
       CLEAR ERROR WHILE USER TYPES
       ===================================================== */

    if (emailInput) {

        emailInput.addEventListener(
            "input",
            function () {

                const emailError =
                    document.getElementById("emailError");

                clearError(
                    emailInput,
                    emailError
                );

            }
        );

    }


    if (passwordInput) {

        passwordInput.addEventListener(
            "input",
            function () {

                const passwordError =
                    document.getElementById("passwordError");

                clearError(
                    passwordInput,
                    passwordError
                );

            }
        );

    }


    /* =====================================================
       GOOGLE LOGIN BUTTON
       ===================================================== */

    if (googleLogin) {

        googleLogin.addEventListener(
            "click",
            function () {

                showMessage(
                    "Google authentication will be connected during backend setup.",
                    "success"
                );

            }
        );

    }


    /* =====================================================
       REMEMBER ME
       ===================================================== */

    if (rememberMe) {

        /*
         * We intentionally don't store the password.
         *
         * Later, the backend will use a secure session /
         * remember-token system.
         */

        rememberMe.addEventListener(
            "change",
            function () {

                console.log(
                    "Remember me:",
                    rememberMe.checked
                );

            }
        );

    }

});