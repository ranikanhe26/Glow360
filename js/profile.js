// Glow360 - Profile Page

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("profileForm");
  const message = document.getElementById("profileMessage");
  const resetButton = document.getElementById("resetProfile");

  const fields = [
    "fullName",
    "email",
    "phone",
    "birthDate",
    "street",
    "city",
    "state",
    "pincode",
    "landmark"
  ];

  let originalProfile = {};

  function readProfile() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("glow360Profile") || "{}"
      );

      return saved && typeof saved === "object" ? saved : {};
    } catch (error) {
      return {};
    }
  }

  function showMessage(text, type) {
    message.textContent = text;
    message.className = "profile-message " + type;
    message.hidden = false;
  }

  function hideMessage() {
    message.textContent = "";
    message.hidden = true;
    message.className = "profile-message";
  }

  function loadProfile(profile) {
    fields.forEach(function (field) {
      const input = document.getElementById(field);
      input.value = profile[field] || "";
    });

    updateSidebar(profile);
  }

  function updateSidebar(profile) {
    const name = profile.fullName || "Your Name";
    const email = profile.email || "Add your email address";

    document.getElementById("sidebarName").textContent = name;
    document.getElementById("sidebarEmail").textContent = email;

    const avatar = document.getElementById("profileAvatar");
    const initials = name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join("");

    avatar.textContent = initials || "";
    avatar.innerHTML = "";

    if (initials) {
      avatar.textContent = initials;
    } else {
      const icon = document.createElement("i");
      icon.className = "fa-solid fa-user";
      avatar.appendChild(icon);
    }
  }

  function getFormData() {
    const profile = {};

    fields.forEach(function (field) {
      profile[field] = document.getElementById(field).value.trim();
    });

    return profile;
  }

  function saveProfile(profile) {
    try {
      localStorage.setItem("glow360Profile", JSON.stringify(profile));
      return true;
    } catch (error) {
      showMessage(
        "Profile save करता आले नाही. Browser storage उपलब्ध आहे का ते तपासा.",
        "error"
      );
      return false;
    }
  }

  // Load saved profile information.
  originalProfile = readProfile();
  loadProfile(originalProfile);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideMessage();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const profile = getFormData();

    if (!profile.fullName) {
      showMessage("कृपया full name enter करा.", "error");
      return;
    }

    if (!/^[0-9]{10}$/.test(profile.phone)) {
      showMessage("कृपया valid 10-digit mobile number enter करा.", "error");
      document.getElementById("phone").focus();
      return;
    }

    if (profile.pincode && !/^[0-9]{6}$/.test(profile.pincode)) {
      showMessage("PIN code 6 digits चा असावा.", "error");
      document.getElementById("pincode").focus();
      return;
    }

    if (!saveProfile(profile)) return;

    originalProfile = { ...profile };
    updateSidebar(profile);

    showMessage("Your profile has been saved successfully!", "success");
  });

  resetButton.addEventListener("click", function () {
    loadProfile(originalProfile);
    hideMessage();
  });
});