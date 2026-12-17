// Ласточка из частиц
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wing = new Path2D("M348 215C520 290 640 345 710 385Q790 432 840 510L720 605Z");
  const body = new Path2D("M165 501C380 535 560 568 720 605L890 465Q940 423 993 423C1040 423 1060 458 1125 468C1070 480 1030 510 1010 570C985 650 980 715 920 765C880 800 820 825 760 852L370 1040L692 691L160 826L470 655Z");
  let raf, mouse = {x: -999, y: -999}, burst = false;
  addEventListener("pointermove", e => mouse = {x: e.clientX, y: e.clientY});
  addEventListener("pointerdown", e => { mouse = {x: e.clientX, y: e.clientY}; burst = true; });
  addEventListener("pointerup", e => { if (e.pointerType === "touch") mouse = {x: -999, y: -999}; });
  // мягкий свет за курсором и кнопка, которая тянется к нему
  addEventListener("pointermove", e => {
    document.body.style.setProperty("--mx", e.clientX + "px");
    document.body.style.setProperty("--my", e.clientY + "px");
    const b = document.querySelector(".btn");
    if (!b || calm) return;
    const r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
    b.style.translate = Math.hypot(dx, dy) < 140 ? `${dx * .18}px ${dy * .25}px` : "";
  });
  window.startBird = () => {
    cancelAnimationFrame(raf);
    const c = document.getElementById("swarm");
    if (!c) return;
    const x = c.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    let W, H, dots = [];
    const build = () => {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      const k = Math.min(W / 1060, H / 900) * (W > 720 ? .9 : 1);
      const ox = (W > 720 ? W * .68 : W / 2) - 645 * k, oy = (W > 720 ? H * .48 : H * .3) - 625 * k;
      const test = document.createElement("canvas").getContext("2d");
      const count = W > 720 ? 4200 : 1800;
      dots = [];
      while (dots.length < count) {
        const px = 160 + Math.random() * 970, py = 215 + Math.random() * 830;
        const color = test.isPointInPath(body, px, py) ? "#fa3c8c" : test.isPointInPath(wing, px, py) ? "#9d57fb" : null;
        if (!color) continue;
        const tx = ox + px * k, ty = oy + py * k;
        dots.push({tx, ty, color, x: calm ? tx : Math.random() * W, y: calm ? ty : Math.random() * H, vx: 0, vy: 0,
          r: Math.random() * 1.3 + .7, p: Math.random() * 6.28, far: (Math.random() - .5) * 2});
      }
    };
    const draw = t => {
      if (!c.isConnected) return;
      const box = c.getBoundingClientRect(), out = Math.max(0, -box.top / H);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      x.globalAlpha = Math.max(0, 1 - out * 1.2);
      for (const d of dots) {
        if (!calm) {
          const gx = d.tx + Math.sin(t / 900 + d.p) * 1.5 + d.far * out * W * .5;
          const gy = d.ty + Math.sin(t / 700 + d.tx / 120) * 7 - out * H * .4 * Math.abs(d.far);
          const dx = d.x - (mouse.x - box.left), dy = d.y - (mouse.y - box.top), q = dx * dx + dy * dy;
          if (burst && q < 60000) { const f = 18 / (Math.sqrt(q) + 8); d.vx += dx * f; d.vy += dy * f; }
          if (q < 9000) { const f = (9000 - q) / 9000 / (Math.sqrt(q) || 1) * 5; d.vx += dx * f; d.vy += dy * f; }
          d.vx = (d.vx + (gx - d.x) * .018) * .86; d.vy = (d.vy + (gy - d.y) * .018) * .86;
          d.x += d.vx; d.y += d.vy;
        }
        x.fillStyle = d.color; x.fillRect(d.x, d.y, d.r * 1.5, d.r * 1.5);
      }
      burst = false;
      if (!calm) raf = requestAnimationFrame(draw);
    };
    build(); raf = requestAnimationFrame(draw);
    onresize = () => window.startBird();
  };
})();
