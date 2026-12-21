const CATALOG = {
  "Image (10)": ["Read","Write","Constant","CheckerBoard","ColorBars","ColorWheel","CurveTool","Profile","UDIM Import","UnrealReader"],
  "Draw (18)": ["Roto","Noise","Ramp","Radial","Grid","Text2","Rectangle","Ellipse","Dither","DustBust","Flare","Glint","MarkerRemoval","ScannedGrain","Sparkles","Text","RotoPaint","RotoEngine"],
  "Time (23)": ["FrameHold","TimeOffset","TimeBlur","Retime","TimeWarp","Reverse","FrameRange","Loop","Strobe","Add 3:2 pulldown","AppendClip","FrameBlend","Kronos","NoTimeBlur","OFlow","Remove 3:2 pulldown","SmartVector","TemporalMedian","TimeClip","TimeEcho","VectorToMotion","VectorGenerator","OpticalFlowBlend"],
  "Channel (7)": ["Copy","Shuffle","Remove","CopyAlpha","ChannelMerge","ShuffleCopy","AddChannels"],
  "Color (52)": ["Grade","ColorCorrect","Saturation","HueShift","Exposure","Invert","Clamp","OCIOColorSpace","Add","Multiply","Gamma","Contrast","Posterize","Monochrome","HSVTool","Colorspace","Log2Lin","ColorMatrix","ColorLookup","SoftClip","Solarize","Vibrance","WhiteBalance","Grain","ToneMap","CubeLUT","SplitTone","MatchGrade","OCIOCDLTransform","OCIODisplay","OCIOFileTransform","ColorWheels","RGBCurves"],
  "Filter (47)": ["Blur","Sharpen","Glow","Defocus","Erode","EdgeDetect","Median","Dilate","BoxBlur","Laplacian","Emboss","HighPass","UnsharpMask","Denoise","EdgeBlur","Bokeh","DirBlur","Pixelate","DropShadow","Vignette","Halation","Scanlines","Glitch","Inpaint","AnamorphicStreak","Bilateral","MotionBlur","MotionBlur2D","MotionBlur3D","VectorBlur","ZDefocus","GodRays","ChromaticAberration"],
  "Keyer (15)": ["Keyer","ScreenKeyer","LumaKey","ChromaKeyer","Despill","DifferenceKeyer","Cryptomatte","Encryptomatte","HueKeyer","IBKColor","IBKGizmo","Keylight","Primatte","Ultimatte","MatteControl"],
  "Merge (26)": ["Merge2","Switch","Dissolve","Premult","Unpremult","Keymix","LightWrap","Difference","ZMerge","MergeExpression","LayerContactSheet","Absminus","AddMix","Blend","CopyBBox","In","Matte","Max","Min","Out","Plus","Screen","TimeDissolve","VariableSwitch"],
  "Transform (33)": ["Transform","Reformat","Crop","Mirror","CornerPin2D","Rotate","Scale","Translate","Flip","Flop","Tile","LensDistortion","Twirl","STMap","IDistort","Displace","CameraShake","GridWarp","SplineWarp","PointsTo3D","Reconcile3D","Stabilize","Tracker","CameraTracker"],
  "3D (10)": ["Camera3D","Card3D","Sphere3D","Cube3D","Light3D","TransformGeo","Scene3D","ScanlineRender","ReadGeo","Project3D"],
  "Fusion FS (32)": ["MultiMerge","DeltaKeyer","DVE","SoftGlow","BackgroundFS","FastNoise","TextPlus","Plasma","ColorGainFS","ColorCurvesFS","BrightnessContrast","HueCurvesFS","ChannelBooleans","LumaKeyerFS","MatteControlFS","DissolveFS","DirectionalBlur","Dent","Vortex","Trails","pEmitterFS","pTurbulenceFS","pDirectionalForceFS","pRenderFS","DuplicateFS","GridWarpFS","SwitchFS","TimeSpeedFS","AudioReactiveFS","DeepSampleFS","DisparityStereoFS","ZToNormalsFS"],
};

const SHORTCUTS = [
  ["Node Graph", "Tab / Ctrl+N / Ctrl+F", "Search all / NK nodes / Fusion FS nodes"],
  ["Node Graph", "Ctrl+Shift+F / Ctrl+Shift+K", "Find node in graph / Command Palette"],
  ["Node Graph", "R / W / M / G / C / B / T / K / O", "Quick-create core compositing nodes"],
  ["Node Graph", "Shift+X / F2 / Ctrl+Shift+V", "Swap A/B / Rename / Paste Instance"],
  ["Viewer", "Shift+F / F11", "Tear-Off 2nd Monitor Viewer / Fullscreen"],
  ["Viewer", "Shift+W / Shift+Q / Ctrl+P", "A/B Split Wipe / Dual Side-by-Side / Proxy 1:8"],
  ["Global", "Ctrl+Shift+H / Ctrl+Shift+R", "Home page / Render Queue Manager"],
  ["Global", "F7 / Ctrl+Shift+P", "Render selected Write / Save Viewer Snapshot"],
];

function drawPlate(ctx, w, h, graded) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  if (graded) {
    g.addColorStop(0, "#12060b");
    g.addColorStop(0.55, "#42111a");
    g.addColorStop(1, "#09080f");
  } else {
    g.addColorStop(0, "#242830");
    g.addColorStop(0.6, "#3c434d");
    g.addColorStop(1, "#1e2228");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Horizon silhouette
  ctx.fillStyle = graded ? "#080508" : "#2b3036";
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w * 0.22, h * 0.52);
  ctx.lineTo(w * 0.44, h * 0.65);
  ctx.lineTo(w * 0.70, h * 0.44);
  ctx.lineTo(w, h * 0.68);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Glowing hero sun/orb
  const cx = w * 0.56, cy = h * 0.36;
  const rad = ctx.createRadialGradient(cx, cy, 8, cx, cy, graded ? 140 : 75);
  if (graded) {
    rad.addColorStop(0, "rgba(255,220,210,1)");
    rad.addColorStop(0.22, "rgba(255,59,71,0.92)");
    rad.addColorStop(0.55, "rgba(217,30,42,0.32)");
    rad.addColorStop(1, "rgba(217,30,42,0)");
  } else {
    rad.addColorStop(0, "rgba(210,215,220,0.9)");
    rad.addColorStop(0.5, "rgba(150,158,168,0.25)");
    rad.addColorStop(1, "rgba(150,158,168,0)");
  }
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(cx, cy, graded ? 140 : 75, 0, Math.PI * 2);
  ctx.fill();

  if (graded) {
    // Anamorphic streak
    const st = ctx.createLinearGradient(0, cy, w, cy);
    st.addColorStop(0, "rgba(255,59,71,0)");
    st.addColorStop(0.56, "rgba(255,95,105,0.55)");
    st.addColorStop(1, "rgba(255,59,71,0)");
    ctx.fillStyle = st;
    ctx.fillRect(0, cy - 3, w, 6);
  }
}

function initCompare() {
  const frame = document.getElementById("compareFrame");
  const cB = document.getElementById("canvasBefore");
  const cA = document.getElementById("canvasAfter");
  const wrap = document.getElementById("afterWrap");
  const handle = document.getElementById("cmpHandle");
  drawPlate(cB.getContext("2d"), cB.width, cB.height, false);
  drawPlate(cA.getContext("2d"), cA.width, cA.height, true);

  let pct = 55;
  const syncCanvasWidth = () => { cA.style.width = `${frame.clientWidth}px`; };
  const setPct = (v) => {
    pct = Math.max(0, Math.min(100, v));
    wrap.style.width = `${pct}%`;
    handle.style.left = `${pct}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(pct)));
  };
  syncCanvasWidth();
  window.addEventListener("resize", syncCanvasWidth);

  let dragging = false;
  const move = (clientX) => {
    const r = frame.getBoundingClientRect();
    setPct(((clientX - r.left) / r.width) * 100);
  };
  frame.addEventListener("pointerdown", (e) => { dragging = true; move(e.clientX); });
  window.addEventListener("pointermove", (e) => { if (dragging) move(e.clientX); });
  window.addEventListener("pointerup", () => { dragging = false; });
  handle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setPct(pct - 5);
    if (e.key === "ArrowRight") setPct(pct + 5);
  });
}

function renderCatalog(q = "") {
  const grid = document.getElementById("catalogGrid");
  const needle = q.trim().toLowerCase();
  grid.innerHTML = "";
  Object.entries(CATALOG).forEach(([cat, nodes]) => {
    const hit = needle ? nodes.filter((n) => n.toLowerCase().includes(needle) || cat.toLowerCase().includes(needle)) : nodes;
    if (!hit.length) return;
    const card = document.createElement("div");
    card.className = "cat-card";
    card.innerHTML = `<h3>${cat.replace(/\s*\(\d+\)/, "")}<span>${hit.length}</span></h3><div class="node-tags">${hit.map((n) => `<span class="node-tag">${n}</span>`).join("")}</div>`;
    grid.appendChild(card);
  });
}

function renderShortcuts(q = "") {
  const body = document.getElementById("shortcutBody");
  const needle = q.trim().toLowerCase();
  body.innerHTML = SHORTCUTS
    .filter(([c, s, a]) => !needle || `${c} ${s} ${a}`.toLowerCase().includes(needle))
    .map(([c, s, a]) => `<tr><td>${c}</td><td><code>${s}</code></td><td>${a}</td></tr>`)
    .join("");
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

initCompare();
renderCatalog();
renderShortcuts();
document.getElementById("nodeSearch").addEventListener("input", (e) => renderCatalog(e.target.value));
document.getElementById("shortcutSearch").addEventListener("input", (e) => renderShortcuts(e.target.value));
document.querySelectorAll("[data-copy], #copyDiscordHero").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy || "loveboiiyppan";
    try { await navigator.clipboard.writeText(val); } catch {}
    toast(`Copied Discord username: ${val}`);
  });
});
