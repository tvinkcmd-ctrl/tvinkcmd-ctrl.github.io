const S = window.SITE, view = document.getElementById("view");
const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const date = d => new Date(d + "T12:00").toLocaleDateString("ru-RU", {day:"numeric", month:"long", year:"numeric"});
const bird = `<svg class="bird" viewBox="150 200 990 850" aria-hidden="true">
<path class="wing" fill="#9d57fb" d="M348 215C520 290 640 345 710 385Q790 432 840 510L720 605Z"/>
<path fill="#fa3c8c" d="M165 501C380 535 560 568 720 605L890 465Q940 423 993 423C1040 423 1060 458 1125 468C1070 480 1030 510 1010 570C985 650 980 715 920 765C880 800 820 825 760 852L370 1040L692 691L160 826L470 655Z"/></svg>`;
const newsList = list => list.map(n => `<a class="row" href="#${esc(n.program)}"><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p><time>${date(n.date)}</time></a>`).join("") || `<p class="lead">Новостей пока нет.</p>`;

function home() {
  return `<section class="stage"><canvas id="swarm" aria-label="Ласточка Useless Solutions"></canvas>
  <div class="word"><h1>useless<br><b>solutions</b></h1><p class="lead">Less routine. More possibilities.</p></div></section>
  <div class="giants">${S.programs.map(p => `<a class="giant" href="#${esc(p.id)}"><h2>${esc(p.name)}</h2><p>${esc(p.lead)}</p></a>`).join("")}</div>
  <h2>Последние новости</h2>${newsList(S.news.slice(0, 3))}`;
}
function program(p) {
  const news = S.news.filter(n => n.program === p.id);
  return `<section style="padding-top:72px"><h1>${esc(p.title)}</h1><p class="lead">${esc(p.lead)}</p>
  ${p.download ? `<a class="btn" href="${esc(p.download)}">Скачать для Windows</a>` : ""}
  <p class="ver" id="ver">${p.version ? "Версия " + esc(p.version) : ""}</p>
  ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
  <div class="facts">${(p.facts || []).map(f => `<div><strong>${esc(f[0])}</strong><span>${esc(f[1])}</span></div>`).join("")}</div></section>
  <div class="shots">${(p.screenshots || []).map(s => `<img src="${esc(s)}" alt="${esc(p.title)}" loading="lazy">`).join("")}</div>
  <h2>Возможности</h2>${(p.features || []).map(f => `<div class="row"><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join("")}
  ${news.length ? `<h2>Новости</h2>${newsList(news)}` : ""}<div id="log"></div>`;
}
async function loadLog(p) {
  try {
    const r = await fetch(p.changelog);
    if (!r.ok) return;
    const parts = (await r.text()).split(/^## /m).slice(1, 6);
    if (location.hash !== "#" + p.id || !parts.length) return;
    document.getElementById("ver").textContent = "Версия " + parts[0].split("\n")[0];
    document.getElementById("log").innerHTML = "<h2>История версий</h2>" + parts.map((s, i) => {
      const [head, ...body] = s.split("\n");
      return `<details ${i ? "" : "open"}><summary>${esc(head)}</summary><p class="log">${esc(body.join("\n").replace(/\*\*/g, "").trim())}</p></details>`;
    }).join("");
  } catch {}
}
function render() {
  const id = location.hash.slice(1) || "home";
  const p = S.programs.find(x => x.id === id);
  const tabs = [["home", "Главная"], ...S.programs.map(x => [x.id, x.name]), ["news", "Новости"]];
  document.getElementById("nav").innerHTML = tabs.map(([k, n]) => `<a href="#${esc(k)}" ${k === id ? 'aria-current="page"' : ""}>${esc(n)}</a>`).join("");
  view.innerHTML = p ? program(p) : id === "news" ? `<h1 style="margin:72px 0 48px">Новости</h1>${newsList(S.news)}` : home();
  view.style.animation = "none"; view.offsetWidth; view.style.animation = "";
  scrollTo(0, 0);
  if (p && p.changelog) loadLog(p);
  startBird();
}
if (S.discord) document.getElementById("social").innerHTML = `<a href="${esc(S.discord)}">Discord</a>`;
addEventListener("hashchange", render);
render();
