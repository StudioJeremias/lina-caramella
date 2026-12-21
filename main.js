const WA = "5562982727195";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
$$("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lim = (v) => Math.min(1, Math.max(0, v));

/* horário (Google), sempre no fuso de Goiânia */
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const H = [[8, 12], [11, 19], [8, 19], [8, 19], [8, 19], [8, 19], [8, 19]];
const agora = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
const hoje = agora.getDay(), hora = agora.getHours() + agora.getMinutes() / 60;
$(".horas tbody").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<tr${d === hoje ? ' class="hoje"' : ""}><td>${DIAS[d]}</td><td>${H[d][0]}h às ${H[d][1]}h</td></tr>`).join("");
const am = (hoje + 1) % 7;
const estado = hora < H[hoje][0] ? `Hoje abre às ${H[hoje][0]}h` : hora < H[hoje][1] ? `Aberto agora, até as ${H[hoje][1]}h` : `Fechado agora. Amanhã abre às ${H[am][0]}h`;
$$("[data-aberto]").forEach((e) => (e.textContent = estado));

/* frase acende palavra por palavra */
const fr = $(".frase p");
fr.innerHTML = fr.textContent.split(" ").map((p) => `<span>${p}</span>`).join(" ");
const pal = $$("span", fr);

/* um dia na Lina: o coração percorre o arco da logo */
const dia = $(".dia"), cenas = $$(".cena"), ics = $$(".ic"), sol = $("#sol");
let atual = -1;
function rola() {
  const vh = innerHeight;
  $(".topo").classList.toggle("on", scrollY > vh * 0.75);
  if (!calmo) { const r = fr.getBoundingClientRect(), p = lim((vh * 0.85 - r.top) / (vh * 0.35 + r.height)); pal.forEach((s, i) => s.style.setProperty("--v", lim(p * pal.length * 1.15 - i))); }
  const d = dia.getBoundingClientRect(), p = lim(-d.top / (d.height - vh)), c = Math.min(2, Math.floor(p * 3));
  // parado no meio de cada cena, anda entre elas
  const q = 0.12 + p * 0.76, a = Math.PI * (1 - q);
  sol.setAttribute("transform", `translate(${350 + 280 * Math.cos(a)} ${392 - 280 * Math.sin(a)})`);
  dia.style.setProperty("--p", q); dia.style.setProperty("--ver", 1);
  if (c !== atual) { atual = c; dia.dataset.c = c; cenas.forEach((e, i) => e.classList.toggle("on", i === c)); ics.forEach((e, i) => e.classList.toggle("on", i === c)); }
}
let ped = false;
const pede = () => { if (!ped) { ped = true; requestAnimationFrame(() => { ped = false; rola(); }); } };
addEventListener("scroll", pede, { passive: true }); addEventListener("resize", pede); rola();

/* bolo de festa: [nome, descrição, massa, recheio 1, recheio 2, cobertura, enfeite, frutas no recheio] */
const S = [
  ["Dois Amores", "Massa de cacau 50%, brigadeiro branco e brigadeiro preto, coberto com chocolate cremoso.", "#6B3A28", "#F8E9D0", "#2E1510", "#3D1D15", "", 0],
  ["Morango com Ninho", "Massa de baunilha, recheio de Ninho com morango e cobertura de brigadeiro de Ninho.", "#EDC988", "#FFF6E4", "#FFF6E4", "#FFF9EC", "morango", 1],
  ["Bombom de morango", "Massa de cacau, brigadeiro de Ninho e brigadeiro com morango, coberto com brigadeiro belga e morangos.", "#6B3A28", "#FFF3DF", "#E88C8F", "#3D1D15", "morango", 1],
  ["Red velvet", "Massa vermelha aveludada, creme com cream cheese e geleia natural de frutas vermelhas.", "#A62B30", "#FFF6EA", "#7E1626", "#FFFaf2", "", 0],
  ["Naked de frutas vermelhas", "Massa de baunilha, creme de Ninho, geleia de frutas vermelhas e frutas frescas.", "#EDC988", "#FFF6E4", "#B3203A", "none", "morango", 1],
  ["Abacaxi com coco", "Abacaxi com coco e creme belga.", "#F1D49A", "#FBE08A", "#FFF6E4", "#FFFaf0", "abacaxi", 0],
  ["Nozes", "Bolo festivo de nozes.", "#C99A62", "#F3DDB8", "#F3DDB8", "#F1DDBB", "nozes", 0],
  ["Kit Kat", "Bolo Dois Amores revestido de Kit Kat preto.", "#6B3A28", "#F8E9D0", "#2E1510", "none", "kitkat", 0],
];
const K = [["Kit 1", "Bolo de 1 kg e 24 docinhos", "R$ 195"], ["Kit 2", "Bolo de 1,5 kg e 36 docinhos", "R$ 290"], ["Kit 3", "Bolo de 2 kg e 60 docinhos", "R$ 420"], ["Só o bolo", "O tamanho você combina com a Lina", ""]];
$("#sabores").innerHTML = S.map((s, i) => `<label><input type="radio" name="sabor" value="${i}"${i === 1 ? " checked" : ""}><span>${s[0]}</span></label>`).join("");
$("#kits").innerHTML = K.map((k, i) => `<label><input type="radio" name="kit" value="${i}"${i ? "" : " checked"}><span><b>${k[0]}</b>${k[1]}${k[2] ? `<i>${k[2]}</i>` : ""}</span></label>`).join("");
const form = $(".festa__form"), bolo = $(".festa__bolo");
function pinta() {
  const s = S[form.sabor.value];
  [".massa", ".rec1", ".rec2"].forEach((c, i) => ($(c, bolo).style.fill = s[2 + i]));
  const cob = $(".cob", bolo); cob.style.opacity = s[5] === "none" ? 0 : 1; if (s[5] !== "none") cob.style.fill = s[5];
  $$(".top", bolo).forEach((t) => t.classList.toggle("on", !!s[6] && t.classList.contains("top-" + s[6])));
  $(".frutas", bolo).classList.toggle("on", !!s[7]);
  $(".festa__nome").textContent = s[0]; $(".festa__desc").textContent = s[1];
}
form.addEventListener("change", pinta); pinta();
const am1 = new Date(agora); am1.setDate(am1.getDate() + 1);
form.data.min = `${am1.getFullYear()}-${String(am1.getMonth() + 1).padStart(2, "0")}-${String(am1.getDate()).padStart(2, "0")}`;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const k = K[form.kit.value], dt = form.data.value.split("-").reverse().join("/"), n = form.nome.value.trim();
  open(wa([`Olá! ${n ? `Aqui é ${n}. ` : ""}Vim pelo site e quero encomendar um bolo de festa.`, "", `Sabor: ${S[form.sabor.value][0]}`, `Tamanho: ${k[0]}${k[2] ? ` (${k[1].toLowerCase()}, ${k[2]})` : ""}`, dt && `Data da festa: ${dt}`, "", "Pode confirmar para mim?"].filter((l) => l !== "" || true).filter((l) => l !== undefined && l !== false).join("\n").replace(/\n{3,}/g, "\n\n")), "_blank", "noopener");
});

/* cardápio (cardápio online da casa, dez/2026) */
const C = {
  "Croissants": ["croissant", ["Croissant da Lina", 39.9, "Mussarela, queijo do reino, queijo prato, gorgonzola, peito de peru e bacon crocante"], ["La Parma", 39.9, "Mussarela de búfala, rúcula, presunto Parma e antepasto de tomate-cereja"], ["Queijo brie e geleia de damasco", 39.9, "Geleia de fabricação própria"], ["Quatro queijos", 33, "Mussarela, queijo prato, Catupiry e gorgonzola"], ["Pistache com morango", 39.9], ["Nutella com morango", 39]],
  "Fatias": ["fatia", ["Dois Amores", 29.9, "Massa de cacau 50%, brigadeiro branco e brigadeiro preto"], ["Morango com Ninho", 29.9], ["Chocolate com pistache", 29.9, "Chocolate meio amargo com pistache"], ["Cheesecake de frutas vermelhas", 27], ["Red velvet", 30], ["Torta alemã", 26]],
  "Cafés": ["xicara", ["Café italiano", 16.9, "Expresso, leite e crema do leite"], ["Cappuccino brasileiro", 16.9, "Com cacau em pó e um toque de canela"], ["Cappuccino Supreme", 28, "Com casquinha de chocolate, sorvete e chantilly"], ["Latte macchiato com doce de leite", 21.9], ["Frapê com caramelo salgado", 26, "Expresso, sorvete de creme, chantilly e caramelo"], ["Chocolate quente cremoso", 22]],
  "Copo da felicidade": ["copo", ["Morango com Ninho duplo", 30, "Mousse de Ninho, morangos frescos, geleia e brigadeiro de Ninho"], ["Choconinho", 30, "Mousse de Ninho, brigadeiro de colher e pedaços de chocolate"], ["Kinder Bueno", 30, "Com creme de avelã feito na casa"], ["Maracujá com Laka", 30, "Chocolate branco, maracujá e mousse de Ninho"], ["Oreo com brownie", 30, "Brownie de chocolate em barra e cacau"]],
  "Docinhos": ["docinho", ["Bombom duplo de morango", 18, "Dois morangos inteiros com brigadeiro de Ninho"], ["Morango cravejado", 19.9, "Com chocolate branco e cristais de açúcar"], ["Coxinha de pistache com morango", 18], ["Brigadeiro belga", 4.5], ["Macaron", 12, "Pistache, Ninho com Nutella, brigadeiro, maracujá e limão"], ["Cento de docinhos", 300, "Brigadeiro, beijinho, Ninho com Nutella e amendoim"]],
  "Diet": ["docinho", ["Cheesecake zero de frutas vermelhas", 29], ["Surpresa de uva zero açúcar", 29, "Uva verde, brigadeiro branco e preto"], ["Sobremesa diet de chocolate", 29], ["Bombom duplo de morango diet", 28], ["Cappuccino brasileiro diet", 24.9]],
};
const abas = $(".card__abas"), lista = $(".card__lista");
abas.innerHTML = Object.entries(C).map(([n, v]) => `<button type="button" data-n="${n}"><svg aria-hidden="true"><use href="#${v[0]}"/></svg>${n}</button>`).join("");
function abre(n) {
  $$("button", abas).forEach((b) => b.setAttribute("aria-pressed", b.dataset.n === n));
  lista.innerHTML = `<ul>${C[n].slice(1).map(([t, p, d]) => `<li><span><strong>${t}</strong>${d ? `<small>${d}</small>` : ""}</span><b>${p.toFixed(2).replace(".", ",")}</b></li>`).join("")}</ul>`;
}
abas.onclick = (e) => { const b = e.target.closest("button"); if (b) abre(b.dataset.n); };
abre("Croissants");
