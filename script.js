"use strict";

/* ---------- Edit these ---------- */
const SHOP = { name: "Coffee Shop", address: "Panampillynagar, Edward road", phone: "234579" };

const MENU_ITEMS = [
  { id: "tea",     name: "Tea",                price: 20 },
  { id: "coffee",  name: "Coffee",             price: 40 },
  { id: "lemon",   name: "Lemonade",           price: 35 },
  { id: "orange",  name: "Orange Juice",       price: 50 },
  { id: "pastry",  name: "Chocolate Pastry",   price: 75 },
  { id: "cookies", name: "Choco Chip Cookies", price: 45 },
  { id: "choc",    name: "Chocolates",         price: 30 }
];

/* ---------- Illustrations (drawn on a 100 x 100 grid) ---------- */
const face = (x, y) => `
  <g stroke="none">
    <circle cx="${x - 9}" cy="${y}" r="2.8" fill="#4B2E2B"/><circle cx="${x + 9}" cy="${y}" r="2.8" fill="#4B2E2B"/>
    <ellipse cx="${x - 15}" cy="${y + 6}" rx="4" ry="2.5" fill="#F08F9F"/><ellipse cx="${x + 15}" cy="${y + 6}" rx="4" ry="2.5" fill="#F08F9F"/>
  </g>
  <path d="M${x - 4} ${y + 4}q4 5 8 0" fill="none" stroke-width="2.5"/>`;

const ART = {
  tea: `
    <path d="M40 24q-7-7 0-15M56 24q7-7 0-15" fill="none"/>
    <path d="M72 46h6a11 11 0 0 1 0 22h-9" fill="none"/>
    <path d="M20 36h54v24a27 27 0 0 1-54 0z" fill="#CDE8C5"/>
    <ellipse cx="47" cy="36" rx="27" ry="6" fill="#D9A05B"/>
    <path d="M62 36v20" fill="none"/><path d="M56 55h13v13H56z" fill="#FFF7F2"/>
    <ellipse cx="47" cy="91" rx="34" ry="5" fill="#FFF7F2"/>
    ${face(39, 59)}`,
  coffee: `
    <path d="M38 17q-6-5 0-12M55 17q6-5 0-12" fill="none"/>
    <path d="M25 32h50l-7 60H32z" fill="#FFF7F2"/>
    <path d="M20 23h60v10H20z" fill="#8A5A44"/><path d="M27 17h46v6H27z" fill="#8A5A44"/>
    <path d="M28 52h44l-3 27H31z" fill="#D7A77B"/>
    ${face(50, 62)}`,
  lemon: `
    <path d="M58 30L70 6h12" fill="none" stroke-width="5"/>
    <path d="M25 28h50l-6 64H31z" fill="#DFF5FF"/>
    <path d="M28 44h44l-4.500 45h-35z" fill="#FFE676" stroke="none"/>
    <circle cx="25" cy="29" r="14" fill="#FFD93D"/>
    <path d="M25 18v22M14 29h22" fill="none" stroke-width="2"/>
    ${face(51, 63)}`,
  orange: `
    <circle cx="47" cy="55" r="35" fill="#FFA94D"/>
    <path d="M47 21q2-14 18-13-2 15-18 13z" fill="#8CC97A"/>
    <path d="M47 21l-2-8" fill="none"/>
    <path d="M22 46q4-12 15-16" fill="none" stroke="#FFF7F2" stroke-width="5"/>
    ${face(47, 57)}`,
  pastry: `
    <path d="M16 48h68v38q0 5-5 5H21q-5 0-5-5z" fill="#8A5A44"/>
    <path d="M16 68h68" stroke="#F4B6C0" stroke-width="6"/>
    <path d="M16 50q0-18 34-18t34 18q-6 10-11 1-6 12-12 1-5 9-11 0-6 13-12 0-5 9-11 1-6 7-11-3z" fill="#5C362B"/>
    <circle cx="50" cy="23" r="10" fill="#E5566D"/><path d="M50 13q2-8 10-9" fill="none"/>
    <g stroke="#4B2E2B">${face(50, 76).replace(/#4B2E2B/g, "#FFF7F2").replace('fill="none"', 'fill="none" stroke="#FFF7F2"')}</g>`,
  cookies: `
    <circle cx="62" cy="39" r="28" fill="#D99A5B"/>
    <circle cx="42" cy="60" r="32" fill="#EDB777"/>
    <g fill="#5C362B" stroke="none">
      <circle cx="66" cy="24" r="4"/><circle cx="79" cy="42" r="4.500"/><circle cx="31" cy="41" r="5"/>
      <circle cx="52" cy="39" r="3.500"/><circle cx="24" cy="74" r="4.500"/><circle cx="55" cy="80" r="5"/><circle cx="65" cy="60" r="3.500"/>
    </g>
    ${face(42, 59)}`,
  choc: `
    <rect x="23" y="8" width="54" height="84" rx="8" fill="#8A5A44"/>
    <path d="M50 9v40M24 29h52" fill="none"/>
    <path d="M19 48l10 5 11-6 10 6 11-6 10 6 10-5v40q0 6-6 6H25q-6 0-6-6z" fill="#F4B6C0"/>
    ${face(50, 69)}`
};

const art = (id) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#4B2E2B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${ART[id] || ""}</g></svg>`;

/* ---------- State ---------- */
const STORE_KEY = "cafe-bill-draft-v2";
const MAX_QTY = 999;
const MODES = ["Dine In", "Takeaway"];
const $ = (id) => document.getElementById(id);
const itemById = new Map(MENU_ITEMS.map((i) => [i.id, i]));

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 });
const format = (paise) => inr.format(paise / 100);
const plain = (paise) => (paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const toPaise = (rupees) => Math.round(rupees * 100);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const dateText = (d) => `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
const timeText = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

let state = { lines: [], mode: MODES[0], cash: "" };
let shownTotal = null;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.lines)) {
      state = {
        lines: saved.lines.filter((l) => l && itemById.has(l.id) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY),
        mode: MODES.includes(saved.mode) ? saved.mode : MODES[0],
        cash: typeof saved.cash === "string" ? saved.cash : ""
      };
    }
  } catch (e) { /* storage unavailable or corrupt: start fresh */ }
}

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

// All sums are in paise (whole numbers) so there are no floating-point errors
function totals() {
  const total = state.lines.reduce((sum, l) => sum + toPaise(itemById.get(l.id).price) * l.qty, 0);
  const count = state.lines.reduce((sum, l) => sum + l.qty, 0);
  const cash = state.cash === "" ? null : toPaise(Number(state.cash));
  const paid = count > 0 && cash !== null && cash >= total;
  return { total, count, cash, paid, change: paid ? cash - total : null };
}

/* ---------- Actions ---------- */
function changeQty(id, delta) {
  let line = state.lines.find((l) => l.id === id);
  let isNew = false;
  if (!line) {
    if (delta <= 0) return;
    line = { id, qty: 0 };
    state.lines.push(line);
    isNew = true;
  }
  line.qty = Math.min(MAX_QTY, line.qty + delta);
  if (line.qty <= 0) state.lines = state.lines.filter((l) => l !== line);
  commit(itemById.get(id).name + ", quantity " + Math.max(0, line.qty), isNew ? id : null);
}

function commit(message, newId = null) {
  resetClearButton();
  save();
  render(newId);
  $("announcer").textContent = message + ". Total " + format(totals().total);
}

/* ---------- Rendering ---------- */
function renderMenu() {
  $("menu-grid").innerHTML = MENU_ITEMS.map((item) => `
    <button type="button" class="menu-card" data-id="${esc(item.id)}">
      ${art(item.id)}
      <span class="item-name">${esc(item.name)}</span>
      <span class="price-pill">₹${item.price}</span>
      <span class="add-label">+ Add</span>
      <span class="qty-badge" hidden></span>
    </button>`).join("");
}

function restartAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth; // forces the browser to restart the animation
  el.classList.add(className);
}

function renderPayment() {
  const t = totals();
  $("bill-change").textContent = t.paid ? format(t.change) : "—";
  const short = t.count > 0 && t.cash !== null && t.cash < t.total;
  $("cash-warning").hidden = !short;
  $("cash-warning").textContent = short
    ? `Short by ${format(t.total - t.cash)}. Cash and Change will be left off the receipt.`
    : "";
}

function render(newId = null) {
  const t = totals();

  $("bill-items").innerHTML = state.lines.length
    ? state.lines.map((l) => {
        const item = itemById.get(l.id);
        const name = esc(item.name);
        return `
        <li class="line${l.id === newId ? " pop" : ""}" data-id="${esc(l.id)}">
          <div class="line-info">
            <div class="line-name">${name}</div>
            <div class="line-unit">${format(toPaise(item.price))} each</div>
          </div>
          <div class="stepper">
            <button type="button" data-action="dec" aria-label="Decrease ${name}">−</button>
            <span>${l.qty}</span>
            <button type="button" data-action="inc" aria-label="Increase ${name}">+</button>
          </div>
          <div class="line-total">${format(toPaise(item.price) * l.qty)}</div>
          <button type="button" class="remove" data-action="remove" aria-label="Remove ${name}">×</button>
        </li>`;
      }).join("")
    : `<li class="empty">
        <svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#4B2E2B" stroke-width="3" stroke-linecap="round">
          <ellipse cx="50" cy="64" rx="44" ry="24" fill="#DFF5FF"/><ellipse cx="50" cy="60" rx="31" ry="15" fill="#FFF7F2"/>${face(50, 57)}
        </g></svg>
        <p>No items added yet.<br>Tap a menu item to start the bill ♡</p>
      </li>`;

  document.querySelectorAll(".menu-card").forEach((card) => {
    const line = state.lines.find((l) => l.id === card.dataset.id);
    const badge = card.querySelector(".qty-badge");
    badge.hidden = !line;
    badge.textContent = line ? line.qty : "";
  });

  $("bill-total").textContent = format(t.total);
  if (shownTotal !== null && shownTotal !== t.total) restartAnimation($("bill-total"), "pulse");
  shownTotal = t.total;

  document.querySelector(`input[name="mode"][value="${state.mode}"]`).checked = true;
  if ($("cash-input").value !== state.cash) $("cash-input").value = state.cash;
  $("btn-print").disabled = t.count === 0;
  $("btn-clear").disabled = t.count === 0 && state.cash === "";
  $("mobile-summary").textContent = `${t.count} ${t.count === 1 ? "item" : "items"} · ${format(t.total)}`;
  document.body.classList.toggle("has-items", t.count > 0);
  renderPayment();
}

function renderReceipt() {
  const t = totals();
  const now = new Date();
  const row = (left, right, cls = "") => `<div class="r-row ${cls}"><span>${left}</span><span>${right}</span></div>`;
  const rule = '<div class="r-rule"></div>';
  const items = state.lines.map((l) => {
    const item = itemById.get(l.id);
    return row(esc(item.name) + (l.qty > 1 ? ` x${l.qty}` : ""), plain(toPaise(item.price) * l.qty));
  }).join("");

  $("printable-receipt").innerHTML = `
    <h1>${esc(SHOP.name)}</h1>
    <div class="r-center">${esc(SHOP.address)}</div>
    <div class="r-center">Tel : ${esc(SHOP.phone)}</div>
    <div class="r-center r-mode">${esc(state.mode)}</div>
    ${rule}
    ${row(dateText(now), timeText(now))}
    ${rule}
    ${row("Item", "Rate")}
    ${items}
    ${rule}
    ${row("Total", format(t.total), "r-total")}
    ${rule}
    ${t.paid ? row("Cash", plain(t.cash)) + row("Change", plain(t.change)) : ""}
    <div class="r-thanks">Thank You and Visit Again</div>`;
}

function tick() {
  const now = new Date();
  $("bill-datetime").textContent = `${dateText(now)} · ${timeText(now)}`;
}

/* ---------- Events ---------- */
let clearTimer = null;
function resetClearButton() {
  clearTimeout(clearTimer);
  $("btn-clear").classList.remove("confirming");
  $("btn-clear").textContent = "Clear Bill";
}

function toast(x, y) {
  const el = document.createElement("span");
  el.className = "toast";
  el.textContent = "+1";
  el.setAttribute("aria-hidden", "true");
  el.style.left = x + "px";
  el.style.top = y + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

$("menu-grid").addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (!card) return;
  const box = card.getBoundingClientRect();
  restartAnimation(card, "squish");
  toast(box.left + box.width / 2, box.top + 30);
  changeQty(card.dataset.id, 1);
});
$("menu-grid").addEventListener("animationend", (e) => {
  if (e.animationName === "squish") e.target.classList.remove("squish");
});

$("bill-items").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;
  const id = button.closest(".line").dataset.id;
  const action = button.dataset.action;
  if (action === "remove") {
    state.lines = state.lines.filter((l) => l.id !== id);
    commit(itemById.get(id).name + " removed");
  } else {
    changeQty(id, action === "inc" ? 1 : -1);
  }
  // The list is redrawn, so put keyboard focus back where it was
  const again = $("bill-items").querySelector(`[data-id="${id}"] [data-action="${action}"]`);
  if (again) again.focus({ preventScroll: true });
});

$("cash-input").addEventListener("input", (e) => {
  state.cash = e.target.value;
  save();
  renderPayment();
  $("btn-clear").disabled = totals().count === 0 && state.cash === "";
});

document.querySelectorAll('input[name="mode"]').forEach((radio) => {
  radio.addEventListener("change", () => { state.mode = radio.value; save(); });
});

// Two taps to clear: works even where browser confirm() pop-ups are blocked
$("btn-clear").addEventListener("click", () => {
  const btn = $("btn-clear");
  if (!btn.classList.contains("confirming")) {
    btn.classList.add("confirming");
    btn.textContent = "Tap to confirm";
    clearTimer = setTimeout(resetClearButton, 3000);
    return;
  }
  state = { lines: [], mode: MODES[0], cash: "" };
  $("cash-input").value = "";
  commit("Bill cleared");
});

$("btn-print").addEventListener("click", () => { save(); window.location.href = "billing.html"; });
window.addEventListener("beforeprint", renderReceipt); // also covers Ctrl/Cmd + P

$("mobile-bar").addEventListener("click", () => $("bill-panel").scrollIntoView({ block: "start" }));
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle("bill-visible", entry.isIntersecting);
  }, { threshold: 0.12 }).observe($("bill-panel"));
}

/* ---------- Start ---------- */
$("shop-title").textContent = SHOP.name;
load();
renderMenu();
render();
tick();
setInterval(tick, 1000);
