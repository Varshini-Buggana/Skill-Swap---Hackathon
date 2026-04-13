const matchContainer = document.getElementById("matchResults");

const haveSkill = localStorage.getItem("haveSkill").trim();
const wantSkill = localStorage.getItem("wantSkill").trim();

// Fetch dummy users
fetch("data/users.json")
  .then(response => response.json())
  .then(users => {
    const matches = users.filter(user =>
      user.hasSkill.toLowerCase() === wantSkill.toLowerCase() &&
      user.wantsSkill.toLowerCase() === haveSkill.toLowerCase()
    );

    if (matches.length === 0) {
      // Create countdown message
      let countdown = 3;
      matchContainer.innerHTML = `
        <p>😔 <strong>No exact matches found.</strong></p>
        <p id="countdown-text">🔁 Redirecting in <strong>${countdown}</strong> seconds...</p>
        <a href="profile.html">
          <button class="start-btn">⬅️ Go Back to Profile Now</button>
        </a>
      `;

      // Start countdown timer
      const countdownText = document.getElementById("countdown-text");
      const timer = setInterval(() => {
        countdown--;
        countdownText.innerHTML = `🔁 Redirecting in <strong>${countdown}</strong> seconds...`;

        if (countdown === 0) {
          clearInterval(timer);
          window.location.href = "profile.html";
        }
      }, 1000); // every 1 second
    } else {
      // Show matches
      matches.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("match-card");
        card.innerHTML = `
          <h3>👤 ${user.name}</h3>
          <p>🎓 Knows: <strong>${user.hasSkill}</strong></p>
          <p>📚 Wants to learn: <strong>${user.wantsSkill}</strong></p>
          <a href="schedule.html">
            <button class="start-btn">📅 Schedule Session</button>
          </a>
        `;
        matchContainer.appendChild(card);
      });
    }
  })
  .catch(error => {
    matchContainer.innerHTML = `<p>Error loading matches. Try again later. ❌</p>`;
    console.error("Error:", error);
  });
