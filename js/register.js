/* =========================================================
   GLOW360 - REGISTER JAVASCRIPT
   Customer Registration
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
       ===================================================== */

    const registerForm =
        document.getElementById("registerForm");

    const fullName =
        document.getElementById("fullName");

    const email =
        document.getElementById("registerEmail");

    const mobile =
        document.getElementById("mobileNumber");

    const dob =
        document.getElementById("dateOfBirth");

    const preference =
        document.getElementById("beautyPreference");

    const password =
        document.getElementById("registerPassword");

    const confirmPassword =
        document.getElementById("confirmPassword");

    const terms =
        document.getElementById("termsAgreement");

    const registerButton =
        document.getElementById("registerButton");

    const registerMessage =
        document.getElementById("registerMessage");


    /* =====================================================
       PASSWORD TOGGLE
       ===================================================== */

    function setupPasswordToggle(buttonId, input) {

        const button =
            document.getElementById(buttonId);

        if (!button || !input) return;

        button.addEventListener("click", function () {

            const icon =
                button.querySelector("i");


            if (input.type === "password") {

                input.type = "text";

                icon.classList.remove("fa-eye");

                icon.classList.add("fa-eye-slash");

                button.setAttribute(
                    "aria-label",
                    "Hide password"
                );

            } else {

                input.type = "password";

                icon.classList.remove("fa-eye-slash");

                icon.classList.add("fa-eye");

                button.setAttribute(
                    "aria-label",
                    "Show password"
                );

            }

        });

    }


    setupPasswordToggle(
        "toggleRegisterPassword",
        password
    );

    setupPasswordToggle(
        "toggleConfirmPassword",
        confirmPassword
    );


    /* =====================================================
       HELPERS
       ===================================================== */

    function getError(id) {

        return document.getElementById(id);

    }


    function setError(input, errorId, message) {

        if (input) {
            input.classList.add(
                "input-error-border"
            );
        }

        const error =
            getError(errorId);

        if (error) {
            error.textContent = message;
        }

    }


    function clearError(input, errorId) {

        if (input) {
            input.classList.remove(
                "input-error-border"
            );
        }

        const error =
            getError(errorId);

        if (error) {
            error.textContent = "";
        }

    }


    function showMessage(message, type) {

        if (!registerMessage) return;

        registerMessage.textContent =
            message;

        registerMessage.className =
            "auth-message " + type;

    }


    function clearMessage() {

        if (!registerMessage) return;

        registerMessage.textContent = "";

        registerMessage.className =
            "auth-message";

    }


    /* =====================================================
       VALIDATION FUNCTIONS
       ===================================================== */

    function isValidEmail(value) {

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(value);

    }


    function isValidMobile(value) {

        return /^[6-9]\d{9}$/.test(value);

    }


    function isValidName(value) {

        return /^[A-Za-zÀ-ÿ\s.'-]{2,}$/.test(value);

    }


    /* =====================================================
       PASSWORD STRENGTH
       ===================================================== */

    function checkPasswordStrength(value) {

        const strength =
            document.getElementById(
                "passwordStrength"
            );

        const strengthText =
            document.getElementById(
                "strengthText"
            );

        if (!strength || !strengthText) {
            return;
        }


        const bars =
            strength.querySelectorAll(
                ".strength-bar span"
            );


        bars.forEach(function (bar) {

            bar.classList.remove(
                "active",
                "weak",
                "medium",
                "strong"
            );

        });


        if (value.length === 0) {

            strengthText.textContent =
                "Password strength";

            return;

        }


        let score = 0;


        /* Length */

        if (value.length >= 6) {
            score++;
        }

        if (value.length >= 10) {
            score++;
        }


        /* Lowercase */

        if (/[a-z]/.test(value)) {
            score++;
        }


        /* Uppercase */

        if (/[A-Z]/.test(value)) {
            score++;
        }


        /* Number */

        if (/[0-9]/.test(value)) {
            score++;
        }


        /* Special character */

        if (/[^A-Za-z0-9]/.test(value)) {
            score++;
        }


        let level = "weak";

        let text = "Weak password";


        if (score >= 5) {

            level = "strong";

            text = "Strong password";

        } else if (score >= 3) {

            level = "medium";

            text = "Medium password";

        }


        const activeBars =
            Math.min(
                Math.ceil(score / 1.5),
                bars.length
            );


        for (
            let i = 0;
            i < activeBars;
            i++
        ) {

            bars[i].classList.add(
                "active",
                level
            );

        }


        strengthText.textContent =
            text;

    }


    if (password) {

        password.addEventListener(
            "input",
            function () {

                checkPasswordStrength(
                    password.value
                );

            }
        );

    }


    /* =====================================================
       MOBILE INPUT
       ===================================================== */

    if (mobile) {

        mobile.addEventListener(
            "input",
            function () {

                /*
                 * Only numbers
                 */

                mobile.value =
                    mobile.value.replace(
                        /\D/g,
                        ""
                    );

            }
        );

    }


    /* =====================================================
       VALIDATE FORM
       ===================================================== */

    function validateRegisterForm() {

        let valid = true;


        clearMessage();


        /* ---------------------------------------------
           CLEAR OLD ERRORS
           --------------------------------------------- */

        clearError(
            fullName,
            "nameError"
        );

        clearError(
            email,
            "registerEmailError"
        );

        clearError(
            mobile,
            "mobileError"
        );

        clearError(
            dob,
            "dobError"
        );

        clearError(
            password,
            "registerPasswordError"
        );

        clearError(
            confirmPassword,
            "confirmPasswordError"
        );


        const termsError =
            getError("termsError");

        if (termsError) {
            termsError.textContent = "";
        }


        /* ---------------------------------------------
           NAME
           --------------------------------------------- */

        const nameValue =
            fullName.value.trim();


        if (nameValue === "") {

            setError(
                fullName,
                "nameError",
                "Please enter your full name."
            );

            valid = false;

        } else if (!isValidName(nameValue)) {

            setError(
                fullName,
                "nameError",
                "Please enter a valid name."
            );

            valid = false;

        }


        /* ---------------------------------------------
           EMAIL
           --------------------------------------------- */

        const emailValue =
            email.value.trim();


        if (emailValue === "") {

            setError(
                email,
                "registerEmailError",
                "Please enter your email."
            );

            valid = false;

        } else if (!isValidEmail(emailValue)) {

            setError(
                email,
                "registerEmailError",
                "Please enter a valid email."
            );

            valid = false;

        }


        /* ---------------------------------------------
           MOBILE
           --------------------------------------------- */

        const mobileValue =
            mobile.value.trim();


        if (mobileValue === "") {

            setError(
                mobile,
                "mobileError",
                "Please enter your mobile number."
            );

            valid = false;

        } else if (!isValidMobile(mobileValue)) {

            setError(
                mobile,
                "mobileError",
                "Enter a valid 10-digit Indian mobile number."
            );

            valid = false;

        }


        /* ---------------------------------------------
           DATE OF BIRTH
           --------------------------------------------- */

        if (dob.value !== "") {

            const selectedDate =
                new Date(dob.value);

            const today =
                new Date();

            if (selectedDate > today) {

                setError(
                    dob,
                    "dobError",
                    "Date of birth cannot be in the future."
                );

                valid = false;

            }

        }


        /* ---------------------------------------------
           PASSWORD
           --------------------------------------------- */

        const passwordValue =
            password.value;


        if (passwordValue === "") {

            setError(
                password,
                "registerPasswordError",
                "Please create a password."
            );

            valid = false;

        } else if (passwordValue.length < 6) {

            setError(
                password,
                "registerPasswordError",
                "Password must contain at least 6 characters."
            );

            valid = false;

        }


        /* ---------------------------------------------
           CONFIRM PASSWORD
           --------------------------------------------- */

        const confirmValue =
            confirmPassword.value;


        if (confirmValue === "") {

            setError(
                confirmPassword,
                "confirmPasswordError",
                "Please confirm your password."
            );

            valid = false;

        } else if (
            confirmValue !== passwordValue
        ) {

            setError(
                confirmPassword,
                "confirmPasswordError",
                "Passwords do not match."
            );

            valid = false;

        }


        /* ---------------------------------------------
           TERMS
           --------------------------------------------- */

        if (!terms.checked) {

            if (termsError) {

                termsError.textContent =
                    "Please accept the Terms & Conditions.";

            }

            valid = false;

        }


        return valid;

    }


    /* =====================================================
       FORM SUBMIT
       ===================================================== */

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                /* Validate */

                if (!validateRegisterForm()) {

                    return;

                }


                /* -----------------------------------------
                   COLLECT DATA
                   ----------------------------------------- */

                const customerData = {

                    full_name:
                        fullName.value.trim(),

                    email:
                        email.value.trim(),

                    mobile:
                        mobile.value.trim(),

                    date_of_birth:
                        dob.value || null,

                    beauty_preference:
                        preference.value || null,

                    password:
                        password.value

                };


                console.log(
                    "Registration Data:",
                    customerData
                );


                /* -----------------------------------------
                   BUTTON LOADING
                   ----------------------------------------- */

                if (registerButton) {

                    registerButton.disabled =
                        true;

                    registerButton.classList.add(
                        "loading"
                    );


                    const buttonText =
                        registerButton.querySelector(
                            ".btn-text"
                        );


                    if (buttonText) {

                        buttonText.textContent =
                            "Creating Account...";

                    }

                }


                try {

                    /*
                     * =========================================
                     * TEMPORARY FRONTEND MODE
                     *
                     * Backend PHP will be connected later.
                     * =========================================
                     *
                     * Future API example:
                     *
                     * fetch("../backend/api/register.php", {
                     *
                     *     method: "POST",
                     *
                     *     headers: {
                     *         "Content-Type":
                     *             "application/json"
                     *     },
                     *
                     *     body:
                     *         JSON.stringify(customerData)
                     *
                     * });
                     *
                     * =========================================
                     */


                    // await new Promise(
                    //     function (resolve) {

                    //         setTimeout(
                    //             resolve,
                    //             1000
                    //         );

                    //     }
                    // );


                    // showMessage(
                    //     "Registration form is working. Database registration will be connected next.",
                    //     "success"
                    // );




                    // =====================================================
                    // REAL BACKEND REGISTRATION
                    // =====================================================

                    const response = await fetch(
                        "../backend/api/auth/register.php",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type": "application/json"
                            },

                            body: JSON.stringify(customerData)
                        }
                    );


                    const result = await response.json();


                    if (!response.ok || !result.success) {

                        throw new Error(
                            result.message ||
                            "Unable to create account."
                        );

                    }


                    /* =====================================================
                       SUCCESS
                       ===================================================== */

                    showMessage(
                        "Account created successfully! Redirecting to login...",
                        "success"
                    );


                    /*
                     * Give the user a moment to see
                     * the success message.
                     */

                    setTimeout(function () {

                        window.location.href = "login.html";

                    }, 1500);


                    /*
                     * Future success flow:
                     *
                     * window.location.href =
                     *     "login.html";
                     */

                } catch (error) {

                    console.error(
                        "Registration error:",
                        error
                    );


                    showMessage(
                        "Something went wrong. Please try again.",
                        "error"
                    );

                } finally {

                    if (registerButton) {

                        registerButton.disabled =
                            false;

                        registerButton.classList.remove(
                            "loading"
                        );


                        const buttonText =
                            registerButton.querySelector(
                                ".btn-text"
                            );


                        if (buttonText) {

                            buttonText.textContent =
                                "Create Account";

                        }

                    }

                }

            }
        );

    }


    /* =====================================================
       LIVE ERROR CLEARING
       ===================================================== */

    const fields = [

        [fullName, "nameError"],

        [email, "registerEmailError"],

        [mobile, "mobileError"],

        [dob, "dobError"],

        [password, "registerPasswordError"],

        [confirmPassword, "confirmPasswordError"]

    ];


    fields.forEach(function (item) {

        const input = item[0];

        const errorId = item[1];


        if (!input) return;


        input.addEventListener(
            "input",
            function () {

                clearError(
                    input,
                    errorId
                );

            }
        );

    });


    /* =====================================================
       TERMS ERROR CLEAR
       ===================================================== */

    if (terms) {

        terms.addEventListener(
            "change",
            function () {

                const error =
                    getError("termsError");

                if (error) {
                    error.textContent = "";
                }

            }
        );

    }

});