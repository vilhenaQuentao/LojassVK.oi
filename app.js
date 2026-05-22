/* ============================================================
   ROUPAS VK – app-data.js  |  Estado global + utilitários
   ============================================================ */
 
// ── Dados persistidos em localStorage ──────────────────────
function getData(key, def = []) {
  try { return JSON.parse(localStorage.getItem('vk_' + key)) ?? def; }
  catch { return def; }
}
function setData(key, val) {
  localStorage.setItem('vk_' + key, JSON.stringify(val));
}
 
const db = {
  get produtos() { return getData('produtos'); },
  set produtos(v) { setData('produtos', v); },
  get clientes()  { return getData('clientes'); },
  set clientes(v) { setData('clientes', v); },
  get vendas()    { return getData('vendas'); },
  set vendas(v)   { setData('vendas', v); },
};
 
// ── Auth ────────────────────────────────────────────────────
const USERS = [
  { email: 'admin@vk.com', senha: 'admin123', nome: 'Admin' }
];
 
function isLoggedIn() {
  return sessionStorage.getItem('vk_user') !== null;
}
function getUser() {
  try { return JSON.parse(sessionStorage.getItem('vk_user')); }
  catch { return null; }
}
function fazerLogout() {
  sessionStorage.removeItem('vk_user');
  window.location.href = 'login.html';
}
 
// ── Formatação ───────────────────────────────────────────────
function fmtBRL(v) {
  return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
}
function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}
 
// ── Toast ────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const t  = document.getElementById('toast');
  const ic = document.getElementById('toast-icon');
  if (!t) return;
  ic.textContent = type === 'success' ? '✓' : '✕';
  ic.style.color = type === 'success' ? 'var(--green)' : 'var(--red)';
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
 
// ── Badge de status de estoque ───────────────────────────────
function stockBadge(qtd) {
  if (qtd === 0)  return '<span class="badge badge-red">Esgotado</span>';
  if (qtd <= 5)   return '<span class="badge badge-yellow">Crítico</span>';
  return '<span class="badge badge-green">Ok</span>';
}
 
// ── Guard: redireciona se não logado ─────────────────────────
function requireAuth() {
  if (!isLoggedIn()) window.location.href = 'login.html';
}
 
// ── Sidebar: marca item ativo conforme a página atual ────────
function highlightNav() {
  const page = location.pathname.split('/').pop().replace('.html', '');
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.page === page) btn.classList.add('active');
  });
}
 
// ── Renderiza info do usuário no sidebar ─────────────────────
function renderUserInfo() {
  const u = getUser();
  if (!u) return;
  const nm = document.getElementById('user-name-display');
  const av = document.getElementById('user-avatar');
  if (nm) nm.textContent = u.nome;
  if (av) av.textContent = u.nome.slice(0, 2).toUpperCase();
}