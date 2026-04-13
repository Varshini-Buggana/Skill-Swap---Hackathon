document.getElementById("taughtSkill").textContent = localStorage.getItem("haveSkill") || "N/A";
document.getElementById("learnedSkill").textContent = localStorage.getItem("wantSkill") || "N/A";

const today = new Date();
const date = today.toLocaleDateString();
const time = today.toLocaleTimeString();

document.getElementById("scheduledSession").textContent = `${date} at ${time}`;
function submitAppRating() {
  const rating = document.getElementById("appRating").value;
  if (!rating) {
    alert("Please select a rating before submitting.");
    return;
  }

const message = document.getElementById("ratingMessage");
message.innerText = `⭐ You rated ${rating} stars! 
🎉 Thank you for sharing & learning on SkillSwap!`;
message.style.display = "block";


  // Optionally: Store in localStorage
  localStorage.setItem("appRating", rating);
}
