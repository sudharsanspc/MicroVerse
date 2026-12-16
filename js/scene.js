
function startExperience() {
  document.getElementById("welcome").style.display = "none";
  showWorldMenu();

  console.log("Welcome to MicroVerse VR!");
}

function showWorldMenu() {
  closeInfo();

  document.getElementById("environment-menu").style.display = "block";
  document.getElementById("world-navigation").style.display = "none";

  // Remove the previous environment models
  const container = document.getElementById("microbe-container");

  if (container) {
    container.innerHTML = "";
  }
}

function goHome() {
  closeInfo();

  document.getElementById("environment-menu").style.display = "none";
  document.getElementById("world-navigation").style.display = "none";
  document.getElementById("welcome").style.display = "flex";

  const container = document.getElementById("microbe-container");

  if (container) {
    container.innerHTML = "";
  }
}
