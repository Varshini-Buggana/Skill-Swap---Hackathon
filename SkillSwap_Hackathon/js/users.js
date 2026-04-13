const usersList = document.getElementById("usersList");

const users = JSON.parse(localStorage.getItem("users")) || [];

if (users.length === 0) {
  usersList.innerHTML = "<p>No users found.</p>";
} else {
  users.forEach((user, index) => {
    const userCard = document.createElement("div");
    userCard.classList.add("match-card");
    userCard.innerHTML = `
      <h3>👤 ${user.name}</h3>
      <p>📧 Email: ${user.email}</p>
      <p>✅ Have Skill: ${user.haveSkill || "Not set"}</p>
      <p>🎯 Want Skill: ${user.wantSkill || "Not set"}</p>
      <hr />
    `;
    usersList.appendChild(userCard);
  });
}
