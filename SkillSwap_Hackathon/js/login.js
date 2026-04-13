document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const messageEl = document.getElementById("loginMessage");

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const matchedUser = users.find(u => u.email === email && u.password === password);

  if (matchedUser) {
    localStorage.setItem("currentUser", JSON.stringify(matchedUser));
    
    let count = 3;
    messageEl.textContent = `✅ Login successful! Redirecting in ${count}...`;
    messageEl.style.color = "green";

    const countdown = setInterval(() => {
      count--;
      if (count > 0) {
        messageEl.textContent = `✅ Login successful! Redirecting in ${count}...`;
      } else {
        clearInterval(countdown);
        window.location.href = "profile.html";
      }
    }, 1000);

  } else {
    messageEl.textContent = "❌ Invalid email or password.";
    messageEl.style.color = "red";
  }
});
