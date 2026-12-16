// Natural lighting, reflections and subtle atmosphere for each world
(() => {
const moods = {
  air:   {file:"air-sky",           sky:"#cfe4ff", ground:"#4a5568", sun:"#ffd2a1", at:"1 1 -4",  power:1.4, dust:"#ffffff", size:.012, opacity:.35},
  water: {file:"water-environment", sky:"#b9c9ee", ground:"#3d4a4c", sun:"#ffd9b0", at:"0 1.5 -4",power:1.0, dust:"#d8f4ff", size:.018, opacity:.4},
  soil:  {file:"soil-environment",  sky:"#e8eef5", ground:"#4a3a2a", sun:"#fff4e6", at:"-2 5 -2", power:0.8, dust:"#b79a78", size:.015, opacity:.55}
};
const scene = document.getElementById("vr-scene");
const [fill, sun] = scene.querySelectorAll("a-light");
const base = loadEnvironment;
let current;

window.loadEnvironment = type => {
  base(type);
  const m = moods[type];
  current = type;
  fill.setAttribute("light", {type:"hemisphere", color:m.sky, groundColor:m.ground, intensity:1});
  sun.setAttribute("light", {color:m.sun, intensity:m.power});
  sun.setAttribute("position", m.at);

  // The panorama also lights and reflects on the models
  new THREE.TextureLoader().load(`assets/textures/${m.file}-2k.jpg`, texture => {
    if (current !== type) return;
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.colorSpace = THREE.SRGBColorSpace;
    scene.object3D.environment = texture;
  });

  const motes = document.getElementById("particles");
  motes.setAttribute("motes", {color:m.dust});
  const points = motes.components.motes?.points;
  if (points) Object.assign(points.material, {size:m.size, opacity:m.opacity});
};
})();
