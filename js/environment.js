
const skyColors = {
  air: "#102C50",
  water: "#042E55",
  soil: "#302114"
};

const modelScales = {
  air: 0.7,
  water: 0.7,
  soil: 0.7
};

// Default positions for environments
const defaultPositions = {
  air: [
    { x: -1.5, y: 1.8, z: -4 },
    { x: 1.5, y: 1.8, z: -4 },
    { x: 0, y: 1.8, z: -5 }
  ],

  water: [
    { x: -1.1, y: 1.9, z: -4 },
    { x: 1.1, y: 1.3, z: -4 }
  ],

  soil: [
    { x: -1.1, y: 1.9, z: -4 },
    { x: 1.1, y: 1.3, z: -4 }
  ]
};

function loadEnvironment(type) {

  const container = document.getElementById("microbe-container");
  const menu = document.getElementById("environment-menu");
  const sky = document.getElementById("world-sky");
  const navigation = document.getElementById("world-navigation");

  if (!container || !microorganismData[type]) {
    console.error("Invalid environment:", type);
    return;
  }

  // Remove previously loaded models
  container.innerHTML = "";

  // Close information panel
  closeInfo();

  const data = microorganismData[type];

  data.forEach((microbe, index) => {

    // Holder groups the 3D model and its label so the complete microorganism
    // can be picked up and inspected as one object in VR.
    const entity = document.createElement("a-entity");
    entity.classList.add("microbe-holder");

    // Individual position or default position
    const position =
      microbe.position ||
      defaultPositions[type][index] ||
      { x: 0, y: 1.5, z: -4 };

    entity.setAttribute(
      "position",
      `${position.x} ${position.y} ${position.z}`
    );

    // Create model
    const model = document.createElement("a-entity");

    // Load GLB model
    model.setAttribute(
      "gltf-model",
      `assets/models/${microbe.model}`
    );

    // Individual scale or default environment scale
    const scale =
      microbe.scale !== undefined
        ? microbe.scale
        : modelScales[type];

    model.setAttribute(
      "scale",
      `${scale} ${scale} ${scale}`
    );

    model.setAttribute("rotation", "0 0 0");

    // Clickable model
    model.classList.add("clickable", "microbe-model");

    // Rotation animation
    model.setAttribute("animation", {
      property: "rotation",
      to: "0 360 0",
      loop: true,
      dur: 12000,
      easing: "linear"
    });

    // Model loaded event
    model.addEventListener("model-loaded", () => {
      console.log(
        "Model loaded successfully:",
        microbe.name
      );
    });

    // Model error event
    model.addEventListener("model-error", (event) => {
      console.error(
        "Model loading failed:",
        microbe.name,
        event
      );
    });

    // Click / gaze interaction
    model.addEventListener("click", () => {
      showInfo(microbe);
    });

    // Model name label
    const label = document.createElement("a-text");

    label.setAttribute("value", microbe.name);
    label.setAttribute("align", "center");
    label.setAttribute("color", "#FFFFFF");
    label.setAttribute("position", "0 -1.3 0");
    label.setAttribute("width", "3");
    label.setAttribute("side", "double");

    // Add model and label
    entity.appendChild(model);
    entity.appendChild(label);

    container.appendChild(entity);

  });

  // Change environment sky
  if (sky) {
    sky.setAttribute("color", skyColors[type]);
  }

  // Hide world selection menu
  if (menu) {
    menu.style.display = "none";
  }

  // Show navigation controls
  if (navigation) {
    navigation.style.display = "block";
  }

  console.log("Environment loaded:", type);
}
