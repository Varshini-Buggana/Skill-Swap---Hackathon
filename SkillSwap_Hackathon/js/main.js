document.getElementById("skillForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const have = document.getElementById("haveSkill").value;
  const want = document.getElementById("wantSkill").value;

  if (have === want) {
    alert("You already know what you want to learn! Try a different skill 😄");
    return;
  }

  // Save to localStorage
  localStorage.setItem("haveSkill", have);
  localStorage.setItem("wantSkill", want);

  // Redirect to matching page
  window.location.href = "match.html";
});
