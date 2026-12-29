// Glow360 Rewards - Corrected Frontend Demo

document.addEventListener("DOMContentLoaded", function () {
  const POINTS_KEY = "glow360RewardPoints";
  const HISTORY_KEY = "glow360RewardHistory";
  const USED_KEY = "glow360RedeemedRewards";

  const pointsElement = document.getElementById("availablePoints");
  const historyBody = document.getElementById("pointsHistoryBody");
  const toast = document.getElementById("rewardsToast");
  const membershipStatus = document.getElementById("membershipStatus");
  const membershipDescription = document.getElementById("membershipDescription");
  const redeemButtons = document.querySelectorAll(".redeem-btn");
  const clearHistoryButton = document.getElementById("clearRewardHistory");

  let toastTimer;

  function readJSON(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function getPoints() {
    const points = Number(localStorage.getItem(POINTS_KEY));

    if (
      localStorage.getItem(POINTS_KEY) === null ||
      !Number.isFinite(points) ||
      points < 0
    ) {
      localStorage.setItem(POINTS_KEY, "500");
      return 500;
    }

    return points;
  }

  function showToast(title, message) {
    if (!toast) {
      alert(title + "\n" + message);
      return;
    }

    clearTimeout(toastTimer);
    toast.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    paragraph.style.margin = "6px 0 0";

    toast.append(heading, paragraph);
    toast.hidden = false;

    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 4000);
  }

  function formatDate(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function renderPoints() {
    if (!pointsElement) return;

    pointsElement.replaceChildren();

    const number = document.createTextNode(getPoints() + " ");
    const suffix = document.createElement("span");
    suffix.textContent = "pts";

    pointsElement.append(number, suffix);
  }

  function renderHistory() {
    if (!historyBody) return;

    const history = readJSON(HISTORY_KEY, []);
    historyBody.replaceChildren();

    if (!Array.isArray(history) || history.length === 0) {
      const row = document.createElement("tr");
      row.className = "history-empty";

      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.textContent = "No demo reward activity yet.";

      row.appendChild(cell);
      historyBody.appendChild(row);
      return;
    }

    history.forEach(function (item) {
      const row = document.createElement("tr");

      const activity = document.createElement("td");
      activity.textContent = item.activity || "Reward activity";

      const date = document.createElement("td");
      date.textContent = formatDate(item.date);

      const points = Number(item.points) || 0;
      const pointsCell = document.createElement("td");
      pointsCell.textContent =
        (points > 0 ? "+" : "") + points + " pts";
      pointsCell.className =
        points < 0 ? "points-negative" : "points-positive";

      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = "history-status";
      status.textContent = item.status || "Demo";
      statusCell.appendChild(status);

      row.append(activity, date, pointsCell, statusCell);
      historyBody.appendChild(row);
    });
  }

  function renderRedeemButtons() {
    const points = getPoints();
    const redeemed = readJSON(USED_KEY, []);

    redeemButtons.forEach(function (button) {
      const cost = Number(button.dataset.points);
      const id = button.dataset.rewardId;
      const alreadyRedeemed =
        Array.isArray(redeemed) && redeemed.includes(id);

      if (alreadyRedeemed) {
        button.disabled = true;
        button.textContent = "Redeemed";
      } else if (points < cost) {
        button.disabled = true;
        button.textContent = "Not enough points";
      } else {
        button.disabled = false;
        button.textContent = "Redeem";
      }
    });
  }

  function renderMembership() {
    if (!membershipStatus || !membershipDescription) return;

    const plan = readJSON("glow360SelectedMembership", null);

    if (!plan || !plan.planName) {
      membershipStatus.textContent = "Explore Plans";
      membershipDescription.textContent =
        "No plan selected in this demo";
      return;
    }

    membershipStatus.textContent = plan.planName;
    membershipDescription.textContent =
      "Selected for demo only — not activated";
  }

  // Redeem rewards
  redeemButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const id = button.dataset.rewardId;
      const name = button.dataset.rewardName;
      const cost = Number(button.dataset.points);

      if (!id || !name || !Number.isFinite(cost) || cost <= 0) {
        showToast("Unable to redeem", "Reward details are invalid.");
        return;
      }

      const currentPoints = getPoints();
      const redeemed = readJSON(USED_KEY, []);
      const history = readJSON(HISTORY_KEY, []);

      if (Array.isArray(redeemed) && redeemed.includes(id)) {
        showToast("Already redeemed", "Clear demo history to reset rewards.");
        return;
      }

      if (currentPoints < cost) {
        showToast(
          "Not enough points",
          "You need " + cost + " points. Available: " + currentPoints + "."
        );
        return;
      }

      try {
        localStorage.setItem(
          POINTS_KEY,
          String(currentPoints - cost)
        );

        const updatedRedeemed = [
          ...(Array.isArray(redeemed) ? redeemed : []),
          id
        ];

        localStorage.setItem(
          USED_KEY,
          JSON.stringify(updatedRedeemed)
        );

        const updatedHistory = [
          {
            activity: name,
            date: new Date().toISOString(),
            points: -cost,
            status: "Demo redeemed"
          },
          ...(Array.isArray(history) ? history : [])
        ];

        localStorage.setItem(
          HISTORY_KEY,
          JSON.stringify(updatedHistory)
        );

        renderPoints();
        renderHistory();
        renderRedeemButtons();

        showToast(
          "Reward redeemed!",
          name + " selected in demo. " +
          cost + " points used. No real voucher was issued."
        );
      } catch (error) {
        showToast(
          "Storage error",
          "Could not save the reward. Please check browser storage."
        );
      }
    });
  });

  // Clear history AND reset demo points/redeemed rewards
  if (clearHistoryButton) {
    clearHistoryButton.addEventListener("click", function () {
      const confirmed = window.confirm(
        "Reset demo points to 500, clear points history, " +
        "and allow all rewards to be redeemed again?"
      );

      if (!confirmed) return;

      try {
        localStorage.setItem(POINTS_KEY, "500");
        localStorage.removeItem(HISTORY_KEY);
        localStorage.removeItem(USED_KEY);

        renderPoints();
        renderHistory();
        renderRedeemButtons();

        showToast(
          "Demo reset successful!",
          "Points are now 500. History cleared and all rewards are available."
        );
      } catch (error) {
        showToast(
          "Storage error",
          "Could not reset demo data. Please check browser storage."
        );
      }
    });
  }

  // Initial page load
  renderPoints();
  renderHistory();
  renderRedeemButtons();
  renderMembership();
});