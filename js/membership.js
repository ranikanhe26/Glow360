// Glow360 Membership - Frontend Demo

document.addEventListener("DOMContentLoaded", function () {
  const joinButtons = document.querySelectorAll(".plan-join-btn");
  const toast = document.getElementById("membershipToast");

  function showMessage(planName, price) {
    toast.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = planName + " selected!";

    const description = document.createElement("p");
    description.textContent =
      "Demo membership fee: ₹" + price + " per year. " +
      "No payment has been taken and your membership is not activated.";

    const actions = document.createElement("div");
    actions.className = "toast-actions";

    const profileLink = document.createElement("a");
    profileLink.href = "profile.html";
    profileLink.textContent = "My Profile";

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "plan-join-btn";
    closeButton.style.width = "auto";
    closeButton.style.padding = "8px 12px";
    closeButton.textContent = "Close";

    closeButton.addEventListener("click", function () {
      toast.hidden = true;
    });

    actions.append(profileLink, closeButton);
    toast.append(heading, description, actions);
    toast.hidden = false;
  }

  joinButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const plan = {
        planId: button.dataset.plan,
        planName: button.dataset.name,
        annualFee: Number(button.dataset.price),
        status: "Selected - Demo Only",
        selectedAt: new Date().toISOString()
      };

      try {
        localStorage.setItem("glow360SelectedMembership", JSON.stringify(plan));
        showMessage(plan.planName, plan.annualFee);
      } catch (error) {
        toast.textContent =
          "Your plan was selected, but browser storage is unavailable. " +
          "No payment has been taken.";
        toast.hidden = false;
      }
    });
  });
});