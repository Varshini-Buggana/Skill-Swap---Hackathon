document.getElementById("scheduleForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!date || !time) {
    alert("Please select both date and time.");
    return;
  }

  // You can store or send this info to server/firebase here
  const confirmation = document.getElementById("confirmation");
  confirmation.innerHTML = `
    <h3>🎉 Session Scheduled!</h3>
    <p>📆 Date: <strong>${date}</strong></p>
    <p>⏰ Time: <strong>${time}</strong></p>
    <br>
    <a href="dashboard.html"><button class="start-btn">➡️ Go to Dashboard</button></a>
  `;
});
