// Match the map (x, y) -> (x + a*y, y) in the section 1.8 example at a = 1.
function showShear() {
  const root = document.getElementById("shear-demo");
  if (!root || root.querySelector("input")) return;
  const lines = [];
  for (let i = -9; i <= 9; i += 1) {
    lines.push("M" + i * 52 + " -210v320");
  }
  root.innerHTML = `
    <svg viewBox="0 0 600 280" role="img" aria-labelledby="shear-title shear-description">
      <title id="shear-title">Horizontal shear of a square</title>
      <desc id="shear-description"></desc>
      <g transform="translate(300 214)" fill="none">
        <path d="M-300 -156h600M-300 -104h600M-300 -52h600M-300 52h600" stroke="#327eaa"/>
        <path d="M-300 0h600M0 -214v280" stroke="#b6cde7" stroke-width="1.6"/>
        <rect x="-52" y="-104" width="104" height="104" stroke="#b6cde7" stroke-width="2" stroke-dasharray="5 5"/>
        <g data-plane>
          <path d="${lines.join("")}" stroke="#327eaa"/>
          <rect x="-52" y="-104" width="104" height="104" fill="#58dcfa" fill-opacity=".21" stroke="#58dcfa" stroke-width="3"/>
        </g>
        <path data-vector stroke="#ffd184" stroke-width="3"/>
        <circle r="5" fill="white"/>
        <g data-tip transform="translate(52 -104)">
          <circle r="7" fill="#ffd184" stroke="#09192e" stroke-width="2"/>
          <text y="-18" text-anchor="middle" fill="#ffd184" font-size="24" font-weight="bold"></text>
        </g>
      </g>
      <text x="300" y="253" text-anchor="middle" fill="#f3f8ff" font-size="23" paint-order="stroke" stroke="#102c4b" stroke-width="6">x′ = x + a·y       y′ = y</text>
    </svg>
    <label>Shear factor <output for="shear-value"></output>
      <input id="shear-value" aria-label="Shear factor" type="range" min="-1" max="1" step="0.1" value="1">
    </label>`;
  const input = root.querySelector("input");
  function update() {
    const a = input.valueAsNumber;
    const x = 52 + a * 104;
    const point = "(" + Number((1 + 2 * a).toFixed(1)) + ", 2)";
    root.querySelector("[data-plane]").setAttribute("transform", "matrix(1 0 " + -a + " 1 0 0)");
    root.querySelector("[data-tip]").setAttribute("transform", "translate(" + x + " -104)");
    root.querySelector("[data-vector]").setAttribute("d", "M0 0L" + x + " -104");
    root.querySelector("[data-tip] text").textContent = point;
    root.querySelector("output").value = "a = " + a.toFixed(1);
    root.querySelector("desc").textContent = "The base stays fixed. The point (1, 2) moves to " + point + ".";
    input.setAttribute("aria-valuetext", a + " maps (1, 2) to " + point);
  }
  input.addEventListener("input", update);
  update();
}

// Material also emits a navigation event when it replaces the page in place.
if (typeof document$ !== "undefined") document$.subscribe(showShear);
else showShear();
