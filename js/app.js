/* ── ESTADO ─────────────────────────────────────────────── */
let carrinho  = [];
let catAtual  = 'lanches';
let pizzaAtual = null;
let sizeIdx   = null;
let pizzaQtd  = 1;

/* ── UTILITÁRIO ─────────────────────────────────────────── */
function fmt(v) {
  return 'R$ ' + v.toFixed(2).replace('.', ',');
}

/* ── CAROUSEL ───────────────────────────────────────────── */
let slideAtual = 0;
const TOTAL_SLIDES = 3;

function mover(dir) {
  setSlide((slideAtual + dir + TOTAL_SLIDES) % TOTAL_SLIDES);
}
function irSlide(n) {
  setSlide(n);
}
function setSlide(n) {
  document.querySelectorAll('.c-slide')[slideAtual].classList.remove('active');
  document.querySelectorAll('.dot')[slideAtual].classList.remove('active');
  slideAtual = n;
  document.querySelectorAll('.c-slide')[slideAtual].classList.add('active');
  document.querySelectorAll('.dot')[slideAtual].classList.add('active');
}
setInterval(() => mover(1), 4500);

/* ── CATEGORIAS ─────────────────────────────────────────── */
function setCat(cat, btn) {
  catAtual = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGrid();
}

/* ── GRID ───────────────────────────────────────────────── */
function renderGrid() {
  const prods = CARDAPIO[catAtual] || [];
  const isP   = catAtual !== 'lanches';
  const grid  = document.getElementById('grid');

  grid.innerHTML = prods.map(p => {
    if (!isP) {
      return `
        <div class="prod-card" onclick="addItem('${esc(p.nome)}', ${p.preco})">
          <div class="lanche-art">
            <div class="la-tipo">${p.tipo}</div>
            <div class="la-num">${p.nome}</div>
          </div>
          <div class="prod-body">
            <div class="prod-desc">${p.desc}</div>
            <div class="prod-bottom">
              <div class="prod-preco">${fmt(p.preco)}</div>
              <button class="btn-add"
                onclick="event.stopPropagation(); addItem('${esc(p.nome)}', ${p.preco})">+</button>
            </div>
          </div>
        </div>`;
    } else {
      const szBadges = p.sizes.map(s => `<span class="sz">${s}</span>`).join('');
      return `
        <div class="prod-card"
          onclick="abrirPizzaModal(CARDAPIO['${catAtual}'].find(x => x.id === '${p.id}'))">
          <div class="pizza-art">
            <div class="pz-tipo">PIZZA</div>
            <div class="pz-nome">${p.nome}</div>
            <div class="size-row">${szBadges}</div>
          </div>
          <div class="prod-body">
            <div class="prod-desc">${p.desc}</div>
            <div class="prod-bottom">
              <div class="prod-preco">
                <span class="prod-from">a partir de</span>${fmt(p.preco)}
              </div>
            </div>
          </div>
        </div>`;
    }
  }).join('');
}

function esc(str) {
  return str.replace(/'/g, "\\'");
}

/* ── PIZZA MODAL ─────────────────────────────────────────── */
function abrirPizzaModal(p) {
  pizzaAtual = p; sizeIdx = null; pizzaQtd = 1;
  document.getElementById('pmNome').textContent = p.nome;
  document.getElementById('pmDesc').textContent = p.desc;
  document.getElementById('pmN').textContent    = 1;
  document.getElementById('pmTotal').textContent = '—';
  document.getElementById('pmSizes').innerHTML = p.sizes.map((s, i) => `
    <div class="pm-sz" onclick="selSz(${i})" id="psz${i}">
      <span class="pm-sz-tag">${s}</span>
      <span class="pm-sz-price">${fmt(p.precos[i])}</span>
    </div>`).join('');
  document.getElementById('pizzaModal').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}

function fecharPizzaModal() {
  document.getElementById('pizzaModal').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
  pizzaAtual = null; sizeIdx = null;
}

function selSz(i) {
  sizeIdx = i;
  document.querySelectorAll('.pm-sz').forEach((el, j) =>
    el.classList.toggle('selected', j === i)
  );
  updTotalPizza();
}

function mudaQtdPizza(d) {
  pizzaQtd = Math.max(1, pizzaQtd + d);
  document.getElementById('pmN').textContent = pizzaQtd;
  updTotalPizza();
}

function updTotalPizza() {
  if (sizeIdx === null) {
    document.getElementById('pmTotal').textContent = '—';
    return;
  }
  document.getElementById('pmTotal').textContent =
    fmt(pizzaAtual.precos[sizeIdx] * pizzaQtd);
}

function adicionarPizza() {
  if (!pizzaAtual || sizeIdx === null) {
    alert('Selecione um tamanho!');
    return;
  }
  const nome  = `Pizza ${pizzaAtual.nome} (${pizzaAtual.sizes[sizeIdx]})`;
  const preco = pizzaAtual.precos[sizeIdx];
  for (let k = 0; k < pizzaQtd; k++) addSilent(nome, preco);
  updUI(); showToast(); fecharPizzaModal();
}

/* ── CARRINHO ────────────────────────────────────────────── */
function addSilent(nome, preco) {
  const idx = carrinho.findIndex(i => i.nome === nome);
  if (idx >= 0) carrinho[idx].qtd++;
  else carrinho.push({ nome, preco, qtd: 1 });
}

function addItem(nome, preco) {
  addSilent(nome, preco);
  updUI();
  showToast();
}

function mudarQtd(idx, delta) {
  carrinho[idx].qtd += delta;
  if (carrinho[idx].qtd <= 0) carrinho.splice(idx, 1);
  updUI();
}

function updUI() {
  const total = carrinho.reduce((s, i) => s + i.preco * i.qtd, 0);
  const itens = carrinho.reduce((s, i) => s + i.qtd, 0);

  const badge = document.getElementById('badge');
  badge.textContent  = itens;
  badge.style.display = itens > 0 ? 'flex' : 'none';

  document.getElementById('footerCta').style.display = itens > 0 ? 'block' : 'none';
  document.getElementById('rodape').style.display    = itens > 0 ? 'none'  : 'block';
  document.getElementById('ctaItens').textContent    = itens;

  const ci = document.getElementById('cpItems');
  ci.innerHTML = carrinho.length === 0
    ? '<div style="color:#333;font-size:12px;padding:16px 0;text-align:center">Carrinho vazio</div>'
    : carrinho.map((item, i) => `
        <div class="cp-item">
          <div class="cp-nome">${item.nome}</div>
          <div class="cp-qtd">
            <button class="cp-btn" onclick="mudarQtd(${i},-1)">−</button>
            <span class="cp-n">${item.qtd}</span>
            <button class="cp-btn"
              style="background:var(--gold);color:#000;border-color:var(--gold)"
              onclick="mudarQtd(${i},1)">+</button>
          </div>
          <div class="cp-preco">${fmt(item.preco * item.qtd)}</div>
        </div>`).join('');

  document.getElementById('cpTotal').textContent = fmt(total);
}

function abrirCarrinho() {
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}

function fecharCarrinho() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

function fecharTudo() {
  fecharCarrinho();
  fecharPizzaModal();
}

function showToast() {
  const t = document.getElementById('toast');
  t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 1600);
}

/* ── INIT ────────────────────────────────────────────────── */
renderGrid();
