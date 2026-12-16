// Learning features: extra data, explorer, compare, quiz, progress, in-VR UI
(() => {
const extra = {
 "influenza-virus.glb":["Orthomyxoviridae (RNA virus)","Influenza viruses change over time, so flu vaccines are updated regularly."],
 "aspergillus-fungus.glb":["Kingdom Fungi, genus Aspergillus","This 3D model is labelled Aspergillus oryzae by its author. A. oryzae (koji) is used to make soy sauce, miso and sake."],
 "ecoli-bacteria.glb":["Domain Bacteria, Escherichia coli","Many E. coli live in the gut without causing harm."],
 "bacteriophage_1.glb":["Virus that infects bacteria","Phages are being studied as a way to treat some antibiotic-resistant infections."],
 "fungus-model.glb":["Kingdom Fungi (species not identified)","Many fungi are decomposers that recycle nutrients in soil."],
 "vibrio-models.glb":["Domain Bacteria, genus Vibrio","Vibrio is a diverse genus; risk to humans depends on the species."],
 "bacillus-subtilis.glb":["Domain Bacteria, species Bacillus subtilis","Bacillus subtilis can form resistant endospores that help it survive harsh environmental conditions."]
};
const all = [];
Object.entries(microorganismData).forEach(([world,list]) => list.forEach(m => {
  [m.classification, m.fact] = extra[m.model] || ["Not classified","No fact added yet."];
  if (m.model === "ecoli-bacteria.glb") m.riskClass = "depends";
  if (m.model === "fungus-model.glb") m.riskClass = "unknown";
  all.push({...m, world});
}));

let saved = {seen:[],worlds:[]};
try { Object.assign(saved, JSON.parse(localStorage.getItem("mv-progress"))); } catch(e){}
const save = () => { try { localStorage.setItem("mv-progress", JSON.stringify(saved)); } catch(e){} };
const $ = id => document.getElementById(id);
const unique = [...new Map(all.map(m => [m.name,m])).values()];


/* ---------- Screen UI ---------- */
function openHub(html){ closeInfo(); $("hub").innerHTML = '<button data-a="close">Close</button>' + html; $("hub").style.display = "block"; }
const closeHub = () => $("hub").style.display = "none";
const options = (list) => list.map((m,i) => `<option value="${i}">${m.name}</option>`).join("");

function explorer(type="", world=""){
  const list = all.filter(m => (!type || m.type===type) && (!world || m.world===world));
  const sel = (id,vals,cur,label) => `<select id="${id}"><option value="">${label}</option>${vals.map(v=>`<option ${v===cur?"selected":""}>${v}</option>`).join("")}</select>`;
  openHub(`<h2>Microorganism Explorer</h2>${sel("f-type",["Virus","Bacterium","Fungus","Protozoan"],type,"All types")}${sel("f-world",["air","water","soil"],world,"All worlds")}` +
    (list.map(m => `<div class="card"><b>${m.name}</b> (${m.type}, ${m.world})<br>${m.risk}<br><button data-a="detail" data-i="${all.indexOf(m)}">Details</button></div>`).join("") || "<p>No models of this type yet. Choose another filter.</p>"));
  ["f-type","f-world"].forEach(id => $(id).onchange = () => explorer($("f-type").value,$("f-world").value));
}
function compare(a=0,b=1){
  const rows = [["Type","type"],["Classification","classification"],["Risk","risk"],["Habitat","habitat"],["Health effects","effects"],["Transmission","spread"]];
  openHub(`<h2>Compare</h2><select id="c-a">${options(unique)}</select><select id="c-b">${options(unique)}</select><table>${rows.map(([l,k])=>`<tr><td>${l}</td><td>${unique[a][k]}</td><td>${unique[b][k]}</td></tr>`).join("")}</table>`);
  $("c-a").value=a; $("c-b").value=b;
  $("c-a").onchange = $("c-b").onchange = () => compare(+$("c-a").value,+$("c-b").value);
}
function progress(){
  openHub(`<h2>Learning Progress</h2><div class="card">Explored: ${saved.seen.length} of ${unique.length}<br>${saved.seen.join(", ")||"Select a model in any world to begin."}<br>Worlds visited: ${saved.worlds.join(", ")||"none"}</div>`);
}

/* ---------- Wrap existing functions ---------- */
const baseShow = showInfo, baseClose = closeInfo, baseLoad = loadEnvironment, baseMenu = showWorldMenu, baseHome = goHome;
const scene = $("vr-scene");
const inVR = () => scene.is("vr-mode");

window.showInfo = m => {
  closeHub(); baseShow(m);
  $("microbe-class").textContent = "Classification: " + m.classification;
  $("microbe-fact").textContent = m.fact;
  if (!saved.seen.includes(m.name)) { saved.seen.push(m.name); save(); }
  if (inVR()) panel(`${m.name}\n${m.type} | ${m.classification}\n\nRISK: ${m.risk}\n\n${m.description}\n\nEffects: ${m.effects}\n\nSpread: ${m.spread}\n\nPrevention: ${m.prevention}\n\nHabitat: ${m.habitat}\n\nFact: ${m.fact}`, [["Close", closeInfo]]);
};
const backButton = () => { if (inVR() && $("microbe-container").children.length) plane(.8,.17,"#27215f",-.55,"Back to Worlds",showWorldMenu); };
window.closeInfo = () => { baseClose(); clearVR(); backButton(); };
window.showWorldMenu = () => { closeHub(); baseMenu(); $("particles").setAttribute("visible",false); if (inVR()) vrMenu(); };
window.goHome = () => { closeHub(); baseHome(); $("particles").setAttribute("visible",false); if (inVR()) vrMenu(); };

const looks = {air:["air-sky","#bfe3ff"],water:["water-environment","#7ff5ff"],soil:["soil-environment","#ffd59a"]};
window.loadEnvironment = type => {
  closeHub(); baseLoad(type); $("welcome").style.display = "none";
  const [file,tint] = looks[type];
  $("world-sky").setAttribute("material",{src:`assets/textures/${file}-4k.jpg`,color:"#fff",shader:"flat"});
  $("particles").setAttribute("visible",true);
  $("particles").setAttribute("motes",{color:tint});
  if (!saved.worlds.includes(type)) { saved.worlds.push(type); save(); }

  const entities = [...$("microbe-container").children];
  let pending = entities.length;
  const total = entities.length;
  const loader = $("loader");
  const mobileLayout = () => window.matchMedia("(max-width: 700px), (orientation: portrait)").matches;
  const layout = () => {
    const compact = mobileLayout();
    const spacing = compact ? 1.72 : 2.85;
    const depth = compact ? -6.8 : -5.4;
    const baseY = compact ? 1.55 : 1.65;
    entities.forEach((entity, i) => {
      const x = (i - (total - 1) / 2) * spacing;
      const model = entity.firstElementChild;
      const label = entity.lastElementChild;
      const modelHeight = Number(entity.dataset.modelHeight || 1.35);
      const labelY = -(modelHeight / 2) - (compact ? 0.24 : 0.3);
      entity.dataset.layoutX = String(x);
      entity.dataset.layoutY = String(baseY);
      entity.dataset.layoutZ = String(depth);
      entity.setAttribute("position", `${x} ${baseY} ${depth}`);
      entity.setAttribute("animation__float", {
        property: "position",
        from: `${x} ${baseY - 0.1} ${depth}`,
        to: `${x} ${baseY + 0.1} ${depth}`,
        dir: "alternate",
        loop: true,
        dur: 3000 + i * 450,
        easing: "easeInOutSine"
      });
      if (label) {
        label.setAttribute("position", `0 ${labelY} 0`);
        label.setAttribute("width", compact ? "2.25" : "2.7");
        label.setAttribute("scale", compact ? "0.78 0.78 0.78" : "1 1 1");
        label.setAttribute("align", "center");
        label.setAttribute("wrap-count", compact ? "18" : "24");
      }
      if (model) model.setAttribute("scale", "1 1 1");
    });
  };
  const updateLoader = () => {
    if (!pending) {
      loader.style.display = "none";
      return;
    }
    loader.textContent = `Loading models, ${pending} left (large files take a while)`;
    loader.style.display = "block";
  };
  const finishOne = () => {
    pending = Math.max(0, pending - 1);
    updateLoader();
  };

  layout();
  updateLoader();
  entities.forEach((entity, i) => {
    const model = entity.firstElementChild;
    const label = entity.lastElementChild;
    const microbe = microorganismData[type][i];
    if (!model || !microbe) {
      finishOne();
      return;
    }
    model.addEventListener("model-loaded", event => {
      const mesh = event.detail.model;
      if (!mesh) {
        finishOne();
        return;
      }
      // Detach from the positioned A-Frame entity so bounds are measured in model-local space.
      mesh.removeFromParent();
      mesh.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(mesh);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const largestDimension = Math.max(size.x, size.y, size.z);
      if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
        console.warn(`Could not calculate valid bounds for ${microbe.name}`);
        model.object3D.add(mesh);
        finishOne();
        return;
      }
      const targetSize = 1.35;
      const normalizationScale = targetSize / largestDimension;
      mesh.position.sub(center);
      mesh.scale.multiplyScalar(normalizationScale);
      mesh.position.multiplyScalar(normalizationScale);
      model.object3D.add(mesh);
      mesh.updateMatrixWorld(true);
      const normalizedBounds = new THREE.Box3().setFromObject(mesh);
      const normalizedSize = normalizedBounds.getSize(new THREE.Vector3());
      entity.dataset.modelHeight = String(normalizedSize.y || targetSize);
      if (label) {
        const compact = mobileLayout();
        label.setAttribute("position", `0 ${-(normalizedSize.y / 2) - (compact ? 0.24 : 0.3)} 0`);
      }
      finishOne();
    }, { once: true });
    model.addEventListener("model-error", () => {
      if (label) {
        label.setAttribute("value", `${microbe.name}\nModel could not be loaded`);
      }
      console.error(`Failed to load model: assets/models/${microbe.model}`);
      finishOne();
    }, { once: true });
  });

  // Reflow all worlds after viewport/orientation changes without reloading GLBs.
  if (!window.__microverseLayoutHandler) {
    window.__microverseLayoutHandler = () => {
      const current = $("microbe-container");
      if (current && current.children.length) {
        const active = [...current.children];
        const compact = mobileLayout();
        const spacing = compact ? 1.72 : 2.85;
        const depth = compact ? -6.8 : -5.4;
        const baseY = compact ? 1.55 : 1.65;
        active.forEach((entity, i) => {
          const x = (i - (active.length - 1) / 2) * spacing;
          const h = Number(entity.dataset.modelHeight || 1.35);
          entity.setAttribute("position", `${x} ${baseY} ${depth}`);
          entity.setAttribute("animation__float", {
            property: "position", from: `${x} ${baseY - 0.1} ${depth}`,
            to: `${x} ${baseY + 0.1} ${depth}`, dir: "alternate", loop: true,
            dur: 3000 + i * 450, easing: "easeInOutSine"
          });
          const text = entity.lastElementChild;
          if (text) {
            text.setAttribute("position", `0 ${-(h / 2) - (compact ? 0.24 : 0.3)} 0`);
            text.setAttribute("width", compact ? "2.25" : "2.7");
            text.setAttribute("scale", compact ? "0.78 0.78 0.78" : "1 1 1");
          }
        });
      }
    };
    window.addEventListener("resize", window.__microverseLayoutHandler, { passive: true });
    window.addEventListener("orientationchange", window.__microverseLayoutHandler, { passive: true });
  }
  backButton();
};

/* ---------- In-headset UI (HTML is not visible in immersive VR) ---------- */
function clearVR(){ const r = $("vr-ui"); while (r && r.firstChild) r.firstChild.remove(); }
function plane(w,h,color,y,text,onClick){
  const e = document.createElement("a-entity");
  e.setAttribute("geometry",{primitive:"plane",width:w,height:h});
  e.setAttribute("material",{color,shader:"flat"});
  e.setAttribute("position",`0 ${y} 0`);
  e.setAttribute("text",{value:text.replace(/[–—]/g,"-"),align:"center",width:w,wrapCount:onClick?28:52,color:"#fff"});
  if (onClick){ e.classList.add("clickable"); e.addEventListener("click",()=>setTimeout(onClick,0)); }
  $("vr-ui").appendChild(e);
}
function panel(text,buttons){
  clearVR();
  plane(1.8,1.7,"#0b1438",.55,text);
  buttons.forEach(([label,fn],i) => plane(.9,.17,"#1b4f8a",-.42-i*.2,label,fn));
}
function vrMenu(){
  clearVR();
  [["Air World",()=>loadEnvironment("air")],["Water World",()=>loadEnvironment("water")],["Soil World",()=>loadEnvironment("soil")]]
    .forEach(([label,fn],i) => plane(1.1,.22,"#27215f",.9-i*.27,label,fn));
}
function gaze(on){
  const g = $("gaze"); g.setAttribute("visible",on);
  g.setAttribute("raycaster","enabled",on);
  scene.setAttribute("cursor","rayOrigin",on?"entity":"mouse");
}

AFRAME.registerComponent("motes",{
  schema:{color:{default:"#fff"}},
  init(){
    const p = new Float32Array(600).map((_,i)=> i%3===1 ? Math.random()*5 : (Math.random()-.5)*12);
    const g = new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(p,3));
    this.points = new THREE.Points(g,new THREE.PointsMaterial({size:.03,transparent:true,opacity:.7}));
    this.el.object3D.add(this.points);
  },
  update(){ this.points.material.color.set(this.data.color); },
  tick(t){ this.points.rotation.y = t*.00002; this.points.position.y = Math.sin(t*.0005)*.15; }
});

$("particles").setAttribute("motes",{});

$("dock").onclick = $("hub").onclick = e => {
  const {a,i} = e.target.dataset;
  if (a==="close") closeHub();
  if (a==="home") goHome();
  if (a==="worlds") { $("welcome").style.display="none"; showWorldMenu(); }
  if (a==="explore") explorer();
  if (a==="compare") compare();
  if (a==="progress") progress();
  if (a==="detail") showInfo(all[+i]);
};
gaze(false);
scene.addEventListener("enter-vr",()=>{ gaze(true); if (!$("microbe-container").children.length) vrMenu(); else plane(.8,.17,"#27215f",-.55,"Back to Worlds",showWorldMenu); });
scene.addEventListener("exit-vr",()=>{ gaze(false); clearVR(); });
["left","right"].forEach(hand => $("hand-"+hand).addEventListener("controllerconnected",()=>{ $("gaze").setAttribute("visible",false); $("gaze").setAttribute("raycaster","enabled",false); }));
})();
