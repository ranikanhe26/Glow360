/* =========================================================
   GLOW360 - BEAUTICIAN DETAILS
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       BEAUTICIAN DATA
       ===================================================== */

    const beauticians = {

        /* =================================================
           1. ANANYA SHARMA
           ================================================= */

        "ananya-sharma": {

            name: "Ananya Sharma",

            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRViwJ7GoZwkzGshEzIjX6nAPqYmT3Tq5WDCozs5IrRA&s",

            specialty:
                "Bridal Makeup Artist",

            rating: "4.9",

            reviews: 128,

            experience: "8 Years",

            hours: "10 AM - 7 PM",

            status: "Available",

            about:
                "Ananya is a professional bridal makeup artist specializing in elegant bridal looks, personalized makeup and beautiful hairstyles. She focuses on creating natural, long-lasting looks that match every bride's personality and wedding style.",

            specializations: [

                {
                    icon: "fa-wand-magic-sparkles",
                    title: "Bridal Makeup",
                    description:
                        "Elegant and personalized bridal makeup looks."
                },

                {
                    icon: "fa-scissors",
                    title: "Hair Styling",
                    description:
                        "Traditional, modern and bridal hairstyles."
                },

                {
                    icon: "fa-face-smile",
                    title: "Skin Preparation",
                    description:
                        "Pre-makeup skin preparation and glow treatments."
                },

                {
                    icon: "fa-camera",
                    title: "Photo Ready Looks",
                    description:
                        "Makeup designed for beautiful photographs."
                }

            ],

            services: [

                {
                    icon: "fa-wand-magic-sparkles",
                    name: "Bridal Makeup",
                    duration: "150 min",
                    price: "₹8,999"
                },

                {
                    icon: "fa-scissors",
                    name: "Bridal Hairstyle",
                    duration: "90 min",
                    price: "₹2,999"
                },

                {
                    icon: "fa-face-smile",
                    name: "Pre-Bridal Facial",
                    duration: "60 min",
                    price: "₹1,999"
                },

                {
                    icon: "fa-paintbrush",
                    name: "Party Makeup",
                    duration: "90 min",
                    price: "₹2,499"
                }

            ],

            portfolio: [

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfCNKYT4QJmYMJT5xPRWzOgo7sxS4b68Wvq_vd3RHFlg&s=10",
                    title: "Bridal Glow",
                    category: "Bridal Makeup"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU4amaTEsWtxc4YnGRUGsKvIBSRbATRFYm65SlaVMNjg&s=10",
                    title: "Elegant Bride",
                    category: "Bridal Look"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRywESR38HeH4-UmDSSCGzI5pBTaElQ-vUmVtF9pPUdyg&s=10",
                    title: "Classic Hairstyle",
                    category: "Hair Styling"
                }

            ]

        },


        /* =================================================
           2. RIYA PATIL
           ================================================= */

        "riya-patil": {

            name: "Riya Patil",

            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXa2GEWwC-LNBwgY9DBQesiH5WvPqhoM_ixORMHTh65A&s=10",

            specialty:
                "Hair & Bridal Hairstylist",

            rating: "4.8",

            reviews: 96,

            experience: "7 Years",

            hours: "10 AM - 7 PM",

            status: "Available",

            about:
                "Riya is an experienced hairstylist specializing in bridal hairstyles, traditional styling and modern hair looks. She creates elegant hairstyles that complement the client's face shape, outfit and overall beauty look.",

            specializations: [

                {
                    icon: "fa-scissors",
                    title: "Bridal Hairstyles",
                    description:
                        "Elegant hairstyles designed specially for brides."
                },

                {
                    icon: "fa-wand-magic-sparkles",
                    title: "Hair Styling",
                    description:
                        "Modern and traditional styling for special occasions."
                },

                {
                    icon: "fa-ring",
                    title: "Bridal Styling",
                    description:
                        "Complete hairstyle coordination for bridal looks."
                },

                {
                    icon: "fa-star",
                    title: "Trend Hairstyles",
                    description:
                        "Modern hairstyle ideas inspired by current trends."
                }

            ],

            services: [

                {
                    icon: "fa-scissors",
                    name: "Bridal Hairstyle",
                    duration: "90 min",
                    price: "₹2,999"
                },

                {
                    icon: "fa-wand-magic-sparkles",
                    name: "Hair Styling",
                    duration: "60 min",
                    price: "₹1,299"
                },

                {
                    icon: "fa-star",
                    name: "Party Hairstyle",
                    duration: "60 min",
                    price: "₹1,499"
                },

                {
                    icon: "fa-ring",
                    name: "Bridal Hair Package",
                    duration: "120 min",
                    price: "₹3,499"
                }

            ],

            portfolio: [

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqDxp0lrQpwCnnlh2qYpDHeaXw-PNZhXhbAp1K5D8dpw&s=10",
                    title: "Bridal Hairstyle",
                    category: "Bridal Hair"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6A0lrWQCzz5vIjyUzYMvSkW9o9_PcPtyW97t_H82UHw&s=10",
                    title: "Elegant Hair Look",
                    category: "Hair Styling"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc6MM9vfTBtHisFIoxtSB1SzgSGXz6Yjf4sJmItanKYA&s=10",
                    title: "Traditional Hairstyle",
                    category: "Bridal Styling"
                }

            ]

        },


        /* =================================================
           3. MEERA JOSHI
           ================================================= */

        "meera-joshi": {

            name: "Meera Joshi",

            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZlmqWew8Vpg714Yphg7JaduaYk1cDYZgQpm9V1lBAmg&s=10",

            specialty:
                "Skin & Facial Specialist",

            rating: "4.9",

            reviews: 112,

            experience: "6 Years",

            hours: "9 AM - 6 PM",

            status: "Available",

            about:
                "Meera is a professional skin and facial specialist focused on healthy, glowing skin. She provides personalized facial treatments and skincare experiences based on individual skin types and beauty goals.",

            specializations: [

                {
                    icon: "fa-face-smile",
                    title: "Skin Care",
                    description:
                        "Personalized skincare treatments for every skin type."
                },

                {
                    icon: "fa-droplet",
                    title: "Facials",
                    description:
                        "Hydrating, brightening and relaxing facial treatments."
                },

                {
                    icon: "fa-sparkles",
                    title: "Skin Glow",
                    description:
                        "Treatments designed for healthy natural radiance."
                },

                {
                    icon: "fa-heart",
                    title: "Self Care",
                    description:
                        "Relaxing beauty experiences for everyday wellness."
                }

            ],

            services: [

                {
                    icon: "fa-face-smile",
                    name: "Glow Hydrating Facial",
                    duration: "60 min",
                    price: "₹1,499"
                },

                {
                    icon: "fa-sparkles",
                    name: "Brightening Facial",
                    duration: "75 min",
                    price: "₹1,799"
                },

                {
                    icon: "fa-droplet",
                    name: "Deep Hydration Treatment",
                    duration: "60 min",
                    price: "₹1,699"
                },

                {
                    icon: "fa-heart",
                    name: "Self-Care Facial",
                    duration: "60 min",
                    price: "₹1,499"
                }

            ],

            portfolio: [

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHGdc8eglYCzoWIryiXrGRK5JQIwf5B39cpMd4e5yJQg&s=10",
                    title: "Healthy Skin Glow",
                    category: "Skin Care"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWMI0TFOEbJAnzursUTdFIf-7BORZyt_iRPiMnrqrUKA&s=10",
                    title: "Hydration Treatment",
                    category: "Facial"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiD8gwHF40_2hKyTt3BWBW7wPbEIcwFW-VORkO2V6lAA&s=10",
                    title: "Radiant Finish",
                    category: "Glow Treatment"
                }

            ]

        },


        /* =================================================
           4. KAVYA DESHMUKH
           ================================================= */

        "kavya-deshmukh": {

            name: "Kavya Deshmukh",

            image:
                "https://dashanailart.com/wp-content/uploads/2018/10/IMG_6600.jpg",

            specialty:
                "Nail Artist",

            rating: "4.8",

            reviews: 84,

            experience: "5 Years",

            hours: "10 AM - 7 PM",

            status: "Available",

            about:
                "Kavya is a creative nail artist specializing in elegant nail art, manicures and occasion-ready nail designs. She combines clean finishing with modern designs to create beautiful personalized nail looks.",

            specializations: [

                {
                    icon: "fa-hand-sparkles",
                    title: "Nail Art",
                    description:
                        "Creative and personalized nail art designs."
                },

                {
                    icon: "fa-hand",
                    title: "Manicure",
                    description:
                        "Relaxing manicure treatments with professional care."
                },

                {
                    icon: "fa-sparkles",
                    title: "Bridal Nails",
                    description:
                        "Elegant nail designs specially created for brides."
                },

                {
                    icon: "fa-star",
                    title: "Trending Designs",
                    description:
                        "Modern nail designs inspired by current beauty trends."
                }

            ],

            services: [

                {
                    icon: "fa-hand-sparkles",
                    name: "Signature Nail Art",
                    duration: "60 min",
                    price: "₹999"
                },

                {
                    icon: "fa-hand",
                    name: "Classic Manicure",
                    duration: "45 min",
                    price: "₹699"
                },

                {
                    icon: "fa-sparkles",
                    name: "Bridal Nail Art",
                    duration: "75 min",
                    price: "₹1,299"
                },

                {
                    icon: "fa-star",
                    name: "Premium Nail Design",
                    duration: "90 min",
                    price: "₹1,499"
                }

            ],

            portfolio: [

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYx4DNDJ_g7rddrE6SMXU0DSeyyNp0gILhxTifmuQKPQ&s=10",
                    title: "Bridal Nail Art",
                    category: "Nail Art"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpf5tsyb5k9pVEnptC_tkixNaKun5vbUTf5DUCOdvT-w&s=10",
                    title: "Elegant Nail Design",
                    category: "Nail Design"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSszYmi3L7t2w7NyzgBSQji-mNE1_eyvzRJHNIejx4PHA&s=10",
                    title: "Modern Nails",
                    category: "Trending Nails"
                }

            ]

        },


        /* =================================================
           5. ISHA KULKARNI
           ================================================= */

        "isha-kulkarni": {

            name: "Isha Kulkarni",

            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVnWbWVcMECNsQjoPL5OFSvFPJ1FAYVW9-jj57NXL1Aw&s=10",

            specialty:
                "Makeup & Beauty Artist",

            rating: "4.7",

            reviews: 73,

            experience: "5 Years",

            hours: "10 AM - 7 PM",

            status: "Busy Today",

            about:
                "Isha is a talented makeup and beauty artist specializing in party makeup, soft glam looks and personalized beauty styling. She creates comfortable, elegant looks that enhance natural features.",

            specializations: [

                {
                    icon: "fa-paintbrush",
                    title: "Party Makeup",
                    description:
                        "Elegant makeup looks for parties and celebrations."
                },

                {
                    icon: "fa-wand-magic-sparkles",
                    title: "Soft Glam",
                    description:
                        "Beautiful soft glam looks with a natural finish."
                },

                {
                    icon: "fa-face-smile",
                    title: "Beauty Styling",
                    description:
                        "Personalized beauty styling for special occasions."
                },

                {
                    icon: "fa-camera",
                    title: "Photo Ready Makeup",
                    description:
                        "Makeup looks designed to look beautiful in photographs."
                }

            ],

            services: [

                {
                    icon: "fa-paintbrush",
                    name: "Party Makeup",
                    duration: "90 min",
                    price: "₹2,499"
                },

                {
                    icon: "fa-wand-magic-sparkles",
                    name: "Soft Glam Makeup",
                    duration: "90 min",
                    price: "₹2,799"
                },

                {
                    icon: "fa-face-smile",
                    name: "Natural Makeup",
                    duration: "60 min",
                    price: "₹1,999"
                },

                {
                    icon: "fa-camera",
                    name: "Photo Ready Makeup",
                    duration: "90 min",
                    price: "₹2,499"
                }

            ],

            portfolio: [

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpfW0AOLJ7T8MRR4HOCORF5ULkVknaAQnhW64Jtu4vpQ&s=10",
                    title: "Soft Glam",
                    category: "Makeup"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK8h21YLw_6fJ3XxVPiMr1_VXUxObNPdWkMUFBOTn3fQ&s=10",
                    title: "Party Look",
                    category: "Party Makeup"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT74AW0ahUlXLY5mBiJTQQD8dElvmG0e6o-JyG3_uLeDQ&s=10",
                    title: "Natural Beauty",
                    category: "Natural Makeup"
                }

            ]

        },


        /* =================================================
           6. NEHA MORE
           ================================================= */

        "neha-more": {

            name: "Neha More",

            image:
                "https://media.istockphoto.com/id/1384890620/photo/woman-makeup-artist-working-with-client-in-beauty-salon.jpg?s=612x612&w=0&k=20&c=aSwZ_DAba5PyijPh4OOccliQiCZf5MXSk3TKWH9191s=",

            specialty:
                "Hair & Makeup Artist",

            rating: "4.9",

            reviews: 101,

            experience: "7 Years",

            hours: "10 AM - 8 PM",

            status: "Available",

            about:
                "Neha is an experienced hair and makeup artist offering complete beauty styling for special occasions. She combines professional makeup techniques with creative hairstyling to create coordinated looks.",

            specializations: [

                {
                    icon: "fa-scissors",
                    title: "Hair Styling",
                    description:
                        "Modern hairstyles and occasion-ready styling."
                },

                {
                    icon: "fa-paintbrush",
                    title: "Makeup",
                    description:
                        "Professional makeup for different occasions."
                },

                {
                    icon: "fa-wand-magic-sparkles",
                    title: "Complete Styling",
                    description:
                        "Coordinated hair and makeup beauty experiences."
                },

                {
                    icon: "fa-star",
                    title: "Special Occasion Looks",
                    description:
                        "Customized beauty looks for memorable occasions."
                }

            ],

            services: [

                {
                    icon: "fa-scissors",
                    name: "Hair Styling",
                    duration: "60 min",
                    price: "₹1,299"
                },

                {
                    icon: "fa-paintbrush",
                    name: "Party Makeup",
                    duration: "90 min",
                    price: "₹2,499"
                },

                {
                    icon: "fa-wand-magic-sparkles",
                    name: "Hair & Makeup",
                    duration: "150 min",
                    price: "₹3,499"
                },

                {
                    icon: "fa-star",
                    name: "Complete Beauty Look",
                    duration: "180 min",
                    price: "₹4,499"
                }

            ],

            portfolio: [

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8SLX5HzuGMgxEMfFcaiupyf2FxfzCAwYndJPbLj6ffg&s=10",
                    title: "Complete Beauty Look",
                    category: "Hair & Makeup"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzx6qGW1QMmPpx_kWwYA4bHrmvazagluljxFwDEEkoZQ&s=10",
                    title: "Elegant Hair",
                    category: "Hair Styling"
                },

                {
                    image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW0rxzqP5NeecSfvOses9Bc9_drcuBsIyYyNTxRFSQjg&s",
                    title: "Party Makeup",
                    category: "Makeup"
                }

            ]

        }

    };


    /* =====================================================
       GET BEAUTICIAN ID FROM URL
       ===================================================== */

    const params =
        new URLSearchParams(window.location.search);

    const beauticianId =
        (params.get("id") || "ananya-sharma").toLowerCase();


    const beautician =
        beauticians[beauticianId] ||
        beauticians["ananya-sharma"];


    /* =====================================================
       ELEMENTS
       ===================================================== */

    const nameElement =
        document.getElementById("beauticianName");

    const imageElement =
        document.getElementById("beauticianImage");

    const specialtyElement =
        document.getElementById("beauticianSpecialty");

    const ratingElement =
        document.getElementById("beauticianRating");

    const reviewsElement =
        document.getElementById("beauticianReviews");

    const experienceElement =
        document.getElementById("beauticianExperience");

    const hoursElement =
        document.getElementById("beauticianHours");

    const statusElement =
        document.getElementById("beauticianStatus");

    const aboutElement =
        document.getElementById("beauticianAbout");

    const breadcrumbName =
        document.getElementById("breadcrumbName");

    const servicesBeauticianName =
        document.getElementById("servicesBeauticianName");

    const specializationGrid =
        document.getElementById("specializationGrid");

    const serviceList =
        document.getElementById("beauticianServiceList");

    const portfolioGrid =
        document.getElementById("portfolioGrid");

    const favouriteButton =
        document.getElementById("favouriteBeautician");

    const bookButton =
        document.getElementById("bookBeauticianBtn");


    /* =====================================================
       BASIC INFORMATION
       ===================================================== */

    if (nameElement) {
        nameElement.textContent =
            beautician.name;
    }

    if (imageElement) {

        imageElement.src =
            beautician.image;

        imageElement.alt =
            beautician.name;

    }

    if (specialtyElement) {
        specialtyElement.textContent =
            beautician.specialty;
    }

    if (ratingElement) {
        ratingElement.textContent =
            beautician.rating;
    }

    if (reviewsElement) {
        reviewsElement.textContent =
            beautician.reviews;
    }

    if (experienceElement) {
        experienceElement.textContent =
            beautician.experience;
    }

    if (hoursElement) {
        hoursElement.textContent =
            beautician.hours;
    }

    if (statusElement) {

        statusElement.textContent =
            beautician.status;

        if (
            beautician.status
                .toLowerCase()
                .includes("busy")
        ) {

            statusElement.classList.add("busy");

            statusElement.classList.remove(
                "available"
            );

        } else {

            statusElement.classList.add(
                "available"
            );

            statusElement.classList.remove(
                "busy"
            );

        }

    }

    if (aboutElement) {
        aboutElement.textContent =
            beautician.about;
    }

    if (breadcrumbName) {
        breadcrumbName.textContent =
            beautician.name;
    }

    if (servicesBeauticianName) {

        servicesBeauticianName.textContent =
            beautician.name.split(" ")[0];

    }


    /* =====================================================
       PAGE TITLE
       ===================================================== */

    document.title =
        beautician.name +
        " | Beautician | Glow360";


    /* =====================================================
       SPECIALIZATIONS
       ===================================================== */

    function renderSpecializations() {

        if (!specializationGrid) return;

        specializationGrid.innerHTML = "";

        beautician.specializations.forEach(
            function (item) {

                const card =
                    document.createElement("div");

                card.className =
                    "specialization-card";

                card.innerHTML = `

                    <div class="specialization-icon">

                        <i class="fa-solid ${item.icon}"></i>

                    </div>

                    <h3>
                        ${item.title}
                    </h3>

                    <p>
                        ${item.description}
                    </p>

                `;

                specializationGrid.appendChild(
                    card
                );

            }
        );

    }


    /* =====================================================
       SERVICES
       ===================================================== */

    function renderServices() {

        if (!serviceList) return;

        serviceList.innerHTML = "";

        beautician.services.forEach(
            function (service) {

                const card =
                    document.createElement("div");

                card.className =
                    "beautician-service-card";

                card.innerHTML = `

                    <div class="service-card-info">

                        <div class="service-card-icon">

                            <i class="fa-solid ${service.icon}"></i>

                        </div>

                        <div>

                            <h3>
                                ${service.name}
                            </h3>

                            <span>
                                ${service.duration}
                            </span>

                        </div>

                    </div>

                    <div class="service-card-price">
                        ${service.price}
                    </div>

                `;

                serviceList.appendChild(card);

            }
        );

    }


    /* =====================================================
       PORTFOLIO
       ===================================================== */

    function renderPortfolio() {

        if (!portfolioGrid) return;

        portfolioGrid.innerHTML = "";

        beautician.portfolio.forEach(
            function (item) {

                const portfolioItem =
                    document.createElement("div");

                portfolioItem.className =
                    "portfolio-item";

                portfolioItem.innerHTML = `

                    <img
                        src="${item.image}"
                        alt="${item.title}"
                        loading="lazy"
                        onerror="this.style.display='none'"
                    >

                    <div class="portfolio-overlay">

                        <h3>
                            ${item.title}
                        </h3>

                        <span>
                            ${item.category}
                        </span>

                    </div>

                `;

                portfolioGrid.appendChild(
                    portfolioItem
                );

            }
        );

    }


    /* =====================================================
       FAVOURITES
       ===================================================== */

    function getFavourites() {

        try {

            return JSON.parse(
                localStorage.getItem(
                    "glow360BeauticianFavourites"
                )
            ) || [];

        } catch (error) {

            return [];

        }

    }


    function saveFavourites(
        favourites
    ) {

        localStorage.setItem(
            "glow360BeauticianFavourites",
            JSON.stringify(favourites)
        );

    }


    function updateFavouriteButton() {

        if (!favouriteButton) return;

        const favourites =
            getFavourites();

        const isFavourite =
            favourites.includes(
                beauticianId
            );

        const icon =
            favouriteButton.querySelector("i");


        if (isFavourite) {

            favouriteButton.classList.add(
                "active"
            );

            if (icon) {

                icon.classList.remove(
                    "fa-regular"
                );

                icon.classList.add(
                    "fa-solid"
                );

            }

            favouriteButton.setAttribute(
                "aria-label",
                "Remove from favourites"
            );

        } else {

            favouriteButton.classList.remove(
                "active"
            );

            if (icon) {

                icon.classList.remove(
                    "fa-solid"
                );

                icon.classList.add(
                    "fa-regular"
                );

            }

            favouriteButton.setAttribute(
                "aria-label",
                "Add to favourites"
            );

        }

    }


    if (favouriteButton) {

        favouriteButton.addEventListener(
            "click",
            function () {

                let favourites =
                    getFavourites();

                const index =
                    favourites.indexOf(
                        beauticianId
                    );


                if (index === -1) {

                    favourites.push(
                        beauticianId
                    );

                    showToast(
                        "Added to favourites ❤️",
                        "success"
                    );

                } else {

                    favourites.splice(
                        index,
                        1
                    );

                    showToast(
                        "Removed from favourites",
                        "info"
                    );

                }


                saveFavourites(
                    favourites
                );

                updateFavouriteButton();

            }
        );

    }


    /* =====================================================
       BOOKING BUTTON
       ===================================================== */

    if (bookButton) {

        bookButton.href =
            "booking.html?beautician=" +
            encodeURIComponent(
                beauticianId
            );

    }


    /* =====================================================
       CART COUNT
       ===================================================== */

    function updateCartCount() {

        const cartCount =
            document.querySelector(
                ".cart-count"
            );

        if (!cartCount) return;

        try {

            const cart =
                JSON.parse(
                    localStorage.getItem(
                        "glow360Cart"
                    )
                ) || [];

            let totalItems = 0;

            cart.forEach(
                function (item) {

                    totalItems +=
                        Number(
                            item.quantity || 1
                        );

                }
            );

            cartCount.textContent =
                totalItems;

            cartCount.classList.toggle(
                "has-items",
                totalItems > 0
            );

        } catch (error) {

            cartCount.textContent =
                "0";

        }

    }


    /* =====================================================
       TOAST
       ===================================================== */

    function showToast(
        message,
        type = "info"
    ) {

        const oldToast =
            document.querySelector(
                ".glow360-toast"
            );

        if (oldToast) {
            oldToast.remove();
        }


        const toast =
            document.createElement(
                "div"
            );

        toast.className =
            "glow360-toast " +
            type;


        let icon =
            "fa-circle-info";

        if (type === "success") {
            icon =
                "fa-circle-check";
        }

        if (type === "error") {
            icon =
                "fa-circle-exclamation";
        }


        toast.innerHTML = `

            <i class="fa-solid ${icon}"></i>

            <span>
                ${message}
            </span>

            <button
                type="button"
                aria-label="Close notification"
            >

                <i class="fa-solid fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(
            toast
        );


        const closeButton =
            toast.querySelector(
                "button"
            );

        if (closeButton) {

            closeButton.addEventListener(
                "click",
                function () {

                    removeToast(
                        toast
                    );

                }
            );

        }


        requestAnimationFrame(
            function () {

                toast.classList.add(
                    "show"
                );

            }
        );


        setTimeout(
            function () {

                removeToast(
                    toast
                );

            },
            3000
        );

    }


    function removeToast(
        toast
    ) {

        if (!toast) return;

        toast.classList.remove(
            "show"
        );

        setTimeout(
            function () {

                if (toast.parentNode) {
                    toast.remove();
                }

            },
            300
        );

    }


    /* =====================================================
       IMAGE FALLBACK
       ===================================================== */

    if (imageElement) {

        imageElement.addEventListener(
            "error",
            function () {

                this.src =
                    "assets/images/beauticians/default-beautician.jpg";

            }
        );

    }


    /* =====================================================
       INITIALIZE
       ===================================================== */

    renderSpecializations();

    renderServices();

    renderPortfolio();

    updateFavouriteButton();

    updateCartCount();


    window.addEventListener(
        "cartUpdated",
        updateCartCount
    );


    /* =====================================================
       GLOBAL OBJECT
       ===================================================== */

    window.Glow360BeauticianDetails = {

        getBeautician:
            function () {
                return beautician;
            },

        getAllBeauticians:
            function () {
                return beauticians;
            },

        getFavourites:
            getFavourites,

        saveFavourites:
            saveFavourites,

        updateCartCount:
            updateCartCount,

        showToast:
            showToast

    };


    document.body.classList.add(
        "beautician-details-page-ready"
    );

});