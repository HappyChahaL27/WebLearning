'use strict';
const KEY = 'jugaad-cart-v1';
const HOSTELS = ['Hostel A', 'Hostel B', 'Girls hostel', 'Library gate'];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = paise => '₹' + (paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });

/* Fee split in whole paise, so shares always add up to the total */
const split = (fee, n) => {
  const total = Math.round(fee * 100), base = Math.floor(total / n);
  return Array.from({ length: n }, (_, i) => base + (i < total % n ? 1 : 0));
};

/* Demo data and storage (a real app would use a backend here) */
const seed = () => ({ user: null, orders: [
  { id: 'd1', store: 'Blinkit', hostel: 'Hostel A', fee: 40, max: 5, ends: Date.now() + 45 * 6e4, host: 'Riya', members: ['Riya', 'Aman'] },
  { id: 'd2', store: 'Swiggy', hostel: 'Hostel B', fee: 60, max: 4, ends: Date.now() + 3 * 36e5, host: 'Kabir', members: ['Kabir'] }
] });
let state, filter = 'All';
try { state = JSON.parse(localStorage.getItem(KEY)); } catch {}
if (!state || !Array.isArray(state.orders)) state = seed();
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch { toast('Could not save. Changes will be lost on reload.'); }
};
let timer;
function toast(text) {
  $('#toast').textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => $('#toast').textContent = '', 3000);
}

const status = o => o.placed ? 'Placed' : Date.now() >= o.ends ? 'Closed'
  : o.members.length >= o.max ? 'Full' : o.ends - Date.now() < 18e5 ? 'Closing soon' : 'Open';
const joinable = o => ['Open', 'Closing soon'].includes(status(o));
const deadline = o => {
  const m = Math.ceil((o.ends - Date.now()) / 6e4);
  if (m <= 0) return 'Deadline passed';
  return m < 60 ? `Closes in ${m}m` : `Closes at ${new Date(o.ends).toLocaleString('en-IN', { weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true })}`;
};
const pill = o => `<span class="pill ${status(o).split(' ')[0]}">${status(o)}</span>`;

const card = o => `<article class="card">
  <div class="row"><h2><a href="#order/${o.id}">${esc(o.store)}</a></h2>${pill(o)}</div>
  <p class="muted">${esc(o.hostel)}, hosted by ${esc(o.host)}. ${deadline(o)}</p>
  <progress max="${o.max}" value="${o.members.length}" aria-label="${o.members.length} of ${o.max} joined"></progress>
  <div class="row"><div><span class="fee">${money(split(o.fee, o.members.length || 1)[0])}</span> each now<p class="muted">${o.members.length}/${o.max} joined, ${money(split(o.fee, o.max)[0])} when full</p></div>
  ${o.members.includes(state.user.name) ? `<a class="btn ghost" href="#order/${o.id}">View</a>`
    : joinable(o) ? `<button class="btn" data-act="join" data-id="${o.id}">Join</button>` : ''}</div>
</article>`;
const list = (orders, empty) => orders.length ? orders.map(card).join('') : `<div class="card"><p>${empty}</p><a class="btn orange" href="#create">Create order</a></div>`;
const options = sel => HOSTELS.map(h => `<option ${h === sel ? 'selected' : ''}>${h}</option>`).join('');

/* Screens */
const views = {
  login: () => `<div class="card"><h1>Split the delivery fee</h1><p class="muted">Demo sign-in: no password, and nothing leaves this browser.</p>
    <form id="login" novalidate><label>Your name<input name="name" maxlength="30" autocomplete="name"></label>
    <label>Hostel<select name="hostel">${options()}</select></label><p class="error" role="alert"></p><button class="btn wide">Sign in</button></form></div>`,
  home: () => `<h1>Group orders</h1><a class="btn orange wide" href="#create">Create order</a>
    <div class="chips">${['All', ...HOSTELS].map(h => `<button class="chip" data-act="filter" data-id="${h}" aria-pressed="${h === filter}">${h}</button>`).join('')}</div>
    ${list(state.orders.filter(o => filter === 'All' || o.hostel === filter), 'No orders here yet. Start one.')}`,
  create: () => `<h1>Create order</h1><form id="create" class="card" novalidate>
    <label>Store or app<input name="store" maxlength="40" placeholder="Blinkit"></label>
    <label>Pickup point<select name="hostel">${options(state.user.hostel)}</select></label>
    <label>Total delivery fee (₹)<input name="fee" type="number" min="1" max="1000" step="0.01" value="40"></label>
    <label>Maximum participants, including you<input name="max" type="number" min="2" max="20" value="5"></label>
    <label>Closes in (minutes)<input name="mins" type="number" min="5" max="1440" value="60"></label>
    <p id="calc" aria-live="polite"></p><p class="error" role="alert"></p><button class="btn orange wide">Create order</button></form>`,
  mine: () => `<h1>My orders</h1>${list(state.orders.filter(o => o.members.includes(state.user.name)), 'You have not joined any orders.')}`,
  profile: () => `<h1>Profile</h1><div class="card"><h2>${esc(state.user.name)}</h2><p class="muted">${esc(state.user.hostel)}</p></div>
    <button class="btn ghost wide" data-act="logout">Sign out</button><button class="btn ghost wide" data-act="reset">Reset demo data</button>
    <p class="muted">Needs a backend: real accounts, sharing orders between devices, payments, chat and push alerts.</p>`,
  order: id => {
    const o = state.orders.find(x => x.id === id);
    if (!o) return `<h1>Order not found</h1><a href="#home">Back to orders</a>`;
    const me = state.user.name, host = o.host === me, live = !o.placed && Date.now() < o.ends, shares = split(o.fee, o.members.length);
    const btn = (act, text, cls = '') => `<button class="btn wide ${cls}" data-act="${act}" data-id="${o.id}">${text}</button>`;
    return `<p><a href="#home">Back to orders</a></p>${card(o)}<div class="card"><h2>Participants</h2>
      <p class="muted">Total delivery fee ${money(o.fee * 100)}</p><ul>${o.members.map((n, i) => `<li class="row"><span>${esc(n)}${n === o.host ? ' (host)' : ''}</span><span>${money(shares[i])}
      ${host && live && n !== me ? `<button class="link" data-act="remove" data-id="${o.id}" data-name="${esc(n)}" aria-label="Remove ${esc(n)}">Remove</button>` : ''}</span></li>`).join('')}</ul></div>
      ${!live ? '' : host ? btn('place', 'Mark as placed') + btn('cancel', 'Cancel order', 'ghost') : o.members.includes(me) ? btn('leave', 'Leave order', 'ghost') : ''}`;
  }
};

function render() {
  let [page, id] = location.hash.slice(1).split('/');
  if (page === 'main') return;
  if (!state.user) page = 'login';
  else if (!views[page] || page === 'login') page = 'home';
  $('#main').innerHTML = views[page](id);
  $('#nav').hidden = !state.user;
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (page === 'create') preview();
}
function preview() {
  const f = $('#create'), fee = +f.fee.value, max = +f.max.value;
  $('#calc').textContent = fee > 0 && Number.isInteger(max) && max >= 2 && max <= 20
    ? `When full, each person pays ${money(split(fee, max)[0])}. Right now you would cover ${money(fee * 100)}.` : '';
}

let pending;
const ask = (text, fn) => { pending = fn; $('#dtext').textContent = text; $('#dialog').showModal(); };
const done = text => { save(); render(); toast(text); };

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const { act, id, name } = b.dataset;
  const o = state.orders.find(x => x.id === id), me = state.user?.name;
  if (act === 'yes' || act === 'no') { $('#dialog').close(); if (act === 'yes') pending(); }
  else if (act === 'filter') { filter = id; render(); }
  else if (act === 'join') {
    if (joinable(o) && !o.members.includes(me)) { o.members.push(me); done('Order joined'); } else render();
  }
  else if (act === 'leave') ask('Leave this order?', () => { o.members = o.members.filter(n => n !== me); done('You left the order'); });
  else if (act === 'remove') ask(`Remove ${name}?`, () => { o.members = o.members.filter(n => n !== name); done('Participant removed'); });
  else if (act === 'place') ask('Mark as placed? No one else can join or leave.', () => { o.placed = true; done('Marked as placed'); });
  else if (act === 'cancel') ask('Cancel this order for everyone?', () => { state.orders = state.orders.filter(x => x !== o); location.hash = 'home'; done('Order cancelled'); });
  else if (act === 'logout') { state.user = null; location.hash = ''; done('Signed out'); }
  else if (act === 'reset') ask('Erase all demo data?', () => { state = seed(); location.hash = ''; done('Demo data reset'); });
});
document.addEventListener('input', e => { if (e.target.closest('#create')) preview(); });
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  const fail = text => f.querySelector('.error').textContent = text;
  if (f.getAttribute('id') === 'login') {
    if (d.name.trim().length < 2) return fail('Enter a name with at least 2 characters.');
    state.user = { name: d.name.trim(), hostel: d.hostel };
    done('Signed in');
  } else {
    const fee = +d.fee, max = +d.max, mins = +d.mins;
    if (d.store.trim().length < 2) return fail('Enter the store or app name.');
    if (!(fee >= 1 && fee <= 1000)) return fail('Enter a fee from ₹1 to ₹1,000.');
    if (!(Number.isInteger(max) && max >= 2 && max <= 20)) return fail('Choose 2 to 20 participants.');
    if (!(mins >= 5 && mins <= 1440)) return fail('Choose 5 to 1440 minutes.');
    const id = 'o' + Date.now();
    state.orders.unshift({ id, store: d.store.trim(), hostel: d.hostel, fee, max, ends: Date.now() + mins * 6e4, host: state.user.name, members: [state.user.name] });
    save(); location.hash = 'order/' + id; toast('Order created');
  }
});
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
setInterval(() => { if (!/create/.test(location.hash) && state.user && !$('#dialog').open && !$('#main').contains(document.activeElement)) render(); }, 30000);
render();
