
function showInfo(microbe) {
  const panel = document.getElementById("info-panel");
  const riskBox = document.getElementById("risk-box");

  document.getElementById("microbe-name").textContent =
    microbe.name;

  document.getElementById("microbe-type").textContent =
    "Type: " + microbe.type;

  document.getElementById("microbe-risk").textContent =
    microbe.risk;

  document.getElementById("microbe-description").textContent =
    microbe.description;

  document.getElementById("microbe-effects").textContent =
    microbe.effects;

  document.getElementById("microbe-spread").textContent =
    microbe.spread;

  document.getElementById("microbe-prevention").textContent =
    microbe.prevention;

  document.getElementById("microbe-habitat").textContent =
    "Habitat: " + microbe.habitat;

  riskBox.className = microbe.riskClass;

  panel.style.display = "block";
}

function closeInfo() {
  const panel = document.getElementById("info-panel");

  if (panel) {
    panel.style.display = "none";
  }
}
