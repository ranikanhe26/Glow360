// =========================================================
// GLOW360 - BEAUTY QUIZ
// Quiz Navigation + Validation + Recommendations
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("beautyQuizForm");

    if (!form) return;


    /* =====================================================
       ELEMENTS
       ===================================================== */

    const questions =
        Array.from(
            document.querySelectorAll(".quiz-question")
        );

    const nextButton =
        document.getElementById("quizNext");

    const previousButton =
        document.getElementById("quizPrev");

    const submitButton =
        document.getElementById("quizSubmit");

    const progressBar =
        document.getElementById("quizProgressBar");

    const currentQuestion =
        document.getElementById("currentQuestion");

    const totalQuestions =
        document.getElementById("totalQuestions");

    const errorMessage =
        document.getElementById("quizError");


    let currentIndex = 0;


    totalQuestions.textContent =
        questions.length;


    /* =====================================================
       INITIALIZE
       ===================================================== */

    showQuestion(currentIndex);


    /* =====================================================
       NEXT BUTTON
       ===================================================== */

    nextButton.addEventListener(
        "click",
        function () {

            if (!validateCurrentQuestion()) {
                return;
            }


            if (
                currentIndex <
                questions.length - 1
            ) {

                currentIndex++;

                showQuestion(currentIndex);

                scrollToQuiz();

            }

        }
    );


    /* =====================================================
       PREVIOUS BUTTON
       ===================================================== */

    previousButton.addEventListener(
        "click",
        function () {

            clearError();


            if (currentIndex > 0) {

                currentIndex--;

                showQuestion(currentIndex);

                scrollToQuiz();

            }

        }
    );


    /* =====================================================
       FORM SUBMIT
       ===================================================== */

    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            if (!validateCurrentQuestion()) {
                return;
            }


            const answers =
                collectAnswers();


            if (!answers) {
                return;
            }


            const recommendations =
                generateRecommendations(
                    answers
                );


            const quizResult = {

                answers: answers,

                recommendations:
                    recommendations,

                completedAt:
                    new Date().toISOString()

            };


            /* ---------------------------------------------
               SAVE QUIZ RESULT
               --------------------------------------------- */

            localStorage.setItem(
                "glow360QuizResult",
                JSON.stringify(
                    quizResult
                )
            );


            /* ---------------------------------------------
               REDIRECT
               --------------------------------------------- */

            window.location.href =
                "recommendations.html";

        }
    );


    /* =====================================================
       OPTION CLICK
       ===================================================== */

    const options =
        document.querySelectorAll(
            ".quiz-option input"
        );


    options.forEach(
        function (option) {

            option.addEventListener(
                "change",
                function () {

                    clearError();

                }
            );

        }
    );


    /* =====================================================
       SHOW QUESTION
       ===================================================== */

    function showQuestion(index) {

        questions.forEach(
            function (question, questionIndex) {

                question.classList.toggle(
                    "active",
                    questionIndex === index
                );

            }
        );


        currentQuestion.textContent =
            index + 1;


        const progress =
            ((index + 1) /
                questions.length) *
            100;


        progressBar.style.width =
            `${progress}%`;


        /* ---------------------------------------------
           PREVIOUS
           --------------------------------------------- */

        if (index === 0) {

            previousButton.style.visibility =
                "hidden";

        } else {

            previousButton.style.visibility =
                "visible";

        }


        /* ---------------------------------------------
           NEXT / SUBMIT
           --------------------------------------------- */

        if (
            index ===
            questions.length - 1
        ) {

            nextButton.style.display =
                "none";

            submitButton.style.display =
                "inline-flex";

        } else {

            nextButton.style.display =
                "inline-flex";

            submitButton.style.display =
                "none";

        }


        clearError();

    }


    /* =====================================================
       VALIDATE CURRENT QUESTION
       ===================================================== */

    function validateCurrentQuestion() {

        const currentQuestionElement =
            questions[currentIndex];


        if (!currentQuestionElement) {
            return false;
        }


        const selected =
            currentQuestionElement.querySelector(
                'input[type="radio"]:checked'
            );


        if (!selected) {

            showError(
                "Please select an option to continue."
            );

            return false;

        }


        clearError();

        return true;

    }


    /* =====================================================
       COLLECT ALL ANSWERS
       ===================================================== */

    function collectAnswers() {

        const formData =
            new FormData(form);


        const answers = {

            skinType:
                formData.get("skinType"),

            skinConcern:
                formData.get("skinConcern"),

            hairType:
                formData.get("hairType"),

            hairConcern:
                formData.get("hairConcern"),

            beautyGoal:
                formData.get("beautyGoal"),

            budget:
                formData.get("budget")

        };


        const missingAnswer =
            Object.values(answers)
                .some(
                    function (value) {
                        return !value;
                    }
                );


        if (missingAnswer) {

            showError(
                "Please complete all questions before continuing."
            );

            return null;

        }


        return answers;

    }


    /* =====================================================
       GENERATE RECOMMENDATIONS
       ===================================================== */

    function generateRecommendations(
        answers
    ) {

        const services = [];

        const products = [];


        /* =================================================
           SKIN TYPE
           ================================================= */

        if (
            answers.skinType === "dry"
        ) {

            services.push(
                "glow-hydrating-facial"
            );

            products.push(
                "hydrating-face-serum"
            );

        }


        if (
            answers.skinType === "oily"
        ) {

            services.push(
                "deep-cleansing-facial"
            );

            products.push(
                "oil-control-face-wash"
            );

        }


        if (
            answers.skinType === "combination"
        ) {

            services.push(
                "balance-skin-facial"
            );

            products.push(
                "balancing-face-serum"
            );

        }


        if (
            answers.skinType === "normal"
        ) {

            services.push(
                "glow-hydrating-facial"
            );

            products.push(
                "daily-glow-moisturizer"
            );

        }


        if (
            answers.skinType === "sensitive"
        ) {

            services.push(
                "sensitive-skin-facial"
            );

            products.push(
                "gentle-skin-cleanser"
            );

        }


        /* =================================================
           SKIN CONCERN
           ================================================= */

        if (
            answers.skinConcern === "acne"
        ) {

            services.push(
                "clarifying-facial"
            );

            products.push(
                "acne-care-serum"
            );

        }


        if (
            answers.skinConcern === "dullness"
        ) {

            services.push(
                "glow-hydrating-facial"
            );

            products.push(
                "vitamin-c-serum"
            );

        }


        if (
            answers.skinConcern === "dryness"
        ) {

            services.push(
                "hydration-therapy"
            );

            products.push(
                "deep-hydration-cream"
            );

        }


        if (
            answers.skinConcern === "pigmentation"
        ) {

            services.push(
                "brightening-facial"
            );

            products.push(
                "brightening-serum"
            );

        }


        if (
            answers.skinConcern === "anti-aging"
        ) {

            services.push(
                "age-defying-facial"
            );

            products.push(
                "renewal-face-serum"
            );

        }


        /* =================================================
           HAIR TYPE
           ================================================= */

        if (
            answers.hairType === "straight"
        ) {

            services.push(
                "luxury-hair-spa"
            );

            products.push(
                "smooth-hair-serum"
            );

        }


        if (
            answers.hairType === "wavy"
        ) {

            services.push(
                "hydrating-hair-spa"
            );

            products.push(
                "wave-defining-cream"
            );

        }


        if (
            answers.hairType === "curly"
        ) {

            services.push(
                "curl-care-hair-spa"
            );

            products.push(
                "curl-defining-cream"
            );

        }


        if (
            answers.hairType === "coily"
        ) {

            services.push(
                "deep-nourishing-hair-spa"
            );

            products.push(
                "deep-nourishment-mask"
            );

        }


        /* =================================================
           HAIR CONCERN
           ================================================= */

        if (
            answers.hairConcern === "hair-fall"
        ) {

            services.push(
                "hair-fall-treatment"
            );

            products.push(
                "scalp-strengthening-serum"
            );

        }


        if (
            answers.hairConcern === "dry-hair"
        ) {

            services.push(
                "luxury-hair-spa"
            );

            products.push(
                "deep-hydration-hair-mask"
            );

        }


        if (
            answers.hairConcern === "frizz"
        ) {

            services.push(
                "anti-frizz-hair-treatment"
            );

            products.push(
                "anti-frizz-serum"
            );

        }


        if (
            answers.hairConcern === "damage"
        ) {

            services.push(
                "hair-repair-treatment"
            );

            products.push(
                "bond-repair-hair-mask"
            );

        }


        /* =================================================
           BEAUTY GOAL
           ================================================= */

        if (
            answers.beautyGoal ===
            "glowing-skin"
        ) {

            services.push(
                "glow-hydrating-facial"
            );

            products.push(
                "vitamin-c-serum"
            );

        }


        if (
            answers.beautyGoal ===
            "hair-care"
        ) {

            services.push(
                "luxury-hair-spa"
            );

        }


        if (
            answers.beautyGoal ===
            "self-care"
        ) {

            services.push(
                "signature-nail-art"
            );

            services.push(
                "glow-hydrating-facial"
            );

        }


        if (
            answers.beautyGoal ===
            "event-ready"
        ) {

            services.push(
                "party-makeup"
            );

        }


        if (
            answers.beautyGoal ===
            "bridal"
        ) {

            services.push(
                "bridal-makeup"
            );

            services.push(
                "bridal-hairstyle"
            );

            services.push(
                "pre-bridal-facial"
            );

        }


        /* =================================================
           BUDGET
           ================================================= */

        if (
            answers.budget ===
            "under-1000"
        ) {

            services.push(
                "signature-nail-art"
            );

        }


        if (
            answers.budget ===
            "1000-2500"
        ) {

            services.push(
                "glow-hydrating-facial"
            );

            services.push(
                "luxury-hair-spa"
            );

        }


        if (
            answers.budget ===
            "2500-5000"
        ) {

            services.push(
                "party-makeup"
            );

        }


        if (
            answers.budget ===
            "5000-plus"
        ) {

            services.push(
                "bridal-makeup"
            );

        }


        /* =================================================
           REMOVE DUPLICATES
           ================================================= */

        const uniqueServices =
            [...new Set(services)];


        const uniqueProducts =
            [...new Set(products)];


        /* =================================================
           LIMIT RESULTS
           ================================================= */

        return {

            services:
                uniqueServices.slice(0, 6),

            products:
                uniqueProducts.slice(0, 6)

        };

    }


    /* =====================================================
       SHOW ERROR
       ===================================================== */

    function showError(message) {

        if (!errorMessage) return;


        errorMessage.textContent =
            message;


        errorMessage.classList.add(
            "show"
        );

    }


    /* =====================================================
       CLEAR ERROR
       ===================================================== */

    function clearError() {

        if (!errorMessage) return;


        errorMessage.textContent =
            "";


        errorMessage.classList.remove(
            "show"
        );

    }


    /* =====================================================
       SCROLL TO QUIZ
       ===================================================== */

    function scrollToQuiz() {

        const quizWrapper =
            document.querySelector(
                ".quiz-wrapper"
            );


        if (!quizWrapper) return;


        const offset =
            90;


        const top =
            quizWrapper.getBoundingClientRect()
                .top +
            window.scrollY -
            offset;


        window.scrollTo({

            top: top,

            behavior: "smooth"

        });

    }

});