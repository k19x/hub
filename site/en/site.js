// The page about the project: the rail and the Favo, then each part. The two terminals are text replayed from gravado.js and gravado-code.js
const $ = id => document.getElementById(id), calm = matchMedia("(prefers-reduced-motion:reduce)").matches, root = document.documentElement;

/* the rail: the part on the screen, and how much of the page was read */
{
  const links = [...$("nav").querySelectorAll("a")], parts = links.map(a => document.querySelector(a.getAttribute("href"))), phone = matchMedia("(max-width:680px)"), say = $("favoBtn").querySelector(".t"); let asked = false;
  links.forEach(a => { a.title = a.textContent; });
  const mark = () => { asked = false; const end = root.scrollHeight - innerHeight; root.style.setProperty("--read", end > 0 ? Math.min(1, scrollY / end).toFixed(4) : 0); let k = 0; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .4) k = i; }); if (end - scrollY < 2) k = parts.length - 1; links.forEach((a, i) => { if (i === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    // on a phone the bar has only some parts: the button of the Favo says the name of the others
    const out = phone.matches && !links[k].matches(".foot"), name = out ? links[k].textContent : "Go to"; $("favoBtn").classList.toggle("here", out); if (say.textContent !== name) say.textContent = name; };
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(mark); } }; addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); mark();
}

/* the Favo: Ctrl+K or its button. [part, name, what it has, column, line, and the place on a phone] */
{
  const HIVE = [["inicio", "Home", "What Hub is", 0, 0, 0, 0], ["como", "How it works", "From request to GPU", 1, 0, 1, 0], ["desktop", "Desktop", "In your folder", 2, 0, 2, 0], ["web", "Web", "The panel", 3, 0, .5, 1], ["celular", "Phone", "From anywhere", -.5, 1, 1.5, 1], ["terminal", "Terminal", "By keyboard", .5, 1, 0, 2], ["instalar", "Install", "Start here", 1.5, 1, 1, 2], ["code", "Hub Code", "Agent in the terminal", 2.5, 1, 2, 2], ["ferramentas", "Tools", "What the agent does", 3.5, 1, .5, 3], ["mais", "Beyond chat", "Images, video, voice", 0, 2, 1.5, 3], ["qual", "Which to use", "The five side by side", 1, 2, 0, 4], ["api", "API", "In your programs", 2, 2, 1, 4], ["limites", "Privacy", "What leaves the PC", 3, 2, 2, 4]];
  const box = $("favo"), hive = $("hive"), phone = matchMedia("(max-width:680px)"), icon = id => $("nav").querySelector(`[href="#${id}"] use`).getAttribute("href");
  hive.innerHTML = HIVE.map(([id, name, say, x, y, px, py]) => `<a class="cell${id === "instalar" ? " core" : ""}" href="#${id}" style="--x:${x};--y:${y};--px:${px};--py:${py};--d:${Math.hypot(1.5 - x, 1 - y).toFixed(2)}"><svg class="ico" aria-hidden="true"><use href="${icon(id)}"/></svg><b>${name}</b><small>${say}</small></a>`).join("");
  const cells = [...hive.children], open = () => { box.showModal(); cells[6].focus(); };
  $("favoBtn").onclick = open; $("favoShut").onclick = () => box.close(); hive.onclick = e => { if (e.target.closest("a")) box.close(); }; box.onclick = e => { if (e.target === box) box.close(); };
  addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") { e.preventDefault(); if (box.open) box.close(); else open(); } });
  // an arrow goes to the nearest cell on that side
  box.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], at = cells.indexOf(document.activeElement); if (!d || at < 0) return; e.preventDefault(); const spot = i => phone.matches ? HIVE[i].slice(5) : HIVE[i].slice(3, 5), [x, y] = spot(at); let best = -1, far = 1e9; cells.forEach((c, i) => { const [a, b] = spot(i), along = (a - x) * d[0] + (b - y) * d[1], off = Math.abs((a - x) * d[1]) + Math.abs((b - y) * d[0]); if (along > 0 && along + off * 2 < far) { far = along + off * 2; best = i; } }); if (best >= 0) cells[best].focus(); };
}
/* the other language opens at the same part */
for (const a of document.querySelectorAll("a.lang")) a.addEventListener("click", () => { const at = $("nav").querySelector("[aria-current]"); a.hash = at && scrollY > 40 ? at.hash : ""; });

/* the map: it fills while the stage is yellow, as a model that loads, and then follows the recorded use of the experts */
{
  const c = $("map"), g = c.getContext("2d"), [COLS, ROWS, maps] = MAPA, sets = maps.map(m => [...m].map(x => x / 9)); let now = sets[0].slice(), to = 0, seen = true, w = 0, h = 0, fill = calm ? 1 : 0, last = 0, next = 0;
  const size = () => { const k = Math.min(2, devicePixelRatio || 1), b = c.getBoundingClientRect(); w = b.width; h = b.height; c.width = w * k; c.height = h * k; g.setTransform(k, 0, 0, k, 0, 0); draw(); };
  function draw() {
    g.clearRect(0, 0, w, h); /* whole cells only, and as large as the 24 lines allow */ const fit = Math.max(w / (COLS + .5) / 1.74, h / (ROWS * 1.5 + .5)), cols = Math.max(1, Math.min(COLS, Math.floor(w / fit / 1.74 - .5))), r = w / (cols + .5) / 1.74, dx = r * 1.74, dy = r * 1.5, rows = Math.min(ROWS, Math.floor((h - r * .5) / dy)); g.fillStyle = "#04120a";
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const v = now[y * COLS + x], on = fill >= 1 || (x + (y % 3) * .7) / cols < fill, s = r * (on ? .2 + .8 * Math.sqrt(v) : .16), cx = x * dx + (y % 2) * dx / 2 + r, cy = y * dy + r;
      g.globalAlpha = on ? .3 + .7 * v : .28; g.beginPath(); for (let a = 0; a < 6; a++) { const t = Math.PI / 3 * a + Math.PI / 6; g[a ? "lineTo" : "moveTo"](cx + s * Math.cos(t), cy + s * Math.sin(t)); } g.fill();
    } g.globalAlpha = 1;
  }
  const ready = () => { fill = 1; root.dataset.hub = "ready"; $("state").textContent = "Ready"; };
  function step(t) {
    const d = Math.min(60, t - last || 16); last = t; if (seen && !document.hidden) {
      if (fill < 1) { fill += d / 1700; if (fill >= 1) ready(); } else { if (t > next) { next = t + 1500; to = (to + 1) % sets.length; } const e = 1 - Math.exp(-d / 260); for (let i = 0; i < now.length; i++) now[i] += (sets[to][i] - now[i]) * e; } draw(); }
    requestAnimationFrame(step);
  }
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(c); new ResizeObserver(size).observe(c);
  if (!calm) { root.dataset.hub = "busy"; $("state").textContent = "Loading"; requestAnimationFrame(step); }
}

/* what "auto" does with each request: the rules of choose(), in hub.py. The reading is green when the model is already loaded, yellow when it has to load */
{
  const ASKS = [["Fix this script", "qwen4", "qwen4-balanced", "The request looks like code, and this is the model chosen for code."], ["Explain what DNS is", "qwen4", "qwen4", "It is already on the GPU and it will do. No time spent on a switch."], ["What is in this photo?", "qwen4-balanced", "qwen4", "The model on the GPU does not read images. The default one does."], ["Summarize this book", "muse", "qwen4", "The text does not fit in the 128K tokens of the model on the GPU. In the default one, it does."]], out = $("choice").querySelectorAll("dd");
  $("asks").innerHTML = ASKS.map(([t], i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join("");
  $("asks").onclick = e => { const b = e.target.closest("button"); if (!b) return; const all = [...$("asks").children]; for (const x of all) x.setAttribute("aria-pressed", x === b); ASKS[all.indexOf(b)].slice(1).forEach((t, i) => { out[i].textContent = t; }); const swap = out[0].textContent !== out[1].textContent; $("choice").dataset.swap = swap; out[3].textContent = swap ? "Yes" : "No"; };
}

/* a recording plays only while it is on the screen, and only if the person did not stop it */
function player(box, video) {
  const b = box.querySelector(".pause"); let wants = !calm, seen = false;
  const go = () => { b.textContent = wants ? "Pause" : "Play"; box.classList.toggle("on", wants); if (wants && seen) video.play().catch(() => {}); else video.pause(); };
  b.onclick = () => { wants = !wants; go(); }; new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }, { threshold: .25 }).observe(box); go();
  return { go, play() { wants = true; go(); } };
}
const boxes = [...document.querySelectorAll("[data-player]")].map(b => player(b, b.querySelector("video")));

/* the four moments of the task */
{
  const v = document.querySelector("#desktop video"), STEPS = [[0, "Ask"], [3.4, "It reads the project"], [6.7, "You decide"], [11.9, "Done, and you can undo it"]];
  $("steps").innerHTML = STEPS.map(([t, s]) => `<li><button type="button" data-t="${t}">${s}</button></li>`).join(""); const all = [...$("steps").querySelectorAll("button")]; let frame = 0;
  const mark = () => { const t = v.currentTime, end = v.duration || 15.5; all.forEach((b, i) => { const a = STEPS[i][0], z = STEPS[i + 1]?.[0] ?? end; b.style.setProperty("--at", Math.max(0, Math.min(1, (t - a) / (z - a)))); if (t >= a && t < z) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); cancelAnimationFrame(frame); if (!v.paused) frame = requestAnimationFrame(mark); };
  v.onplay = v.onseeked = mark; $("steps").onclick = e => { const b = e.target.closest("button"); if (!b) return; const jump = () => { v.currentTime = +b.dataset.t + .05; }; if (v.readyState) jump(); else { v.addEventListener("loadedmetadata", jump, { once: true }); v.load(); } if (!calm) boxes[0].play(); };
}

/* the themes of the panel */
{
  const THEMES = [["sinal", "Signal"], ["colmeia", "Honeycomb"], ["nucleo", "Core"], ["galaxia", "Galaxy"], ["cerebro", "Brain"], ["impresso", "Print"]], v = $("theme");
  $("themes").innerHTML = THEMES.map(([k, n], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}"><img src="img/web-${k}.webp" width="1200" height="750" loading="lazy" alt="">${n}</button>`).join("");
  $("themes").onclick = e => { const b = e.target.closest("button"); if (!b) return; for (const x of $("themes").children) x.setAttribute("aria-pressed", x === b); v.poster = `img/web-${b.dataset.k}.webp`; v.src = `video/web-${b.dataset.k}.mp4`; boxes[1].go(); };
}

/* a terminal: the lines that changed, at the moment they changed */
function terminal(T, pre, chapters, pause, names, still) {
  const rows = Array.from({ length: T.h }, () => pre.appendChild(document.createElement("div"))); let at = 0, i = 0, wants = !calm, seen = false, last = 0;
  // the 104 columns fill the frame with whatever fixed-width font there is; on a phone they keep a readable size and scroll
  const fit = () => { const one = document.createElement("span"); one.textContent = "0".repeat(100); one.style.cssText = "position:absolute;visibility:hidden;font-size:100px"; pre.append(one); const k = one.getBoundingClientRect().width / 1e4; one.remove(); pre.style.fontSize = Math.max(8.5, pre.clientWidth / T.w / k) + "px"; };
  const line = runs => runs.map(([t, f, b, bold]) => { const s = document.createElement("span"); s.textContent = t; s.style.cssText = `color:#${T.colors[f]};background:#${T.colors[b]};width:${[...t].length}ch${bold ? ";font-weight:600" : ""}`; return s; });
  function seek(t) { if (t < at) { i = 0; } at = t; const now = {}; while (i < T.frames.length && T.frames[i][0] <= t) Object.assign(now, T.frames[i++][1]); for (const y in now) rows[y].replaceChildren(...line(now[y])); let k = 0; T.marks.forEach((m, n) => { if (t >= m[0]) k = n; }); [...chapters.children].forEach((b, n) => { if ((b.getAttribute("aria-pressed") === "true") !== (n === k)) b.setAttribute("aria-pressed", n === k); }); }
  chapters.innerHTML = T.marks.map((m, n) => `<button type="button" data-t="${m[0]}" aria-pressed="${!n}">${names[n]}</button>`).join("");
  const run = t => { const d = Math.min(200, t - last); last = t; if (wants && seen && !document.hidden) seek(at + d >= T.len ? 0 : at + d); if (wants && seen) requestAnimationFrame(run); }, go = () => { pause.textContent = wants ? "Pause" : "Play"; pre.parentNode.classList.toggle("on", wants); if (wants && seen) requestAnimationFrame(t => { last = t; run(t); }); };
  chapters.onclick = e => { const b = e.target.closest("button"); if (b) seek(+b.dataset.t + (wants ? 0 : 2500)); }; pause.onclick = () => { wants = !wants; go(); };
  new IntersectionObserver(e => { const was = seen; seen = e[0].isIntersecting; if (seen !== was) go(); }, { threshold: .2 }).observe(pre); seek(calm ? still : 400); go(); new ResizeObserver(fit).observe(pre);
}
terminal(TERMINAL, $("term"), $("chapters"), $("termPause"), ["Dashboard", "Timeline", "Chat", "Totals"], 4000);
terminal(CODIGO, $("codeTerm"), $("codeChapters"), $("codePause"), ["The request", "The change", "The test passes", "The themes"], 13000);

/* the tools of each program: how many there are, and how many of them ask */
{
  const WHERE = [["", "All"], ["a", "Hub Agente"], ["c", "Hub Code"], ["m", "Phone"]], rows = [...$("tools").rows];
  $("where").innerHTML = WHERE.map(([k, n], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${n}<span>${rows.filter(r => r.dataset.in.includes(k)).length}</span></button>`).join("");
  $("where").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    for (const x of $("where").children) x.setAttribute("aria-pressed", x === b);
    for (const r of rows) r.hidden = !r.dataset.in.includes(b.dataset.k);
    for (const d of $("tally").children) d.lastElementChild.textContent = rows.filter(r => !r.hidden && r.dataset.ask === d.dataset.ask).length;
  };
}

document.addEventListener("click", async e => { const b = e.target.closest("[data-copy]"); if (!b) return; const code = b.previousElementSibling; try { await navigator.clipboard.writeText(code.textContent); b.textContent = "Copied"; $("live").textContent = "Command copied"; } catch { getSelection().selectAllChildren(code); b.textContent = "Ctrl+C"; } setTimeout(() => { b.textContent = "Copy"; $("live").textContent = ""; }, 1800); });
