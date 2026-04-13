document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const messageEl = document.getElementById("registerMessage");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    messageEl.textContent = "❌ User already exists!";
    messageEl.style.color = "red";
    return;
  }

  users.push({ name, email, password, haveSkill: "", wantSkill: "" });
  localStorage.setItem("users", JSON.stringify(users));

  let count = 3;
  messageEl.textContent = `✅ Registration successful! Redirecting in ${count}...`;
  messageEl.style.color = "green";

  const countdown = setInterval(() => {
    count--;
    if (count > 0) {
      messageEl.textContent = `✅ Registration successful! Redirecting in ${count}...`;
    } else {
      clearInterval(countdown);
      window.location.href = "login.html";
    }
  }, 1000);
});
