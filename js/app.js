const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = (sel) => document.querySelector(sel);

// Rotas: "" = início, "todos", "ofertas" ou o id de uma categoria.
const ROTAS_EXTRAS = {
  todos:   { nome: "Todos os produtos", icone: "🏷️", descricao: "Todo o nosso catálogo de pesca." },
  ofertas: { nome: "Ofertas",           icone: "🔥", descricao: "Produtos com desconto por tempo limitado." },
  "mais-vendidos": { nome: "Mais vendidos", icone: "🏆", descricao: "Os produtos que os pescadores mais levam." },
  novidades:       { nome: "Novidades",     icone: "✨", descricao: "Acabaram de chegar na loja." },
};

const marca = (id) => MARCAS.find((m) => m.id === id);
// Rotas de marca: "#marca-shimano", "#marca-daiwa"...
const marcaDaRota = (rota) => rota.startsWith("marca-") ? marca(rota.slice(6)) : null;
const maisVendidos = () => [...PRODUTOS].sort((a, b) => (b.vendidos || 0) - (a.vendidos || 0));
const novidades = () => PRODUTOS.filter((p) => p.novo);


// Ícones de traço (SVG) das categorias, usados na faixa de categorias e no menu.
const ICONES = {
  carretilhas: '<ellipse cx="12" cy="13" rx="7.5" ry="5.5"/><circle cx="12" cy="13" r="2.2"/><path d="M4.5 13H2.5M17 8.5l2.5-3.5h2"/>',
  molinetes: '<circle cx="10" cy="10" r="5.5"/><circle cx="10" cy="10" r="1.8"/><path d="M10 15.5V19M5.5 21h9M15.5 10H20l1.5 2.5"/>',
  varas: '<path d="M3 21 20 4"/><path d="M20 4v10a2.5 2.5 0 1 1-2.5 2.5"/><circle cx="6.5" cy="17.5" r="2"/>',
  linhas: '<ellipse cx="12" cy="5" rx="6.5" ry="2"/><ellipse cx="12" cy="19" rx="6.5" ry="2"/><path d="M5.5 5v14M18.5 5v14M8.5 9.5h7M8.5 12.5h7M8.5 15.5h7"/>',
  iscas: '<path d="M2.5 12c3.5-5 10.5-6 14.5-1.5L21.5 7v10L17 13.5C13 18 6 17 2.5 12z"/><circle cx="7.5" cy="11" r="1"/><path d="M8 15.5v3M12 16v2.5"/>',
  acessorios: '<path d="M8 3l3.2 8M16 3l-3.2 8M11.2 11 8.5 21M12.8 11l2.7 10"/><circle cx="12" cy="11" r="1.6"/>',
  anzois: '<circle cx="14.5" cy="3.8" r="1.6"/><path d="M14.5 5.4V15a4.5 4.5 0 0 1-9 0v-2.5l2.5 2.5"/>',
  bolsas: '<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7M5 13h14M10 13v2.5h4V13"/>',
  boias: '<circle cx="12" cy="13" r="5.5"/><path d="M6.5 13h11M12 2.5v5M12 18.5v3"/>',
  estojos: '<rect x="3" y="6" width="18" height="13" rx="1.5"/><path d="M3 11h18M9 6v5M15 6v5M10 15h4"/>',
  oculos: '<circle cx="7" cy="14" r="3.6"/><circle cx="17" cy="14" r="3.6"/><path d="M10.6 14h2.8M3.4 13.5 2 8.5M20.6 13.5 22 8.5"/>',
  "snaps-giradores": '<circle cx="12" cy="4.5" r="2.2"/><path d="M12 6.7v1.8M10.2 8.5h3.6v4h-3.6zM12 12.5v2a3.5 3.5 0 1 1-3.5 3.5"/>',
  vestimentas: '<path d="M8.5 3 3 6l2 4.5 3-1.2V21h8V9.3l3 1.2L21 6l-5.5-3c-.8 1.8-2.2 2.5-3.5 2.5S9.3 4.8 8.5 3z"/>',
  ofertas: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  inicio: '<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  "mais-vendidos": '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>',
  novidades: '<path d="M12 3l2.2 5.6L20 9.5l-4.5 4 1.3 6L12 16.6 7.2 19.5l1.3-6-4.5-4 5.8-.9z"/>',
  todos: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
};
const icone = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[id] || ICONES.todos}</svg>`;

const estado = {
  rota: "",
  busca: "",
  ordem: "relevancia",
  carrinho: JSON.parse(localStorage.getItem("carrinho") || "{}"), // { idProduto: quantidade }
};

const categoria = (id) => CATEGORIAS.find((c) => c.id === id);

// ---------- Cards de produto ----------
function cardProduto(p, { mostrarNovo = true } = {}) {
  const cat = categoria(p.categoria);
  const desconto = p.precoAntigo ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0;
  const imagem = p.imagem
    ? `<img src="${p.imagem}" alt="${p.nome}" loading="lazy">`
    : `<span class="icone-produto">${cat.icone}</span>`;
  return `
    <article class="card">
      <div class="card-imagem">
        ${desconto ? `<span class="selo">-${desconto}%</span>` : ""}
        ${p.novo && mostrarNovo ? `<span class="selo-novo">Novo</span>` : ""}
        ${imagem}
      </div>
      <div class="card-corpo">
        <span class="card-categoria">${cat.nome}${p.marca ? ` · ${marca(p.marca).nome}` : ""}</span>
        <h3>${p.nome}</h3>
        <p class="card-detalhe">${p.detalhe}</p>
        <div class="card-preco">
          ${p.precoAntigo ? `<s>${moeda(p.precoAntigo)}</s>` : ""}
          <strong>${moeda(p.preco)}</strong>
          <small>ou 10x de ${moeda(p.preco / 10)}</small>
        </div>
        <button class="btn-primario" data-adicionar="${p.id}">Adicionar ao carrinho</button>
      </div>
    </article>`;
}

// ---------- Tela inicial ----------
const qtdTexto = (n) => n ? `${n} produto${n === 1 ? "" : "s"} →` : "Em breve →";

function renderInicio() {
  $("#trilho").innerHTML = BANNERS.map((b) => `
    <a class="slide" href="${b.link}">
      ${b.imagem ? `<span class="slide-foto" style="background-image: url('${b.imagem}')"></span>` : ""}
      <div class="slide-texto">
        <span class="slide-selo">${b.selo}</span>
        <h2>${b.titulo}</h2>
        <p>${b.texto}</p>
        <span class="slide-botao">Ver produtos</span>
      </div>
    </a>`).join("");
  $("#pontos").innerHTML = BANNERS.map((_, i) =>
    `<button data-slide="${i}" aria-label="Banner ${i + 1}"></button>`).join("");

  $("#categorias").innerHTML = CATEGORIAS.map((c) => `
    <a class="tralha-item" href="#${c.id}" title="${qtdTexto(PRODUTOS.filter((p) => p.categoria === c.id).length).replace(" →", "")}">
      <span class="tralha-foto">
        ${c.imagem ? `<img src="${c.imagem}" alt="">` : `<span class="categoria-icone">${c.icone}</span>`}
      </span>
      <span class="tralha-nome">${c.nome}</span>
    </a>`).join("");

  $("#trilho-vendidos").innerHTML = maisVendidos().slice(0, 10).map((p) => cardProduto(p, { mostrarNovo: false })).join("");
  $("#trilho-novidades").innerHTML = novidades().map((p) => cardProduto(p)).join("");

  $("#nav-categorias").innerHTML = [...CATEGORIAS, { id: "ofertas", nome: "Ofertas" }].map((c) => `
    <li><a href="#${c.id}" data-nav="${c.id}">${icone(c.id)}${c.nome}</a></li>`).join("");

  $("#marcas").innerHTML = MARCAS.map((m) => `
    <a class="marca${m.preencher ? " marca-cheia" : ""}" href="#marca-${m.id}" title="Ver produtos ${m.nome}">
      ${m.logo ? `<img src="${m.logo}" alt="${m.nome}">` : `<strong>${m.nome}</strong>`}
    </a>`).join("");
}

// Carrossel: rolagem com snap, pontos sincronizados e troca automática.
const trilho = $("#trilho");
let slideAtual = 0;

function irParaSlide(i) {
  const slide = trilho.children[i];
  if (!slide) return;
  trilho.scrollTo({ left: slide.offsetLeft - (trilho.clientWidth - slide.clientWidth) / 2, behavior: "smooth" });
}

function atualizarPontos() {
  const centro = trilho.scrollLeft + trilho.clientWidth / 2;
  let maisPerto = 0, menorDist = Infinity;
  [...trilho.children].forEach((s, i) => {
    const dist = Math.abs(s.offsetLeft + s.clientWidth / 2 - centro);
    if (dist < menorDist) { menorDist = dist; maisPerto = i; }
  });
  slideAtual = maisPerto;
  [...$("#pontos").children].forEach((p, i) => p.classList.toggle("ativo", i === slideAtual));
}

let autoplay;
function iniciarAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(() => {
    if (!$("#tela-inicio").hidden) irParaSlide((slideAtual + 1) % BANNERS.length);
  }, 5000);
}

// ---------- Listagem ----------
function ordenar(lista) {
  const ordens = {
    menor: (a, b) => a.preco - b.preco,
    maior: (a, b) => b.preco - a.preco,
    nome:  (a, b) => a.nome.localeCompare(b.nome, "pt-BR"),
  };
  return ordens[estado.ordem] ? [...lista].sort(ordens[estado.ordem]) : lista;
}

function renderLista() {
  const termo = estado.busca.trim().toLowerCase();
  let lista, titulo, descricao;

  if (termo) {
    lista = PRODUTOS.filter((p) =>
      p.nome.toLowerCase().includes(termo) || p.detalhe.toLowerCase().includes(termo) ||
      (p.marca && marca(p.marca).nome.toLowerCase().includes(termo)) ||
      categoria(p.categoria).nome.toLowerCase().includes(termo));
    titulo = `Resultados para "${estado.busca.trim()}"`;
    descricao = "";
  } else {
    const m = marcaDaRota(estado.rota);
    const info = m
      ? { nome: m.nome, icone: "", descricao: `Todos os produtos ${m.nome} da loja.` }
      : categoria(estado.rota) || ROTAS_EXTRAS[estado.rota];
    lista = m                                ? PRODUTOS.filter((p) => p.marca === m.id)
          : estado.rota === "todos"          ? PRODUTOS
          : estado.rota === "ofertas"        ? PRODUTOS.filter((p) => p.precoAntigo)
          : estado.rota === "mais-vendidos"  ? maisVendidos()
          : estado.rota === "novidades"      ? novidades()
          : PRODUTOS.filter((p) => p.categoria === estado.rota);
    titulo = info.nome;
    descricao = info.descricao;
  }

  lista = ordenar(lista);
  $("#titulo-lista").textContent = titulo;
  $("#descricao-lista").textContent = descricao;
  $("#qtd-produtos").textContent = `${lista.length} produto${lista.length === 1 ? "" : "s"}`;
  $("#grade-lista").innerHTML = lista.length
    ? lista.map((p) => cardProduto(p)).join("")
    : `<p class="vazio">Nenhum produto encontrado.</p>`;
}

function render() {
  const mostrarInicio = !estado.rota && !estado.busca.trim();
  $("#tela-inicio").hidden = !mostrarInicio;
  $("#tela-lista").hidden = mostrarInicio;
  if (!mostrarInicio) renderLista();
  renderMenu();
}

// ---------- Menu lateral ----------
function renderMenu() {
  const itens = [
    { id: "", nome: "Início" },
    ...CATEGORIAS,
    { id: "mais-vendidos", ...ROTAS_EXTRAS["mais-vendidos"] },
    { id: "novidades", ...ROTAS_EXTRAS.novidades },
    { id: "ofertas", ...ROTAS_EXTRAS.ofertas },
    { id: "todos", ...ROTAS_EXTRAS.todos },
  ];
  $("#menu-lista").innerHTML = itens.map((c) => `
    <li><a href="#${c.id}" class="${c.id === estado.rota ? "ativo" : ""}">
      <span>${icone(c.id || "inicio")}</span> ${c.nome}
    </a></li>`).join("");
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("ativo", a.dataset.nav === estado.rota));
}

function lerRota() {
  const id = location.hash.slice(1);
  estado.rota = categoria(id) || ROTAS_EXTRAS[id] || marcaDaRota(id) ? id : "";
}

// ---------- Gavetas (menu e carrinho) ----------
function abrirGaveta(el) {
  fecharGavetas();
  el.classList.add("aberta");
  el.setAttribute("aria-hidden", "false");
  $("#sombra").classList.add("visivel");
}

function fecharGavetas() {
  document.querySelectorAll(".gaveta").forEach((g) => {
    g.classList.remove("aberta");
    g.setAttribute("aria-hidden", "true");
  });
  $("#sombra").classList.remove("visivel");
}

// ---------- Carrinho ----------
function alterarQtd(id, delta) {
  const nova = (estado.carrinho[id] || 0) + delta;
  if (nova <= 0) delete estado.carrinho[id];
  else estado.carrinho[id] = nova;
  localStorage.setItem("carrinho", JSON.stringify(estado.carrinho));
  renderCarrinho();
}

function renderCarrinho() {
  const itens = Object.entries(estado.carrinho)
    .map(([id, qtd]) => ({ produto: PRODUTOS.find((p) => p.id === Number(id)), qtd }))
    .filter((i) => i.produto);

  $("#contador-carrinho").textContent = itens.reduce((s, i) => s + i.qtd, 0);
  $("#total-carrinho").textContent = moeda(itens.reduce((s, i) => s + i.qtd * i.produto.preco, 0));
  $("#itens-carrinho").innerHTML = itens.length
    ? itens.map(({ produto: p, qtd }) => `
        <li class="item">
          <div>
            <strong>${p.nome}</strong>
            <span>${moeda(p.preco)}</span>
          </div>
          <div class="qtd">
            <button data-qtd="${p.id}" data-delta="-1" aria-label="Diminuir">−</button>
            <span>${qtd}</span>
            <button data-qtd="${p.id}" data-delta="1" aria-label="Aumentar">+</button>
          </div>
        </li>`).join("")
    : `<li class="vazio">Seu carrinho está vazio.</li>`;
}

// ---------- CEP ----------
function renderCep() {
  const cep = localStorage.getItem("cep");
  $("#cep-texto").textContent = cep ? `Entregar no CEP ${cep}` : "Informe seu CEP";
}

$("#cep").addEventListener("click", () => {
  const valor = prompt("Digite seu CEP:", localStorage.getItem("cep") || "");
  if (valor === null) return;
  const digitos = valor.replace(/\D/g, "");
  if (digitos.length !== 8) return alert("CEP inválido. Use 8 números.");
  localStorage.setItem("cep", `${digitos.slice(0, 5)}-${digitos.slice(5)}`);
  renderCep();
});

// ---------- Eventos ----------
window.addEventListener("hashchange", () => {
  lerRota();
  estado.busca = "";
  $("#busca").value = "";
  fecharGavetas();
  render();
  window.scrollTo({ top: 0 });
});

$("#busca").addEventListener("input", (e) => { estado.busca = e.target.value; render(); });
$("#ordenar").addEventListener("change", (e) => { estado.ordem = e.target.value; renderLista(); });

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-adicionar]");
  if (add) {
    alterarQtd(add.dataset.adicionar, 1);
    add.textContent = "Adicionado ✓";
    setTimeout(() => (add.textContent = "Adicionar ao carrinho"), 1200);
    return;
  }
  const qtd = e.target.closest("[data-qtd]");
  if (qtd) return alterarQtd(qtd.dataset.qtd, Number(qtd.dataset.delta));

  const seta = e.target.closest("[data-rolar]");
  if (seta) {
    const vitrine = seta.parentElement.querySelector(".rolavel");
    vitrine.scrollBy({ left: Number(seta.dataset.rolar) * vitrine.clientWidth * 0.9, behavior: "smooth" });
    return;
  }

  const ponto = e.target.closest("[data-slide]");
  if (ponto) { irParaSlide(Number(ponto.dataset.slide)); iniciarAutoplay(); return; }

  if (e.target.closest("[data-fechar]") || e.target.id === "sombra") fecharGavetas();
});

$("#abrir-menu").addEventListener("click", () => abrirGaveta($("#menu")));
$("#conta").addEventListener("click", () => alert("Área do cliente em breve. 🎣"));
$("#abrir-carrinho").addEventListener("click", () => abrirGaveta($("#carrinho")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharGavetas(); });

trilho.addEventListener("scroll", () => requestAnimationFrame(atualizarPontos), { passive: true });

// Vitrines (mais vendidos / novidades): esconde a seta quando chega na ponta.
function atualizarSetas(vitrine) {
  const caixa = vitrine.parentElement;
  const fim = vitrine.scrollWidth - vitrine.clientWidth - 2;
  caixa.querySelector(".anterior").disabled = vitrine.scrollLeft <= 2;
  caixa.querySelector(".proxima").disabled = vitrine.scrollLeft >= fim;
}
document.querySelectorAll(".rolavel").forEach((v) => {
  v.addEventListener("scroll", () => requestAnimationFrame(() => atualizarSetas(v)), { passive: true });
  window.addEventListener("resize", () => atualizarSetas(v));
});
trilho.addEventListener("pointerdown", iniciarAutoplay);

$("#finalizar").addEventListener("click", () => {
  if (!Object.keys(estado.carrinho).length) return alert("Seu carrinho está vazio.");
  alert("Pedido recebido! Em breve entraremos em contato. 🎣");
  estado.carrinho = {};
  localStorage.setItem("carrinho", "{}");
  renderCarrinho();
  fecharGavetas();
});

// ---------- Início ----------
lerRota();
renderInicio();
render();
renderCarrinho();
renderCep();
atualizarPontos();
iniciarAutoplay();
document.querySelectorAll(".rolavel").forEach(atualizarSetas);
// Ao voltar para o início, a vitrine estava escondida: recalcula as setas.
window.addEventListener("hashchange", () => document.querySelectorAll(".rolavel").forEach(atualizarSetas));
