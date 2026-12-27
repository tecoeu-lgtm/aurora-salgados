/* ==========================================================================
   Aurora Salgados — salgados artesanais, lanches e combos | catálogo digital
   Vanilla JS, sem dependências. Edite CONFIG e PRODUCTS conforme o seu negócio.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CONFIGURAÇÃO RÁPIDA
     ------------------------------------------------------------------------ */
  var CONFIG = {
    brand: 'Aurora Salgados',
    // Número do WhatsApp no formato internacional (55 + DDD + número).
    // Este é um número de EXEMPLO — troque pelo seu!
    whatsapp: '5511999990000',
    // Frete grátis para todo o pedido a partir deste valor (em centavos).
    freeShippingFrom: 19900,          // centavos: R$ 199,00
    // Desconto por quantidade: a partir de 5 unidades do MESMO item, 10% off.
    bulkMin: 5,
    bulkPct: 10,
    bagKey: 'aurora-salgados-sacola-v1',
    stateKey: 'aurora-salgados-estado',
    scrollKey: 'aurora-salgados-scroll',
    refreshMs: 15000
  };

  var CATEGORIES = [
    { id: 'todos', label: 'Todos' },
    { id: 'quentes', label: 'Quentes' },
    { id: 'frios', label: 'Frios' },
    { id: 'doces', label: 'Doces' },
    { id: 'bebidas', label: 'Bebidas' },
    { id: 'combos', label: 'Combos' }
  ];

  // Chips de quantidade exibidos em cada card (o último tem o desconto de 5 un).
  var QTY_OPTIONS = [1, 3, 5];

  /* ------------------------------------------------------------------------
     2. PRODUTOS — 30 itens em 5 categorias
        Valores em centavos (790 = R$ 7,90). Preços de R$ 5,90 a R$ 16,90.
        badge: { text: 'Novo', tone: 'new' | 'hot' | 'sale' } (opcional)
        oldPrice: preço antigo riscado (opcional)
     ------------------------------------------------------------------------ */
  var PRODUCTS = [
    /* ---------- QUENTES (7) ---------- */
    {
      id: 'pastel-carne',
      name: 'Pastel de Carne',
      cat: 'quentes',
      desc: 'Massa fininha e crocante recheada com carne moída temperada, cebola e cheiro-verde.',
      specs: ['Frito na hora', 'Massa fininha'],
      price: 790, oldPrice: null,
      badge: { text: 'Mais pedido', tone: 'hot' },
      img: 'assets/produtos/pastel-carne.jpg',
      alt: 'Pastéis dourados e crocantes partidos ao meio, servidos com batatas fritas e molhos'
    },
    {
      id: 'pastel-frango',
      name: 'Pastel de Frango com Catupiry',
      cat: 'quentes',
      desc: 'Frango desfiado temperado com catupiry cremoso, envolvido na massa crocante de feira.',
      specs: ['Frango com catupiry', 'Massa crocante'],
      price: 790, oldPrice: null, badge: null,
      img: 'assets/produtos/pastel-frango.jpg',
      alt: 'Pastéis fritos dourados e crocantes servidos em prato branco'
    },
    {
      id: 'coxinha',
      name: 'Coxinha de Frango com Catupiry',
      cat: 'quentes',
      desc: 'Coxinha grandona de frango desfiado com catupiry, casquinha dourada e massa úmida por dentro.',
      specs: ['Frango com catupiry', 'Tamanho grande'],
      price: 890, oldPrice: 990,
      badge: { text: 'Queridinho', tone: 'hot' },
      img: 'assets/produtos/coxinha.jpg',
      alt: 'Coxinhas douradas e crocantes servidas sobre tábua rústica com guardanapo xadrez'
    },
    {
      id: 'risole-carne',
      name: 'Risole de Carne',
      cat: 'quentes',
      desc: 'Meia-lua crocante recheada com carne moída, azeitona e ovo cozido picadinho.',
      specs: ['Carne e azeitona', 'Massa crocante'],
      price: 790, oldPrice: null, badge: null,
      img: 'assets/produtos/risole-carne.jpg',
      alt: 'Risoles dourados assados em uma frigideira de ferro, ao lado de potinhos de molho'
    },
    {
      id: 'esfiha-de-carne',
      name: 'Esfiha de Carne',
      cat: 'quentes',
      desc: 'Esfiha aberta de massa macia com recheio de carne temperada com limão e especiarias.',
      specs: ['Assada no forno', 'Massa macia'],
      price: 690, oldPrice: null, badge: null,
      img: 'assets/produtos/esfiha-carne.jpg',
      alt: 'Esfihas abertas de carne assadas, douradas e organizadas em uma vitrine'
    },
    {
      id: 'pao-de-queijo',
      name: 'Pão de Queijo Mineiro',
      cat: 'quentes',
      desc: 'Pão de queijo assado, casquinha leve e miolo elástico com muito queijo canastra.',
      specs: ['Queijo canastra', 'Sem glúten'],
      price: 590, oldPrice: null, badge: null,
      img: 'assets/produtos/pao-de-queijo.jpg',
      alt: 'Pão de queijo mineiro dourado ao lado de queijo canastra em pedaços'
    },
    {
      id: 'kibe-frito',
      name: 'Kibe Frito Recheado',
      cat: 'quentes',
      desc: 'Kibe em formato de torpedo com massa de trigo e carne, recheado e frito na hora.',
      specs: ['Frito na hora', 'Recheio cremoso'],
      price: 890, oldPrice: null,
      badge: { text: 'Novo', tone: 'new' },
      img: 'assets/produtos/kibe-frito.jpg',
      alt: 'Kibes fritos em formato de torpedo servidos com salada, tomate e limão'
    },

    /* ---------- FRIOS (4) ---------- */
    {
      id: 'kibe-assado',
      name: 'Kibe Assado',
      cat: 'frios',
      desc: 'Assado no forno, suculento por dentro e dourado por fora, com toque de hortelã e nozes.',
      specs: ['Assado no forno', 'Porção individual'],
      price: 890, oldPrice: null, badge: null,
      img: 'assets/produtos/kibe-assado.jpg',
      alt: 'Kibes assados dourados e organizados em uma travessa de vidro'
    },
    {
      id: 'bolinho-de-queijo',
      name: 'Bolinho de Queijo',
      cat: 'frios',
      desc: 'Bolinho frito de queijo minas derretido, casquinha dourada e recheio bem cremoso.',
      specs: ['Queijo minas', 'Frito na hora'],
      price: 690, oldPrice: null, badge: null,
      img: 'assets/produtos/bolinho-de-queijo.jpg',
      alt: 'Bolinhos de queijo dourados servidos com salada de folhas, tomate e pepino'
    },
    {
      id: 'enroladinho-salsicha',
      name: 'Enroladinho de Salsicha',
      cat: 'frios',
      desc: 'Salsicha de qualidade enrolada em massa macia e assada até dourar — o clássico das festas.',
      specs: ['Assado', 'Massa macia'],
      price: 690, oldPrice: null, badge: null,
      img: 'assets/produtos/enroladinho-salsicha.jpg',
      alt: 'Enroladinhos de salsicha assados e dourados com gergelim por cima'
    },
    {
      id: 'panna-cotta',
      name: 'Panna Cotta com Frutas Vermelhas',
      cat: 'frios',
      desc: 'Sobremesa gelada de baunilha, cremosa e leve, coberta com calda de frutas vermelhas e frutas frescas.',
      specs: ['Servida bem gelada', 'Pote individual'],
      price: 1290, oldPrice: null, badge: null,
      img: 'assets/produtos/panna-cotta.jpg',
      alt: 'Panna cotta cremosa servida em pratinho com frutas vermelhas, creme e folhas de hortelã'
    },

    /* ---------- DOCES (5) ---------- */
    {
      id: 'sonho-brigadeiro',
      name: 'Sonho de Brigadeiro',
      cat: 'doces',
      desc: 'Sonho fofinho coberto com brigadeiro de chocolate meio amargo e granulado colorido.',
      specs: ['Recheio cremoso', 'Cobertura de brigadeiro'],
      price: 990, oldPrice: 1090,
      badge: { text: 'Queridinho', tone: 'hot' },
      img: 'assets/produtos/sonho-brigadeiro.jpg',
      alt: 'Pilha de sonhos cobertos com brigadeiro de chocolate e granulado colorido'
    },
    {
      id: 'mini-tortinha-frutas',
      name: 'Mini Tortinha de Frutas Vermelhas',
      cat: 'doces',
      desc: 'Mini tortinhas crocantes de massa doce com creme de confeiteiro e frutas vermelhas frescas.',
      specs: ['Frutas vermelhas frescas', 'Massa crocante'],
      price: 790, oldPrice: null, badge: null,
      img: 'assets/produtos/tortinha-frutas-vermelhas.jpg',
      alt: 'Mini tortinhas doces cobertas com morangos, framboesas e mirtilos frescos'
    },
    {
      id: 'pastel-de-banana',
      name: 'Pastel de Banana com Canela',
      cat: 'doces',
      desc: 'Banana em rodelas com açúcar, canela e uma pitada de cravo, na massa fininha e crocante.',
      specs: ['Banana e canela', 'Açúcar caramelizado'],
      price: 790, oldPrice: null, badge: null,
      img: 'assets/produtos/pastel-de-banana.jpg',
      alt: 'Pastel doce de banana frito e dourado, servido quentinho na frigideira'
    },
    {
      id: 'pastel-floresta',
      name: 'Pastel Floresta de Frutas Vermelhas',
      cat: 'doces',
      desc: 'Recheio cremoso de frutas vermelhas com pedacinhos de morango e framboesa, finalizado com açúcar.',
      specs: ['Frutas vermelhas', 'Recheio cremoso'],
      price: 990, oldPrice: null,
      badge: { text: 'Novo', tone: 'new' },
      img: 'assets/produtos/pastel-floresta.jpg',
      alt: 'Pastéis doces recheados com creme e mirtilos frescos, organizados em uma vitrine'
    },
    {
      id: 'bolo-red-velvet',
      name: 'Fatia de Bolo Red Velvet',
      cat: 'doces',
      desc: 'Fatia generosa de bolo red velvet fofinho, com camadas de cream cheese e calda de frutas vermelhas.',
      specs: ['Cream cheese', 'Fatia individual'],
      price: 1090, oldPrice: null, badge: null,
      img: 'assets/produtos/bolo-red-velvet.jpg',
      alt: 'Fatia de bolo red velvet com camadas de cream cheese, calda de frutas vermelhas e morango'
    },

    /* ---------- BEBIDAS (4) ---------- */
    {
      id: 'refrigerante-lata',
      name: 'Refrigerante Lata 350 ml',
      cat: 'bebidas',
      desc: 'Lata gelada de 350 ml — escolha entre cola, guaraná ou laranja na observação do pedido.',
      specs: ['350 ml', 'Gelado'],
      price: 690, oldPrice: null, badge: null,
      img: 'assets/produtos/refrigerante-lata.jpg',
      alt: 'Duas latas de refrigerante geladas em tons prateados e azulados'
    },
    {
      id: 'suco-laranja',
      name: 'Suco de Laranja Natural 400 ml',
      cat: 'bebidas',
      desc: 'Suco espremido na hora, sem açúcar e sem conservantes, servido gelado.',
      specs: ['400 ml', 'Sem açúcar'],
      price: 990, oldPrice: null, badge: null,
      img: 'assets/produtos/suco-laranja.jpg',
      alt: 'Copo de vidro com suco de laranja natural e rodelas de laranja'
    },
    {
      id: 'agua-gas',
      name: 'Água com Gás 310 ml',
      cat: 'bebidas',
      desc: 'Água mineral com gás, servida gelada para equilibrar os salgados.',
      specs: ['310 ml', 'Gelada'],
      price: 590, oldPrice: null, badge: null,
      img: 'assets/produtos/agua-gas.jpg',
      alt: 'Água mineral sendo servida em um copo de vidro sobre mesa de madeira'
    },
    {
      id: 'cafe-quente',
      name: 'Café Quente 120 ml',
      cat: 'bebidas',
      desc: 'Café coado na hora, forte e aromático, servido em xícara de 120 ml.',
      specs: ['120 ml', 'Coado na hora'],
      price: 590, oldPrice: null, badge: null,
      img: 'assets/produtos/cafe-quente.jpg',
      alt: 'Café quente coado na hora em um filtro de pano, com vapor saindo da xícara'
    },

    /* ---------- COMBOS (10) ---------- */
    {
      id: 'combo-coxinha-refri',
      name: 'Combo Coxinha + Refrigerante',
      cat: 'combos',
      desc: 'Coxinha de frango com catupiry e lata de refrigerante 350 ml, com desconto no combo.',
      specs: ['1 coxinha + 1 lata', 'Economize R$ 0,90'],
      price: 1490, oldPrice: 1580,
      badge: { text: 'Mais vendido', tone: 'hot' },
      img: 'assets/produtos/coxinha.jpg',
      alt: 'Coxinhas douradas servidas sobre tábua rústica (foto ilustrativa do combo)'
    },
    {
      id: 'combo-pastel-suco',
      name: 'Combo Pastel + Suco de Laranja',
      cat: 'combos',
      desc: 'Pastel de carne ou de frango com suco de laranja natural 400 ml, espremido na hora.',
      specs: ['1 pastel + 1 suco', 'Escolha o recheio'],
      price: 1590, oldPrice: null, badge: null,
      img: 'assets/produtos/pastel-frango.jpg',
      alt: 'Pastéis fritos dourados e crocantes servidos em prato branco (foto ilustrativa do combo)'
    },
    {
      id: 'combo-quentinhos',
      name: 'Combo Quentinhos (3 salgados)',
      cat: 'combos',
      desc: 'Pastel de carne, coxinha e risole de carne, fritos na hora e servidos com molho da casa.',
      specs: ['3 salgados quentes', 'Molho da casa'],
      price: 1690, oldPrice: null, badge: null,
      img: 'assets/produtos/pastel-carne.jpg',
      alt: 'Pastéis fritos dourados servidos com batatas fritas e molhos da casa (foto ilustrativa do combo)'
    },
    {
      id: 'combo-assados',
      name: 'Combo Assados da Casa',
      cat: 'combos',
      desc: 'Kibe assado, bolinho de queijo e pão de queijo, com molho de pimenta suave da casa.',
      specs: ['3 salgados assados', 'Molho da casa'],
      price: 1590, oldPrice: null, badge: null,
      img: 'assets/produtos/kibe-assado.jpg',
      alt: 'Kibes assados dourados organizados em uma travessa de vidro (foto ilustrativa do combo)'
    },
    {
      id: 'combo-doce',
      name: 'Combo Doce (Sonho + Pastel de Banana)',
      cat: 'combos',
      desc: 'Sonho de brigadeiro e pastel de banana com canela para adoçar o lanche.',
      specs: ['1 sonho + 1 pastel doce', 'Ideal para dividir'],
      price: 1590, oldPrice: null, badge: null,
      img: 'assets/produtos/sonho-brigadeiro.jpg',
      alt: 'Sonhos cobertos com brigadeiro de chocolate e granulado colorido (foto ilustrativa do combo)'
    },
    {
      id: 'combo-degustacao',
      name: 'Combo Degustação Aurora',
      cat: 'combos',
      desc: 'Seleção da casa com mini pastéis, croquetes, anéis e bolinhos fritos, servidos com molho de abacate.',
      specs: ['Mini salgados variados', 'Molho da casa'],
      price: 1690, oldPrice: null,
      badge: { text: 'Novo', tone: 'new' },
      img: 'assets/hero.jpg',
      alt: 'Prato negro com variedade de salgados fritos, empanadas e croquetes, com molho de abacate (foto ilustrativa do combo)'
    },
    {
      id: 'combo-lanche-tarde',
      name: 'Combo Lanche da Tarde',
      cat: 'combos',
      desc: 'Café quente 120 ml, pão de queijo mineiro e sonho de brigadeiro para a pausa da tarde.',
      specs: ['Café + pão de queijo + sonho', 'Das 15h às 18h'],
      price: 1590, oldPrice: null, badge: null,
      img: 'assets/produtos/cafe-quente.jpg',
      alt: 'Café quente sendo coado em filtro de pano, com vapor saindo da xícara (foto ilustrativa do combo)'
    },
    {
      id: 'combo-kibe-refri',
      name: 'Combo Kibe + Refrigerante',
      cat: 'combos',
      desc: 'Kibe assado no forno e lata de refrigerante 350 ml bem gelada.',
      specs: ['1 kibe + 1 lata', 'Economize R$ 1,90'],
      price: 1390, oldPrice: null, badge: null,
      img: 'assets/produtos/refrigerante-lata.jpg',
      alt: 'Duas latas de refrigerante geladas em tons prateados e azulados (foto ilustrativa do combo)'
    },
    {
      id: 'combo-esfiha-agua',
      name: 'Combo Esfiha + Água com Gás',
      cat: 'combos',
      desc: 'Esfiha de carne assada na hora e água com gás 310 ml para acompanhar.',
      specs: ['1 esfiha + 1 água', 'Leve e refrescante'],
      price: 1190, oldPrice: null, badge: null,
      img: 'assets/produtos/esfiha-carne.jpg',
      alt: 'Esfihas de carne assadas em uma vitrine (foto ilustrativa do combo)'
    },
    {
      id: 'combo-bolo-cafe',
      name: 'Combo Bolo Red Velvet + Café',
      cat: 'combos',
      desc: 'Fatia de bolo red velvet com cream cheese e café quente coado na hora, para a pausa da tarde.',
      specs: ['1 fatia + 1 café', 'Café coado na hora'],
      price: 1490, oldPrice: null, badge: null,
      img: 'assets/produtos/bolo-red-velvet.jpg',
      alt: 'Fatia de bolo red velvet com cream cheese e calda de frutas vermelhas (foto ilustrativa do combo)'
    }
  ];

  /* ------------------------------------------------------------------------
     3. ESTADO E UTILITÁRIOS
     ------------------------------------------------------------------------ */
  var state = { category: 'todos', query: '', sort: 'destaque' };
  var bag = [];                       // [{ id, qty }]
  var lastFocus = null;
  var toastTimer = null;
  var addedTimers = Object.create(null);

  var byId = Object.create(null);
  PRODUCTS.forEach(function (p, i) { p._order = i; byId[p.id] = p; });

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function norm(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  var brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  function money(cents) { return brl.format(cents / 100); }
  function moneyPlain(cents) { return money(cents).replace(/\u00a0/g, ' '); }

  function catLabel(id) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i].label;
    return id;
  }

  /* Preço por unidade com desconto progressivo a partir de CONFIG.bulkMin */
  function bulkUnitPrice(p) {
    return Math.round(p.price * (100 - CONFIG.bulkPct) / 100);
  }
  function unitPrice(p, qty) {
    return qty >= CONFIG.bulkMin ? bulkUnitPrice(p) : p.price;
  }
  function lineTotal(p, qty) {
    return unitPrice(p, qty) * qty;
  }
  function qtyWord(qty) {
    return qty + (qty === 1 ? ' unidade' : ' unidades');
  }

  function badgeFor(p) {
    if (p.badge && p.badge.text) return { text: p.badge.text, tone: p.badge.tone || 'new' };
    if (p.oldPrice && p.oldPrice > p.price) {
      return { text: '-' + Math.round((1 - p.price / p.oldPrice) * 100) + '%', tone: 'sale' };
    }
    return null;
  }

  function icon(name, extraClass) {
    return '<svg class="ico' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  function waLink(text) {
    return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text);
  }

  /* ------------------------------------------------------------------------
     4. PERSISTÊNCIA (localStorage / sessionStorage)
     ------------------------------------------------------------------------ */
  function loadBag() {
    try {
      var raw = localStorage.getItem(CONFIG.bagKey);
      if (!raw) return [];
      var data = JSON.parse(raw);
      if (!Array.isArray(data)) return [];
      var out = [];
      data.forEach(function (it) {
        var p = it && byId[it.id];
        if (!p) return;
        var qty = Math.max(1, Math.min(99, parseInt(it.qty, 10) || 0));
        if (!qty) return;
        var found = null;
        for (var i = 0; i < out.length; i++) {
          if (out[i].id === p.id) { found = out[i]; break; }
        }
        if (found) found.qty = Math.min(99, found.qty + qty);
        else out.push({ id: p.id, qty: qty });
      });
      return out;
    } catch (e) { return []; }
  }

  function saveBag() {
    try { localStorage.setItem(CONFIG.bagKey, JSON.stringify(bag)); } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     5. VITRINE: abas, busca, ordenação e cards
     ------------------------------------------------------------------------ */
  var els = {};

  function applyStateFromSession() {
    try {
      var raw = sessionStorage.getItem(CONFIG.stateKey);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && CATEGORIES.some(function (c) { return c.id === s.category; })) state.category = s.category;
        if (s && typeof s.query === 'string') state.query = s.query;
        if (s && ['destaque', 'menor', 'maior'].indexOf(s.sort) !== -1) state.sort = s.sort;
      }
    } catch (e) {}
  }

  function saveStateToSession() {
    try {
      sessionStorage.setItem(CONFIG.stateKey, JSON.stringify(state));
      sessionStorage.setItem(CONFIG.scrollKey, String(window.scrollY || window.pageYOffset || 0));
    } catch (e) {}
  }

  function renderTabs() {
    var counts = Object.create(null);
    counts.todos = PRODUCTS.length;
    PRODUCTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    els.tabs.innerHTML = CATEGORIES.map(function (c) {
      var active = c.id === state.category;
      return '<button type="button" class="tab-btn' + (active ? ' active' : '') + '" data-cat="' + c.id + '" aria-pressed="' + active + '">' +
        esc(c.label) + ' <span class="tab-n">' + (counts[c.id] || 0) + '</span></button>';
    }).join('');
  }

  function visibleProducts() {
    var q = norm(state.query).trim();
    var list = PRODUCTS.filter(function (p) {
      if (state.category !== 'todos' && p.cat !== state.category) return false;
      if (!q) return true;
      var hay = norm([p.name, p.desc, catLabel(p.cat), (p.specs || []).join(' '), p.badge ? p.badge.text : ''].join(' '));
      return q.split(/\s+/).every(function (term) { return hay.indexOf(term) !== -1; });
    });
    if (state.sort === 'menor') list.sort(function (a, b) { return a.price - b.price || a._order - b._order; });
    else if (state.sort === 'maior') list.sort(function (a, b) { return b.price - a.price || a._order - b._order; });
    else list.sort(function (a, b) { return a._order - b._order; });
    return list;
  }

  function addLabel(p, qty) {
    return 'Adicionar ' + qty + ' un · ' + moneyPlain(lineTotal(p, qty));
  }

  function addAriaLabel(p, qty) {
    return 'Adicionar ' + qtyWord(qty) + ' de ' + p.name + ' à sacola';
  }

  function cardHTML(p) {
    var badge = badgeFor(p);
    var out = [];
    out.push('<article class="card" data-id="' + p.id + '" data-qty="1">');
    out.push('  <div class="card-media">');
    if (badge) out.push('    <span class="card-badge card-badge--' + esc(badge.tone) + '">' + esc(badge.text) + '</span>');
    out.push('    <img src="' + esc(p.img) + '" alt="' + esc(p.alt) + '" width="800" height="1000" loading="lazy" decoding="async">');
    out.push('  </div>');
    out.push('  <div class="card-body">');
    out.push('    <span class="card-cat">' + esc(catLabel(p.cat)) + '</span>');
    out.push('    <h3 class="card-name">' + esc(p.name) + '</h3>');
    out.push('    <p class="card-desc">' + esc(p.desc) + '</p>');
    if (p.specs && p.specs.length) {
      out.push('    <div class="card-specs">' + p.specs.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>');
    }
    out.push('    <div class="price-row"><span class="price">' + money(p.price) + '</span><span class="price-unit">/un</span>' +
      (p.oldPrice && p.oldPrice > p.price ? '<span class="old-price" aria-label="Preço anterior">' + money(p.oldPrice) + '</span>' : '') + '</div>');
    out.push('    <p class="bulk-hint">' + icon('spark') + '<span><strong>' + CONFIG.bulkMin + ' un ou mais:</strong> ' +
      money(bulkUnitPrice(p)) + ' cada (-' + CONFIG.bulkPct + '%)</span></p>');
    out.push('    <div class="qty-chips" role="group" aria-label="Quantidade de ' + esc(p.name) + '">');
    QTY_OPTIONS.forEach(function (q) {
      var off = q >= CONFIG.bulkMin ? ' <span class="chip-off">-' + CONFIG.bulkPct + '%</span>' : '';
      out.push('      <button type="button" class="qty-chip" data-qty="' + q + '" aria-pressed="' + (q === 1 ? 'true' : 'false') + '">' + q + ' un' + off + '</button>');
    });
    out.push('    </div>');
    out.push('    <button type="button" class="add-btn" data-add="' + p.id + '" aria-label="' + esc(addAriaLabel(p, 1)) + '">' +
      icon('bag') + '<span>' + esc(addLabel(p, 1)) + '</span></button>');
    out.push('  </div>');
    out.push('</article>');
    return out.join('\n');
  }

  function renderGrid() {
    var list = visibleProducts();
    els.grid.innerHTML = list.map(cardHTML).join('\n');
    var empty = list.length === 0;
    els.grid.hidden = empty;
    els.empty.hidden = !empty;
    if (empty) {
      var q = state.query.trim();
      els.emptyText.textContent = q
        ? 'Não encontramos nada para “' + q + '”. Tente outra palavra ou veja o cardápio completo.'
        : 'Ainda não há itens nesta categoria. Veja o cardápio completo.';
    }
    var total = list.length;
    var label = total === 1 ? '1 item' : total + ' itens';
    if (state.category !== 'todos') label += ' em ' + catLabel(state.category);
    if (state.query.trim()) label += ' para “' + state.query.trim() + '”';
    els.count.textContent = label;
  }

  function selectCardQty(card, qty) {
    if (!card) return;
    var p = byId[card.getAttribute('data-id')];
    card.setAttribute('data-qty', String(qty));
    $$('.qty-chip', card).forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-qty') === String(qty) ? 'true' : 'false');
    });
    if (!p) return;
    var addBtn = $('.add-btn', card);
    if (!addBtn) return;
    var label = $('span', addBtn);
    if (label) label.textContent = addLabel(p, qty);
    addBtn.setAttribute('aria-label', addAriaLabel(p, qty));
  }

  function syncControls() {
    els.search.value = state.query;
    els.searchClear.hidden = !state.query;
    els.sort.value = state.sort;
  }

  function setCategory(cat) {
    if (state.category === cat) return;
    state.category = cat;
    $$('.tab-btn', els.tabs).forEach(function (b) {
      var active = b.getAttribute('data-cat') === cat;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderGrid();
  }

  function clearFilters() {
    state.category = 'todos';
    state.query = '';
    state.sort = 'destaque';
    renderTabs();
    syncControls();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     6. SACOLA
     ------------------------------------------------------------------------ */
  function bagTotals() {
    var count = 0, subtotal = 0, regular = 0;
    bag.forEach(function (it) {
      var p = byId[it.id];
      if (!p) return;
      count += it.qty;
      subtotal += lineTotal(p, it.qty);
      regular += p.price * it.qty;
    });
    return {
      count: count,
      subtotal: subtotal,
      regular: regular,
      savings: regular - subtotal
    };
  }

  function addToBag(id, qty) {
    var p = byId[id];
    if (!p) return;
    qty = Math.max(1, Math.min(99, qty || 1));
    var found = null;
    for (var i = 0; i < bag.length; i++) {
      if (bag[i].id === id) { found = bag[i]; break; }
    }
    if (found) found.qty = Math.min(99, found.qty + qty);
    else bag.push({ id: id, qty: qty });
    saveBag();
    renderBag();
    bumpBagCount();
  }

  function changeQty(index, delta) {
    if (!bag[index]) return;
    bag[index].qty += delta;
    if (bag[index].qty <= 0) bag.splice(index, 1);
    else bag[index].qty = Math.min(99, bag[index].qty);
    saveBag();
    renderBag();
  }

  function removeItem(index) {
    if (!bag[index]) return;
    var p = byId[bag[index].id];
    bag.splice(index, 1);
    saveBag();
    renderBag();
    if (p) showToast(p.name + ' saiu da sacola.');
  }

  function bagItemHTML(it, index) {
    var p = byId[it.id];
    var up = unitPrice(p, it.qty);
    var line = up * it.qty;
    var note;
    if (it.qty >= CONFIG.bulkMin) {
      note = '<span class="bag-unit-note">' + money(up) + '/un com ' + CONFIG.bulkPct + '% off (' + CONFIG.bulkMin + '+ un)</span>';
    } else {
      note = '<span class="bag-unit-note">' + CONFIG.bulkMin + '+ un: ' + money(bulkUnitPrice(p)) + '/un (-' + CONFIG.bulkPct + '%)</span>';
    }
    return [
      '<li class="bag-item">',
      '  <img class="bag-thumb" src="' + esc(p.img) + '" alt="" width="76" height="92" loading="lazy">',
      '  <div class="bag-info">',
      '    <p class="bag-name">' + esc(p.name) + '</p>',
      '    <p class="bag-meta">' + money(p.price) + '/un cada</p>',
      '    ' + note,
      '    <div class="bag-row">',
      '      <div class="qty" role="group" aria-label="Quantidade de ' + esc(p.name) + '">',
      '        <button type="button" class="qty-btn" data-bag="minus" data-index="' + index + '" aria-label="Diminuir quantidade de ' + esc(p.name) + '">' + icon('minus') + '</button>',
      '        <span class="qty-n" aria-live="polite">' + it.qty + '</span>',
      '        <button type="button" class="qty-btn" data-bag="plus" data-index="' + index + '" aria-label="Aumentar quantidade de ' + esc(p.name) + '">' + icon('plus') + '</button>',
      '      </div>',
      '      <span class="bag-line-price">' + money(line) + '</span>',
      '      <button type="button" class="bag-remove" data-bag="remove" data-index="' + index + '" aria-label="Remover ' + esc(p.name) + ' da sacola">' + icon('trash') + '</button>',
      '    </div>',
      '  </div>',
      '</li>'
    ].join('\n');
  }

  function orderMessage() {
    var totals = bagTotals();
    var name = (els.bagName && els.bagName.value || '').trim();
    var when = (els.bagWhen && els.bagWhen.value || '').trim();
    var from = CONFIG.freeShippingFrom;
    var lines = [];
    lines.push('Olá! Vim pelo site da ' + CONFIG.brand + ' e gostaria de fazer um pedido:');
    lines.push('');
    bag.forEach(function (it) {
      var p = byId[it.id];
      if (!p) return;
      var up = unitPrice(p, it.qty);
      var det = moneyPlain(up) + ' cada';
      if (it.qty >= CONFIG.bulkMin) det += ' (' + CONFIG.bulkPct + '% off em ' + CONFIG.bulkMin + '+ un)';
      lines.push('• ' + it.qty + 'x ' + p.name + ' — ' + det + ' — ' + moneyPlain(lineTotal(p, it.qty)));
    });
    lines.push('');
    lines.push('Subtotal: ' + moneyPlain(totals.subtotal));
    if (totals.savings > 0) lines.push('Desconto por quantidade: ' + moneyPlain(totals.savings));
    if (totals.subtotal >= from) {
      lines.push('Frete grátis: sim (pedido acima de ' + moneyPlain(from) + ')');
    } else {
      lines.push('Frete: a combinar (faltam ' + moneyPlain(from - totals.subtotal) + ' para o frete grátis)');
    }
    lines.push('');
    if (name) lines.push('Meu nome é ' + name + '.');
    if (when) lines.push('Entrega/retirada: ' + when);
    lines.push('Aguardo a confirmação do pedido e as opções de pagamento e entrega.');
    return lines.join('\n');
  }

  function renderBag() {
    var totals = bagTotals();
    var count = totals.count;
    var subtotal = totals.subtotal;
    var hasBag = count > 0;

    // Barra inferior do celular: só aparece quando há itens na sacola
    els.mobileBar.hidden = !hasBag;
    document.body.classList.toggle('has-bag', hasBag);

    // Contadores
    els.bagCount.textContent = count;
    els.bagHeadCount.textContent = count;
    els.mobileCount.textContent = count === 1 ? '1 item' : count + ' itens';
    els.mobileTotal.textContent = money(subtotal);
    els.mobileBag.setAttribute('aria-label', 'Ver sacola com ' + count + (count === 1 ? ' item' : ' itens') + ', total ' + moneyPlain(subtotal));
    els.bagBtn.setAttribute('aria-label', 'Abrir sacola com ' + count + (count === 1 ? ' item' : ' itens'));

    // Itens
    if (bag.length) {
      els.bagItems.innerHTML = bag.map(bagItemHTML).join('\n');
      els.bagItems.hidden = false;
      els.bagEmpty.hidden = true;
      els.bagFoot.hidden = false;
    } else {
      els.bagItems.innerHTML = '';
      els.bagItems.hidden = true;
      els.bagEmpty.hidden = false;
      els.bagFoot.hidden = true;
    }

    // Frete grátis: vale para o pedido inteiro (todos os itens são produtos)
    var from = CONFIG.freeShippingFrom;
    var pct = Math.max(0, Math.min(100, Math.round((subtotal / from) * 100)));
    els.shipBar.style.width = pct + '%';
    els.freeShip.classList.toggle('done', subtotal >= from && subtotal > 0);
    if (subtotal >= from) {
      els.freeShipText.innerHTML = '<strong>Frete grátis garantido!</strong> Seu pedido vai com entrega gratuita na região ou retirada no balcão.';
    } else {
      var missing = Math.max(0, from - subtotal);
      els.freeShipText.innerHTML = 'Faltam <strong>' + money(missing) + '</strong> para o <strong>frete grátis</strong>.';
    }

    // Economia com o desconto por quantidade
    if (totals.savings > 0) {
      els.savings.hidden = false;
      els.savings.textContent = 'Você economiza ' + money(totals.savings) + ' com o desconto por quantidade.';
    } else {
      els.savings.hidden = true;
      els.savings.textContent = '';
    }

    // Subtotal / link do WhatsApp
    els.subtotal.textContent = money(subtotal);
    els.checkout.href = waLink(orderMessage());
    els.checkout.setAttribute('aria-disabled', bag.length ? 'false' : 'true');
    els.checkout.tabIndex = bag.length ? 0 : -1;
  }

  function bumpBagCount() {
    els.bagCount.classList.remove('bump');
    els.mobileBag.classList.remove('bump');
    // força o navegador a reiniciar a animação
    void els.bagCount.offsetWidth;
    els.bagCount.classList.add('bump');
  }

  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement; });
  }

  function openBag() {
    if (els.drawer.classList.contains('open')) return;
    hideToast();
    lastFocus = document.activeElement;
    els.drawer.hidden = false;
    els.overlay.hidden = false;
    document.body.classList.add('no-scroll');
    // pequeno atraso para a transição de entrada funcionar
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        els.overlay.classList.add('open');
        els.drawer.classList.add('open');
        // o foco só funciona depois que o drawer fica visível (classe .open)
        els.bagClose.focus();
      });
    });
  }

  function closeBag() {
    if (!els.drawer.classList.contains('open')) return;
    els.overlay.classList.remove('open');
    els.drawer.classList.remove('open');
    document.body.classList.remove('no-scroll');
    window.setTimeout(function () {
      if (!els.drawer.classList.contains('open')) {
        els.drawer.hidden = true;
        els.overlay.hidden = true;
      }
    }, 320);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function onDrawerKeydown(e) {
    if (!els.drawer.classList.contains('open')) return;
    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault();
      closeBag();
      return;
    }
    if (e.key !== 'Tab') return;
    var list = focusables(els.drawer);
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------------
     7. TOAST
     ------------------------------------------------------------------------ */
  function hideToast() {
    window.clearTimeout(toastTimer);
    els.toast.classList.remove('show');
  }

  function showToast(message, type) {
    els.toast.textContent = message;
    els.toast.setAttribute('data-type', type || 'info');
    els.toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { els.toast.classList.remove('show'); }, 2600);
  }

  /* ------------------------------------------------------------------------
     8. EVENTOS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Abas de categoria (delegação)
    els.tabs.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.tab-btn') : null;
      if (btn) setCategory(btn.getAttribute('data-cat'));
    });

    // Busca
    els.search.addEventListener('input', function () {
      state.query = els.search.value;
      els.searchClear.hidden = !state.query;
      renderGrid();
    });
    els.searchClear.addEventListener('click', function () {
      state.query = '';
      syncControls();
      renderGrid();
      els.search.focus();
    });

    // Ordenação
    els.sort.addEventListener('change', function () {
      state.sort = els.sort.value;
      renderGrid();
    });

    // Vitrine: chips de quantidade e adicionar à sacola
    els.grid.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.qty-chip') : null;
      if (chip) {
        var card = chip.closest('.card');
        selectCardQty(card, parseInt(chip.getAttribute('data-qty'), 10) || 1);
        return;
      }
      var addBtn = e.target.closest ? e.target.closest('[data-add]') : null;
      if (!addBtn) return;
      var addCard = addBtn.closest('.card');
      var pid = addBtn.getAttribute('data-add');
      var product = byId[pid];
      if (!product) return;
      var qty = parseInt(addCard && addCard.getAttribute('data-qty'), 10) || 1;
      addToBag(pid, qty);
      showToast(qty === 1
        ? product.name + ' entrou na sua sacola.'
        : qty + ' un de ' + product.name + ' entraram na sua sacola.', 'success');
      addBtn.classList.add('added');
      var label = $('span', addBtn);
      if (label) label.textContent = 'Adicionado!';
      window.clearTimeout(addedTimers[pid]);
      addedTimers[pid] = window.setTimeout(function () {
        addBtn.classList.remove('added');
        var current = addBtn.closest('.card');
        var currentQty = parseInt(current && current.getAttribute('data-qty'), 10) || 1;
        if (label) label.textContent = addLabel(product, currentQty);
      }, 1400);
    });

    // Limpar filtros no estado vazio
    els.emptyClear.addEventListener('click', function () {
      clearFilters();
      els.search.focus();
    });

    // Abrir / fechar sacola
    els.bagBtn.addEventListener('click', openBag);
    els.mobileBag.addEventListener('click', openBag);
    els.bagClose.addEventListener('click', closeBag);
    els.overlay.addEventListener('click', closeBag);
    els.bagKeep.addEventListener('click', function () {
      closeBag();
      var target = document.getElementById('catalogo');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Quantidade / remover (delegação)
    els.bagItems.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-bag]') : null;
      if (!btn) return;
      var idx = parseInt(btn.getAttribute('data-index'), 10);
      var action = btn.getAttribute('data-bag');
      if (action === 'plus') changeQty(idx, 1);
      else if (action === 'minus') changeQty(idx, -1);
      else if (action === 'remove') removeItem(idx);
      // devolve o foco para a sacola após re-render
      if (action !== 'remove' || bag.length) {
        var again = $('[data-bag="' + action + '"][data-index="' + Math.min(idx, bag.length - 1) + '"]', els.bagItems);
        if (again) again.focus();
      } else {
        els.bagClose.focus();
      }
    });

    // Nome e preferência de entrega/retirada: atualizam o link do pedido sem re-renderizar
    function refreshCheckout() { els.checkout.href = waLink(orderMessage()); }
    els.bagName.addEventListener('input', refreshCheckout);
    els.bagWhen.addEventListener('input', refreshCheckout);

    // Impede abrir o WhatsApp com a sacola vazia
    els.checkout.addEventListener('click', function (e) {
      if (!bag.length) {
        e.preventDefault();
        showToast('Sua sacola está vazia. Escolha um salgado, um doce ou um combo para continuar.', 'error');
      }
    });

    // Teclado no drawer + Esc global
    document.addEventListener('keydown', onDrawerKeydown);

    // Links do rodapé que trocam a categoria antes de rolar até a vitrine
    $$('[data-jump-cat]').forEach(function (a) {
      a.addEventListener('click', function () {
        setCategory(a.getAttribute('data-jump-cat'));
      });
    });

    // Links genéricos do WhatsApp
    var generic = waLink('Olá! Vim pelo site da ' + CONFIG.brand + ' e gostaria de tirar uma dúvida.');
    $$('a[data-wa]').forEach(function (a) { a.href = generic; });
  }

  /* ------------------------------------------------------------------------
     9. ATUALIZAÇÃO AUTOMÁTICA (HTML + JS a cada 15 s)
        Se o conteúdo publicado mudar, recarrega mantendo rolagem, aba,
        busca e ordenação. Se nada mudou, não faz nada.
     ------------------------------------------------------------------------ */
  function setupAutoRefresh() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    var inFlight = false;
    var serverSig = null;

    function hash(str) {
      var h = 5381;
      for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
      return (h >>> 0).toString(36) + '.' + str.length;
    }

    function stamp(url) {
      return url + (url.indexOf('?') === -1 ? '?' : '&') + '_atualizar=' + Date.now();
    }

    function check() {
      if (inFlight || document.hidden) return;
      inFlight = true;
      var pageUrl = stamp(location.href.split('#')[0]);
      var jsUrl = stamp('js/app.js');
      Promise.all([
        fetch(pageUrl, { cache: 'no-store', headers: { 'Accept': 'text/html' } }),
        fetch(jsUrl, { cache: 'no-store' })
      ]).then(function (responses) {
        if (!responses[0].ok || !responses[1].ok) return null;
        return Promise.all([responses[0].text(), responses[1].text()]);
      }).then(function (parts) {
        if (!parts) return;
        var doc = new DOMParser().parseFromString(parts[0], 'text/html');
        if (!doc || !doc.querySelector('.site-header') || !doc.querySelector('#product-grid')) return;
        var sig = hash(doc.documentElement.outerHTML) + ':' + hash(parts[1]);
        if (serverSig === null) { serverSig = sig; return; }
        if (sig !== serverSig) {
          saveStateToSession();
          location.reload();
        }
      }).catch(function () { /* sem conexão: tenta de novo no próximo ciclo */ })
        .then(function () { inFlight = false; });
    }

    check();
    window.setInterval(check, CONFIG.refreshMs);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  }

  function restoreAfterRefresh() {
    var y = 0;
    try {
      y = parseInt(sessionStorage.getItem(CONFIG.scrollKey) || '', 10) || 0;
      sessionStorage.removeItem(CONFIG.scrollKey);
      sessionStorage.removeItem(CONFIG.stateKey);
    } catch (e) {}
    if (y > 0) {
      var go = function () { window.scrollTo(0, y); };
      window.requestAnimationFrame(go);
      window.addEventListener('load', go);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    }
  }

  /* ------------------------------------------------------------------------
     10. INICIALIZAÇÃO
     ------------------------------------------------------------------------ */
  function init() {
    els = {
      tabs: $('#tabs'),
      grid: $('#product-grid'),
      empty: $('#empty-state'),
      emptyText: $('#empty-text'),
      emptyClear: $('#empty-clear'),
      count: $('#result-count'),
      search: $('#search'),
      searchClear: $('#search-clear'),
      sort: $('#sort'),
      bagBtn: $('#bag-btn'),
      bagCount: $('#bag-count'),
      mobileBag: $('#mobile-bag'),
      mobileBar: $('.mobile-bar'),
      mobileCount: $('#mobile-count'),
      mobileTotal: $('#mobile-total'),
      overlay: $('#bag-overlay'),
      drawer: $('#bag-drawer'),
      bagClose: $('#bag-close'),
      bagItems: $('#bag-items'),
      bagEmpty: $('#bag-empty'),
      bagKeep: $('#bag-keep'),
      bagFoot: $('#bag-foot'),
      bagHeadCount: $('#bag-head-count'),
      bagName: $('#bag-name'),
      bagWhen: $('#bag-when'),
      freeShip: $('#free-ship'),
      freeShipText: $('#free-ship-text'),
      shipBar: $('#ship-bar'),
      subtotal: $('#bag-subtotal'),
      savings: $('#bag-savings'),
      checkout: $('#checkout'),
      toast: $('#toast')
    };

    applyStateFromSession();
    bag = loadBag();
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderTabs();
    syncControls();
    renderGrid();
    renderBag();
    bindEvents();
    setupAutoRefresh();
    restoreAfterRefresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
