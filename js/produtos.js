// Catálogo da loja. Para adicionar um produto, basta incluir um objeto na lista.
// "imagem" é opcional: se vazio, o card mostra o ícone da categoria.
// Fotos: Wikimedia Commons — autores e licenças em img/creditos.json e creditos.html.

// Banners do carrossel da tela inicial. "link" aponta para uma categoria (#id).
const BANNERS = [
  { selo: "Temporada aberta", titulo: "Semana do Tucunaré", texto: "Iscas de superfície com até 25% OFF", icone: "🐟", link: "#iscas", imagem: "img/fotos/b-tucunare.jpg",       cores: ["#0f3d2e", "#1f6f63"] },
  { selo: "Novidades",        titulo: "Molinetes",          texto: "A partir de R$ 149,90",               icone: "🌀", link: "#molinetes", imagem: "img/fotos/b-molinete.jpg",   cores: ["#123a4a", "#2f7f86"] },
  { selo: "Ofertas",          titulo: "Retire na loja",     texto: "Compre pelo site e busque sem pagar frete", icone: "🏪", link: "#ofertas", imagem: "img/fotos/b-por-do-sol.jpg",     cores: ["#8a3a1c", "#c4552d"] },
  { selo: "Mais vendidas",    titulo: "Linhas Multi 8X",    texto: "Mais resistência, menos diâmetro",    icone: "🧵", link: "#linhas", imagem: "img/fotos/b-linha.jpg",      cores: ["#3d3a2a", "#7a6a3a"] },
  { selo: "Precisão",         titulo: "Carretilhas",        texto: "Perfil baixo em até 10x sem juros",   icone: "⚙️", link: "#carretilhas", imagem: "img/fotos/b-carretilha.jpg", cores: ["#1c2b33", "#3e5a66"] },
];

const CATEGORIAS = [
  { id: "carretilhas", nome: "Carretilhas", icone: "⚙️", imagem: "img/categorias/carretilhas.png", descricao: "Carretilhas de perfil baixo e redondas para arremessos precisos." },
  { id: "molinetes",   nome: "Molinetes",   icone: "🌀", imagem: "img/categorias/molinetes.png", descricao: "Molinetes leves e resistentes para todos os tipos de pesca." },
  { id: "varas",       nome: "Varas",       icone: "🎣", imagem: "img/categorias/varas.png", descricao: "Varas de carbono e fibra para pesca de barranco, embarcada e de praia." },
  { id: "linhas",      nome: "Linhas",      icone: "🧵", imagem: "img/categorias/linhas.png", descricao: "Linhas monofilamento, multifilamento e fluorcarbono." },
  { id: "iscas",       nome: "Iscas",       icone: "🐟", imagem: "img/categorias/iscas.png", descricao: "Iscas artificiais de superfície, meia-água e fundo." },
  { id: "acessorios",  nome: "Acessórios",  icone: "🧰", imagem: "img/categorias/acessorios.png", descricao: "Alicates, puçás e tudo que faltar na sua tralha." },
  { id: "anzois",           nome: "Anzóis",              icone: "🪝", imagem: "img/categorias/anzois.png",           descricao: "Anzóis de todos os tamanhos para isca natural e artificial." },
  { id: "bolsas",           nome: "Bolsas",              icone: "🎒", imagem: "img/categorias/bolsas.png",           descricao: "Bolsas e mochilas para levar a tralha com organização." },
  { id: "boias",            nome: "Boias",               icone: "🔴", imagem: "img/categorias/boias.png",            descricao: "Boias para pesca de superfície e meia-água." },
  { id: "estojos",          nome: "Estojos",             icone: "🗃️", imagem: "img/categorias/estojos.png",          descricao: "Estojos e caixas para guardar iscas, anzóis e miudezas." },
  { id: "oculos",           nome: "Óculos",              icone: "🕶️", imagem: "img/categorias/oculos.png",           descricao: "Óculos polarizados para enxergar o peixe e proteger a vista." },
  { id: "snaps-giradores",  nome: "Snaps e Giradores",   icone: "🔗", imagem: "img/categorias/snaps-giradores.png",  descricao: "Snaps e giradores para trocar de isca rápido e evitar torção na linha." },
  { id: "vestimentas",      nome: "Vestimentas",         icone: "👕", imagem: "img/categorias/vestimentas.png",      descricao: "Camisas com proteção UV, bonés e roupas para o dia de pesca." },
];

// Marcas da seção "Escolha por marca". "logo" é opcional: coloque o arquivo em img/marcas/
// (ex.: logo: "img/marcas/shimano.png"); sem logo, aparece o nome da marca.
// "preencher: true" é para logos com fundo colorido: a imagem ocupa o quadro inteiro.
const MARCAS = [
  { id: "shimano",    nome: "Shimano",       logo: "img/marcas/shimano.png", preencher: true },
  { id: "daiwa",      nome: "Daiwa",         logo: "img/marcas/daiwa.png" },
  { id: "penn",       nome: "Penn",          logo: "img/marcas/penn.png" },
  { id: "abu-garcia", nome: "Abu Garcia",    logo: "img/marcas/abu-garcia.png" },
  { id: "rapala",     nome: "Rapala",        logo: "img/marcas/rapala.svg" },
  { id: "marine",     nome: "Marine Sports", logo: "img/marcas/marine.png", preencher: true },
  { id: "maruri",     nome: "Maruri",        logo: "img/marcas/maruri.png", preencher: true },
];

// Em cada produto: "marca" é o id de uma marca acima, "vendidos" ordena a seção
// "Mais vendidos" e "novo: true" coloca o produto em "Novidades".
const PRODUTOS = [
  // Carretilhas
  { id: 1,  categoria: "carretilhas", nome: "Carretilha Perfil Baixo Pro 10000", preco: 389.90, precoAntigo: 449.90, detalhe: "Drag 8 kg · 7 rolamentos · Direita", marca: "shimano", vendidos: 210, imagem: "img/fotos/p01.jpg" },
  { id: 2,  categoria: "carretilhas", nome: "Carretilha Redonda Brava 400",     preco: 529.00, detalhe: "Drag 12 kg · 5 rolamentos · Esquerda", marca: "shimano", vendidos: 95, imagem: "img/fotos/p02.jpg" },
  { id: 3,  categoria: "carretilhas", nome: "Carretilha Speed 7.2:1",           preco: 279.90, detalhe: "Drag 6 kg · Recolhimento 7.2:1", marca: "abu-garcia", vendidos: 180, imagem: "img/fotos/p03.jpg" },
  { id: 4,  categoria: "carretilhas", nome: "Carretilha Light Finesse",         preco: 649.00, detalhe: "Ultraleve 165 g · Freio magnético", marca: "daiwa", vendidos: 40, novo: true, imagem: "img/fotos/p04.jpg" },

  // Molinetes
  { id: 5,  categoria: "molinetes", nome: "Molinete Spin 3000",        preco: 189.90, detalhe: "Drag 7 kg · 6 rolamentos", marca: "shimano", vendidos: 320, imagem: "img/fotos/p05.jpg" },
  { id: 6,  categoria: "molinetes", nome: "Molinete Ocean 6000",       preco: 459.00, precoAntigo: 519.00, detalhe: "Drag 15 kg · Corpo em alumínio", marca: "penn", vendidos: 88, imagem: "img/fotos/p06.jpg" },
  { id: 7,  categoria: "molinetes", nome: "Molinete Ultralight 1000",  preco: 149.90, detalhe: "Ideal para pesca leve · 4 rolamentos", marca: "daiwa", vendidos: 150, novo: true, imagem: "img/fotos/p07.jpg" },
  { id: 8,  categoria: "molinetes", nome: "Molinete Hunter 4000",      preco: 299.00, detalhe: "Drag 9 kg · Carretel raso", marca: "marine", vendidos: 130, imagem: "img/fotos/p08.jpg" },

  // Varas
  { id: 9,  categoria: "varas", nome: "Vara Carbono 1,68 m 10–20 lb", preco: 249.90, detalhe: "Para carretilha · Inteiriça", marca: "marine", vendidos: 175, imagem: "img/fotos/p09.jpg" },
  { id: 10, categoria: "varas", nome: "Vara Telescópica 3,60 m",       preco: 129.90, detalhe: "Fibra de vidro · Pesca de barranco", marca: "marine", vendidos: 260, imagem: "img/fotos/p10.jpg" },
  { id: 11, categoria: "varas", nome: "Vara de Praia 4,20 m",          preco: 319.00, precoAntigo: 359.00, detalhe: "3 partes · Lança até 150 g", marca: "penn", vendidos: 70, imagem: "img/fotos/p11.jpg" },
  { id: 12, categoria: "varas", nome: "Vara Molinete 1,80 m 8–17 lb",  preco: 199.90, detalhe: "2 partes · Carbono IM8", marca: "shimano", vendidos: 60, novo: true, imagem: "img/fotos/p12.jpg" },

  // Linhas
  { id: 13, categoria: "linhas", nome: "Linha Multifilamento 8X 0,23 mm", preco: 89.90,  detalhe: "150 m · 30 lb · Verde", marca: "daiwa", vendidos: 410, imagem: "img/fotos/p13.jpg" },
  { id: 14, categoria: "linhas", nome: "Linha Monofilamento 0,40 mm",     preco: 34.90,  detalhe: "300 m · Transparente", marca: "marine", vendidos: 380, imagem: "img/fotos/p14.jpg" },
  { id: 15, categoria: "linhas", nome: "Fluorcarbono Leader 0,50 mm",     preco: 69.90,  detalhe: "50 m · Invisível na água", marca: "shimano", vendidos: 140, novo: true, imagem: "img/fotos/p15.jpg" },
  { id: 16, categoria: "linhas", nome: "Linha Multifilamento 4X 0,18 mm", preco: 59.90,  precoAntigo: 74.90, detalhe: "100 m · 20 lb · Amarela", marca: "penn", vendidos: 290, imagem: "img/fotos/p13.jpg" },

  // Iscas
  { id: 17, categoria: "iscas", nome: "Isca Zara de Superfície 11 cm", preco: 39.90, detalhe: "Ação zigue-zague · 14 g", marca: "marine", vendidos: 450, imagem: "img/fotos/p17.jpg" },
  { id: 18, categoria: "iscas", nome: "Isca Meia-Água Minnow 9 cm",    preco: 44.90, detalhe: "Profundidade 1,5 m · 10 g", marca: "rapala", vendidos: 230, novo: true, imagem: "img/fotos/p18.jpg" },
  { id: 19, categoria: "iscas", nome: "Kit Shad de Silicone (10 un.)",  preco: 29.90, precoAntigo: 39.90, detalhe: "7 cm · Cores sortidas", marca: "marine", vendidos: 520, imagem: "img/fotos/p19.jpg" },
  { id: 20, categoria: "iscas", nome: "Jig Head 10 g (5 un.)",          preco: 24.90, detalhe: "Anzol 3/0 · Cabeça redonda", marca: "marine", vendidos: 340, imagem: "img/fotos/p20.jpg" },
  { id: 21, categoria: "iscas", nome: "Isca Popper 8 cm",               preco: 36.90, detalhe: "Superfície · Barulhenta", marca: "rapala", vendidos: 200, novo: true, imagem: "img/fotos/p21.jpg" },

  // Acessórios
  { id: 22, categoria: "acessorios", nome: "Alicate de Contenção",          preco: 79.90,  detalhe: "Com balança até 20 kg", marca: "marine", vendidos: 160, imagem: "img/fotos/p22.jpg" },
  { id: 23, categoria: "estojos",    nome: "Caixa de Pesca 3 Bandejas",     preco: 119.90, detalhe: "Organizadora · 42 cm", marca: "shimano", vendidos: 110, imagem: "img/fotos/p23.jpg" },
  { id: 24, categoria: "anzois",     nome: "Kit Anzóis Variados (100 un.)", preco: 19.90,  detalhe: "Tamanhos 1 a 10", marca: "marine", vendidos: 610, imagem: "img/fotos/p24.jpg" },
  { id: 25, categoria: "snaps-giradores", nome: "Snap com Girador (20 un.)",     preco: 14.90,  detalhe: "Aço inox · Nº 4", marca: "marine", vendidos: 480, imagem: "img/fotos/p25.jpg" },
  { id: 26, categoria: "acessorios", nome: "Puçá Dobrável",                 preco: 89.00,  precoAntigo: 109.00, detalhe: "Cabo telescópico 1,5 m", marca: "daiwa", vendidos: 90, novo: true, imagem: "img/fotos/p26.jpg" },
];
