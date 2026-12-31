// The page about the project: the map at the top, the recordings, and the two terminals, which are text replayed from gravado.js and gravado-code.js
const $ = id => document.getElementById(id), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* the map: it fills while the band is yellow, as a model that loads, and then follows the recorded use of the experts */
{
  const c = $("map"), g = c.getContext("2d"), hero = $("inicio"), [COLS, ROWS, maps] = MAPA, sets = maps.map(m => [...m].map(x => x / 9)); let now = sets[0].slice(), to = 0, seen = true, w = 0, h = 0, fill = calm ? 1 : 0, last = 0, next = 0;
  const size = () => { const k = Math.min(2, devicePixelRatio || 1), b = c.getBoundingClientRect(); w = b.width; h = b.height; c.width = w * k; c.height = h * k; g.setTransform(k, 0, 0, k, 0, 0); draw(); };
  function draw() {
    g.clearRect(0, 0, w, h); const r = Math.max(6, w / COLS / 1.62), dx = r * 1.74, dy = r * 1.5, cols = Math.ceil(w / dx) + 1, rows = Math.floor(h / dy); g.fillStyle = "#04120a";
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const v = now[(y % ROWS) * COLS + x % COLS], on = fill >= 1 || (x + (y % 3) * .7) / cols < fill, s = r * (on ? .2 + .8 * Math.sqrt(v) : .16), cx = x * dx + (y % 2) * dx / 2 + r, cy = y * dy + r;
      g.globalAlpha = on ? .3 + .7 * v : .28; g.beginPath(); for (let a = 0; a < 6; a++) { const t = Math.PI / 3 * a + Math.PI / 6; g[a ? "lineTo" : "moveTo"](cx + s * Math.cos(t), cy + s * Math.sin(t)); } g.fill();
    } g.globalAlpha = 1;
  }
  const ready = () => { fill = 1; hero.dataset.state = "ready"; $("state").textContent = "Pronto"; };
  function step(t) {
    const d = Math.min(60, t - last || 16); last = t; if (seen && !document.hidden) {
      if (fill < 1) { fill += d / 1700; if (fill >= 1) ready(); } else { if (t > next) { next = t + 1500; to = (to + 1) % sets.length; } const e = 1 - Math.exp(-d / 260); for (let i = 0; i < now.length; i++) now[i] += (sets[to][i] - now[i]) * e; } draw(); }
    requestAnimationFrame(step);
  }
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(c); new ResizeObserver(size).observe(c);
  if (!calm) { hero.dataset.state = "busy"; $("state").textContent = "Carregando"; requestAnimationFrame(step); }
}

/* a recording plays only while it is on the screen, and only if the person did not stop it */
function player(box, video) {
  const b = box.querySelector(".pause"); let wants = !calm, seen = false;
  const go = () => { b.textContent = wants ? "Pausar" : "Reproduzir"; if (wants && seen) video.play().catch(() => {}); else video.pause(); };
  b.onclick = () => { wants = !wants; go(); }; new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }, { threshold: .25 }).observe(box); go();
  return { go, play() { wants = true; go(); } };
}
const boxes = [...document.querySelectorAll("[data-player]")].map(b => player(b, b.querySelector("video")));

/* the four moments of the task */
{
  const v = document.querySelector("#desktop video"), STEPS = [[0, "Peça"], [3.7, "Ele lê o projeto"], [7.1, "Você decide"], [12.1, "Pronto, e dá para desfazer"]];
  $("steps").innerHTML = STEPS.map(([t, s]) => `<li><button type="button" data-t="${t}">${s}</button></li>`).join(""); const all = [...$("steps").querySelectorAll("button")];
  const mark = () => { const t = v.currentTime, end = v.duration || 15.5; all.forEach((b, i) => { const a = STEPS[i][0], z = STEPS[i + 1]?.[0] ?? end; b.style.setProperty("--at", Math.max(0, Math.min(1, (t - a) / (z - a)))); if (t >= a && t < z) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); if (!v.paused) requestAnimationFrame(mark); };
  v.onplay = v.onseeked = mark; $("steps").onclick = e => { const b = e.target.closest("button"); if (!b) return; const jump = () => { v.currentTime = +b.dataset.t + .05; }; if (v.readyState) jump(); else { v.addEventListener("loadedmetadata", jump, { once: true }); v.load(); } if (!calm) boxes[0].play(); };
}

/* the themes of the panel */
{
  const THEMES = [["sinal", "Sinal"], ["colmeia", "Colmeia"], ["nucleo", "Núcleo"], ["galaxia", "Galáxia"], ["cerebro", "Cérebro"], ["impresso", "Impresso"]], v = $("theme");
  $("themes").innerHTML = THEMES.map(([k, n], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${n}</button>`).join("");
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
  const run = t => { const d = Math.min(200, t - last); last = t; if (wants && seen && !document.hidden) seek(at + d >= T.len ? 0 : at + d); if (wants && seen) requestAnimationFrame(run); }, go = () => { pause.textContent = wants ? "Pausar" : "Reproduzir"; if (wants && seen) requestAnimationFrame(t => { last = t; run(t); }); };
  chapters.onclick = e => { const b = e.target.closest("button"); if (b) seek(+b.dataset.t + (wants ? 0 : 2500)); }; pause.onclick = () => { wants = !wants; go(); };
  new IntersectionObserver(e => { const was = seen; seen = e[0].isIntersecting; if (seen !== was) go(); }, { threshold: .2 }).observe(pre); seek(calm ? still : 400); go(); new ResizeObserver(fit).observe(pre);
}
terminal(TERMINAL, $("term"), $("chapters"), $("termPause"), ["Painel", "Linha do tempo", "Conversa", "Totais"], 4000);
terminal(CODIGO, $("codeTerm"), $("codeChapters"), $("codePause"), ["O pedido", "A mudança", "O teste passa", "Os temas"], 13000);

/* what "auto" does with each request: the rules of choose(), in hub.py */
{
  const ASKS = [["Corrija este script", "qwen4", "qwen4-balanced", "O pedido parece código, e este é o modelo escolhido para código."], ["Explique o que é DNS", "qwen4", "qwen4", "Já está na placa e serve. Não gasta tempo com uma troca."], ["O que há nesta foto?", "qwen4-balanced", "qwen4", "O modelo na placa não lê imagens. O padrão lê."], ["Resuma este livro", "muse", "qwen4", "O texto não cabe nos 128 mil tokens do modelo na placa. No padrão, cabe."]], out = $("choice").querySelectorAll("dd");
  $("asks").innerHTML = ASKS.map(([t], i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join("");
  $("asks").onclick = e => { const b = e.target.closest("button"); if (!b) return; const all = [...$("asks").children]; for (const x of all) x.setAttribute("aria-pressed", x === b); ASKS[all.indexOf(b)].slice(1).forEach((t, i) => { out[i].textContent = t; }); };
}

/* the tools of each program */
{
  const WHERE = [["", "Todas"], ["a", "Hub Agente"], ["c", "Hub Code"], ["m", "Celular"]];
  $("where").innerHTML = WHERE.map(([k, n], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${n}</button>`).join("");
  $("where").onclick = e => { const b = e.target.closest("button"); if (!b) return; for (const x of $("where").children) x.setAttribute("aria-pressed", x === b); for (const r of $("tools").rows) r.hidden = !r.dataset.in.includes(b.dataset.k); };
}

document.addEventListener("click", async e => { const b = e.target.closest("[data-copy]"); if (!b) return; const code = b.previousElementSibling; try { await navigator.clipboard.writeText(code.textContent); b.textContent = "Copiado"; $("live").textContent = "Comando copiado"; } catch { getSelection().selectAllChildren(code); b.textContent = "Ctrl+C"; } setTimeout(() => { b.textContent = "Copiar"; $("live").textContent = ""; }, 1800); });
