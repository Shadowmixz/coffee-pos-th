const STORE_KEY = "coffee-sop-pos-v4-reference-data";
const baht = new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB" });
const thaiDate = new Intl.DateTimeFormat("th-TH", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const uid = () => Math.random().toString(36).slice(2, 10);
const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const money = (value) => baht.format(Number(value || 0));
const number = (value) => Number(value || 0);

const seed = {
  menus: [
    { id: "menu_D1UuXsAXZeJe8XAs", type: "food", drinkKind: "", category: "อาหาร", name: "น้ำ", price: 10, active: true },
    { id: "menu_Ff5wQXH9SbdE4Ymi-EmcO", type: "food", drinkKind: "", category: "อาหาร", name: "แคบหมู", price: 10, active: true },
    { id: "menu_QbCrZ8tJ_yWQvioyrHSk2", type: "drink", drinkKind: "cold", category: "กาแฟเย็น", name: "อเมริกาโน่เย็น", price: 40, active: true },
    { id: "menu_i-MK6gLb8FbPcSu6KCm56", type: "drink", drinkKind: "hot", category: "กาแฟร้อน", name: "ลาเต้ร้อน", price: 40, active: true },
    { id: "menu_khao_man_gai_nam_moo", type: "food", drinkKind: "", category: "อาหาร", name: "ขนมจีนน้ำหมู", price: 25, active: true },
    { id: "menu_khao_man_gai_nam_ngio", type: "food", drinkKind: "", category: "อาหาร", name: "ขนมจีนน้ำเงี้ยว", price: 25, active: true },
    { id: "menu_khao_man_gai_special", type: "food", drinkKind: "", category: "อาหาร", name: "ขนมจีนพิเศษ", price: 35, active: true },
    { id: "menu_kvyhblUBFPvEl67Z", type: "food", drinkKind: "", category: "อาหาร", name: "ข้าวไม่สวย", price: 10, active: true },
  ],
  ingredients: [
    { id: "ing_C82LGcVASfKvdvOvsCvQR", type: "drink", name: "ไซรัปวนิลลา", unit: "มิลลิลิตร", packageSize: 750, packagePrice: 100, costPerUnit: 0.1333, stock: 750, minStock: 10 },
    { id: "ing_CWPJV9QyJeFI2IGQMAKfl", type: "drink", name: "ผงช็อกโกแลต", unit: "กรัม", packageSize: 500, packagePrice: 150, costPerUnit: 0.3, stock: 500, minStock: 10 },
    { id: "ing_GjsQRQ8itV2kRy4nH1vot", type: "drink", name: "นมสด", unit: "มิลลิลิตร", packageSize: 1000, packagePrice: 80, costPerUnit: 0.08, stock: 1000, minStock: 10 },
    { id: "ing_IMZQjBycrCl1N0bgRed5a", type: "drink", name: "นมผง", unit: "กรัม", packageSize: 500, packagePrice: 120, costPerUnit: 0.24, stock: 500, minStock: 10 },
    { id: "ing_Jb63TiU8WKXvm8Y4O3zeF", type: "drink", name: "เมล็ดกาแฟโรบัสตา", unit: "กรัม", packageSize: 1000, packagePrice: 200, costPerUnit: 0.2, stock: 1000, minStock: 10 },
    { id: "ing_Uvb-AZvSsGfpC7OyCq15L", type: "drink", name: "น้ำตาลทรายขาว", unit: "กรัม", packageSize: 1000, packagePrice: 30, costPerUnit: 0.03, stock: 1000, minStock: 10 },
    { id: "ing_VnSA7QkJ0_4LDVFI3yeS7", type: "drink", name: "น้ำแข็ง", unit: "กรัม", packageSize: 5000, packagePrice: 50, costPerUnit: 0.01, stock: 5000, minStock: 10 },
    { id: "ing_aqPThC2_pd-2sLipdx12w", type: "drink", name: "ไซรัปคาราเมล", unit: "มิลลิลิตร", packageSize: 750, packagePrice: 100, costPerUnit: 0.1333, stock: 750, minStock: 10 },
    { id: "ing_dok_ngiao", type: "food", name: "ดอกงิ้ว", unit: "กรัม", packageSize: 100, packagePrice: 20, costPerUnit: 0.2, stock: -15, minStock: 10 },
    { id: "ing_f9FskQSebXqusfXnUsVf9", type: "drink", name: "ครีมตีสด", unit: "มิลลิลิตร", packageSize: 500, packagePrice: 120, costPerUnit: 0.24, stock: 500, minStock: 10 },
    { id: "ing_kalam_pli", type: "food", name: "กะหล่ำปลี", unit: "กรัม", packageSize: 1000, packagePrice: 40, costPerUnit: 0.04, stock: 0, minStock: 10 },
    { id: "ing_kratiam_jiao", type: "food", name: "กระเทียมเจียว", unit: "กรัม", packageSize: 100, packagePrice: 25, costPerUnit: 0.25, stock: 0, minStock: 10 },
    { id: "ing_leuat_moo", type: "food", name: "เลือดหมู", unit: "กรัม", packageSize: 500, packagePrice: 60, costPerUnit: 0.12, stock: -30, minStock: 10 },
    { id: "ing_makhuea_thet", type: "food", name: "มะเขือเทศ", unit: "ลูก", packageSize: 10, packagePrice: 30, costPerUnit: 3, stock: 0, minStock: 10 },
    { id: "ing_moo_bod", type: "food", name: "หมูบด", unit: "กรัม", packageSize: 500, packagePrice: 80, costPerUnit: 0.16, stock: 0, minStock: 10 },
    { id: "ing_nam_phruk_kruang_kaeng", type: "food", name: "น้ำพรึกเครื่องแกง", unit: "มิลลิลิตร", packageSize: 1000, packagePrice: 150, costPerUnit: 0.15, stock: 0, minStock: 10 },
    { id: "ing_nam_tom_kaeng", type: "food", name: "น้ำต้มแกง", unit: "มิลลิลิตร", packageSize: 1000, packagePrice: 50, costPerUnit: 0.05, stock: 0, minStock: 10 },
    { id: "ing_phak_chi_ton_hom", type: "food", name: "ผักชีต้นหอม", unit: "กรัม", packageSize: 100, packagePrice: 15, costPerUnit: 0.15, stock: 0, minStock: 10 },
    { id: "ing_phak_kad_dong", type: "food", name: "ผักกาดดอง", unit: "กรัม", packageSize: 500, packagePrice: 50, costPerUnit: 0.1, stock: 0, minStock: 10 },
    { id: "ing_phrik_chi_fa_haeng_tod", type: "food", name: "พริกชี้ฟ้าแห้งทอด", unit: "กรัม", packageSize: 50, packagePrice: 30, costPerUnit: 0.6, stock: 0, minStock: 10 },
    { id: "ing_phrik_pon_khuan_nam_man", type: "food", name: "พริกป่นคั่วน้ำมัน", unit: "กรัม", packageSize: 100, packagePrice: 40, costPerUnit: 0.4, stock: 100, minStock: 10 },
    { id: "ing_sen_khanom_jeen", type: "food", name: "เส้นขนมจีน", unit: "กรัม", packageSize: 500, packagePrice: 40, costPerUnit: 0.08, stock: 0, minStock: 10 },
    { id: "ing_thua_ngok", type: "food", name: "ถั่วงอก", unit: "กรัม", packageSize: 500, packagePrice: 35, costPerUnit: 0.07, stock: 0, minStock: 10 },
    { id: "ing_tuced4wkmWgCuzNSju3nV", type: "drink", name: "เมล็ดกาแฟอาราบิกา", unit: "กรัม", packageSize: 1000, packagePrice: 300, costPerUnit: 0.3, stock: 1000, minStock: 10 },
  ],
  recipes: [
    { menuId: "menu_D1UuXsAXZeJe8XAs", ingredientId: "ing_CWPJV9QyJeFI2IGQMAKfl", qty: 5 },
    { menuId: "menu_QbCrZ8tJ_yWQvioyrHSk2", ingredientId: "ing_VnSA7QkJ0_4LDVFI3yeS7", qty: 150 },
    { menuId: "menu_QbCrZ8tJ_yWQvioyrHSk2", ingredientId: "ing_tuced4wkmWgCuzNSju3nV", qty: 17.5 },
    { menuId: "menu_i-MK6gLb8FbPcSu6KCm56", ingredientId: "ing_GjsQRQ8itV2kRy4nH1vot", qty: 180 },
    { menuId: "menu_khao_man_gai_nam_moo", ingredientId: "ing_dok_ngiao", qty: 5 },
    { menuId: "menu_khao_man_gai_special", ingredientId: "ing_leuat_moo", qty: 30 },
    { menuId: "menu_khao_man_gai_special", ingredientId: "ing_dok_ngiao", qty: 10 },
  ],
  ordersByDate: {},
};

let state = loadState();
let selectedDate = todayISO();
let activeTab = "pos";
let posCategory = "all";
let reportView = "daily";
let cart = [];
let editingPendingOrderId = null;

function loadState() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) return structuredClone(seed);
  try {
    return { ...structuredClone(seed), ...JSON.parse(raw) };
  } catch {
    return structuredClone(seed);
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function dailyOrders(date = selectedDate) {
  if (!state.ordersByDate[date]) state.ordersByDate[date] = [];
  return state.ordersByDate[date];
}

function menuById(id) {
  return state.menus.find((item) => item.id === id);
}

function ingredientById(id) {
  return state.ingredients.find((item) => item.id === id);
}

function recipeCost(menuId) {
  return state.recipes
    .filter((row) => row.menuId === menuId)
    .reduce((sum, row) => sum + number(row.qty) * number(ingredientById(row.ingredientId)?.costPerUnit), 0);
}

function orderCost(order) {
  return order.items.reduce((sum, item) => sum + recipeCost(item.menuId) * item.qty, 0);
}

function orderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function completedOrders(date = selectedDate) {
  return dailyOrders(date).filter((order) => order.status === "paid");
}

function allOrders() {
  return Object.entries(state.ordersByDate).flatMap(([date, orders]) => orders.map((order) => ({ ...order, date })));
}

function allPaidOrders() {
  return allOrders().filter((order) => order.status === "paid");
}

function dateKey(date, granularity = "day") {
  if (granularity === "year") return date.slice(0, 4);
  if (granularity === "month") return date.slice(0, 7);
  return date;
}

function ordersForPeriod(granularity = "day", anchor = selectedDate) {
  const key = dateKey(anchor, granularity);
  return allPaidOrders().filter((order) => dateKey(order.date || order.createdAt.slice(0, 10), granularity) === key);
}

function summarizeOrders(orders) {
  const sales = orders.reduce((sum, order) => sum + orderTotal(order), 0);
  const cost = orders.reduce((sum, order) => sum + orderCost(order), 0);
  const items = orders.flatMap((order) => order.items);
  return { sales, cost, grossProfit: sales - cost, orderCount: orders.length, itemCount: items.reduce((sum, item) => sum + item.qty, 0) };
}

function menuSalesRows(orders) {
  const rows = {};
  orders.flatMap((order) => order.items).forEach((item) => {
    if (!rows[item.menuId]) rows[item.menuId] = { menuId: item.menuId, name: item.name, qty: 0, sales: 0, cost: 0 };
    rows[item.menuId].qty += item.qty;
    rows[item.menuId].sales += item.price * item.qty;
    rows[item.menuId].cost += recipeCost(item.menuId) * item.qty;
  });
  return Object.values(rows).sort((a, b) => b.sales - a.sales);
}

function abcRows(orders) {
  const rows = menuSalesRows(orders);
  const totalSales = rows.reduce((sum, row) => sum + row.sales, 0) || 1;
  let cumulative = 0;
  return rows.map((row) => {
    cumulative += row.sales;
    const cumulativePct = (cumulative / totalSales) * 100;
    const abc = cumulativePct <= 80 ? "A" : cumulativePct <= 95 ? "B" : "C";
    return { ...row, cumulativePct, abc };
  });
}

function previousPeriodDate(granularity = "day", anchor = selectedDate) {
  const date = new Date(`${anchor}T00:00:00`);
  if (granularity === "year") date.setFullYear(date.getFullYear() - 1);
  else if (granularity === "month") date.setMonth(date.getMonth() - 1);
  else date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
}

function render() {
  document.getElementById("workDate").value = selectedDate;
  document.getElementById("currentDateLabel").textContent = thaiDate.format(new Date(`${selectedDate}T00:00:00`));
  renderSummary();
  renderTabs();
  renderActivePanel();
}

function renderSummary() {
  const paid = completedOrders();
  const sales = paid.reduce((sum, order) => sum + orderTotal(order), 0);
  const cost = paid.reduce((sum, order) => sum + orderCost(order), 0);
  const stockValue = state.ingredients.reduce((sum, item) => sum + item.stock * item.costPerUnit, 0);
  const lowStock = state.ingredients.filter((item) => number(item.stock) <= number(item.minStock)).length;
  const pending = dailyOrders().filter((order) => order.status === "pending").length;
  document.getElementById("summaryCards").innerHTML = [
    ["ยอดขาย", money(sales)],
    ["ออเดอร์ชำระแล้ว", paid.length.toLocaleString("th-TH")],
    ["ต้นทุนตาม SOP", money(cost)],
    ["บิลรอชำระ", pending.toLocaleString("th-TH"), "pending"],
    ["มูลค่าสต็อก / ใกล้หมด", `${money(stockValue)} / ${lowStock}`],
  ]
    .map(([label, value, action]) => `<article class="summary-card ${action ? "action-card" : ""}" ${action ? `data-open-tab="${action}"` : ""}><span>${label}</span><strong>${value}</strong></article>`)
    .join("");
}

function renderTabs() {
  document.querySelectorAll(".tab").forEach((button) => button.classList.toggle("active", button.dataset.tab === activeTab));
  document.querySelectorAll(".panel").forEach((panel) => panel.classList.toggle("active", panel.id === `tab-${activeTab}`));
}

function renderActivePanel() {
  const renderers = {
    pos: renderPOS,
    food: () => renderMenuManager("food"),
    drinks: () => renderMenuManager("drink"),
    ingredients: renderIngredients,
    pending: renderPending,
    reports: renderReports,
    sop: renderSOP,
  };
  renderers[activeTab]();
}

function renderPOS() {
  const categories = ["all", ...new Set(state.menus.filter((item) => item.active).map((item) => item.category))];
  const menuItems = state.menus.filter((item) => item.active && (posCategory === "all" || item.category === posCategory));
  const pending = dailyOrders().filter((order) => order.status === "pending");
  document.getElementById("tab-pos").innerHTML = `
    ${pending.length ? `
      <section class="pending-strip">
        <div>
          <strong>มี ${pending.length.toLocaleString("th-TH")} บิลรอชำระ</strong>
          <span>กดเพื่อชำระเงินหรือสั่งอาหาร/เครื่องดื่มเพิ่มจากบิลเดิม</span>
        </div>
        <button class="primary-btn" data-open-tab="pending" type="button">เปิดออเดอร์รอชำระ</button>
      </section>
    ` : ""}
    <div class="work-grid">
      <section class="section">
        <div class="section-header">
          <div><h2>สั่งออเดอร์</h2><p class="muted">เลือกเมนูเพื่อเพิ่มเข้าตะกร้า</p></div>
        </div>
        <div class="subtabs">
          ${categories.map((cat) => `<button class="subtab ${cat === posCategory ? "active" : ""}" data-pos-category="${cat}" type="button">${cat === "all" ? "ทั้งหมด" : cat}</button>`).join("")}
        </div>
        <div class="menu-grid">
          ${menuItems.map(renderMenuCardForSale).join("") || `<div class="empty">ยังไม่มีเมนูในหมวดนี้</div>`}
        </div>
      </section>
      <aside class="section">
        <div class="section-header"><h2>ตะกร้า</h2><button class="ghost-btn" data-clear-cart type="button">ล้าง</button></div>
        ${renderCart()}
      </aside>
    </div>
  `;
}

function renderMenuCardForSale(item) {
  const cost = recipeCost(item.id);
  return `
    <article class="menu-card">
      <strong>${item.name}</strong>
      <span class="pill">${item.type === "food" ? "อาหาร" : "เครื่องดื่ม"} · ${item.category}</span>
      <span class="price">${money(item.price)}</span>
      <span class="muted">ต้นทุน SOP ${money(cost)} · กำไร ${money(item.price - cost)}</span>
      <div class="card-actions"><button class="primary-btn" data-add-cart="${item.id}" type="button">+ เพิ่ม</button></div>
    </article>
  `;
}

function renderCart() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cost = cart.reduce((sum, item) => sum + recipeCost(item.menuId) * item.qty, 0);
  const pendingOrder = editingPendingOrderId ? dailyOrders().find((order) => order.id === editingPendingOrderId) : null;
  const selectedOrderType = pendingOrder?.orderType || "นั่งรับประทาน";
  const tableName = pendingOrder?.tableName || "";
  const orderTypes = ["นั่งรับประทาน", "กลับบ้าน", "เดลิเวอรี่"];
  return `
    <div class="field">
      <label>ประเภทออเดอร์</label>
      <select id="orderType">
        ${orderTypes.map((type) => `<option ${type === selectedOrderType ? "selected" : ""}>${type}</option>`).join("")}
      </select>
    </div>
    <div class="field">
      <label>โต๊ะ / ชื่อลูกค้า</label>
      <input id="tableName" placeholder="เช่น โต๊ะ 1 หรือ คุณเอ" value="${tableName.replaceAll('"', "&quot;")}" />
    </div>
    <div class="cart-list">
      ${cart.map(renderCartItem).join("") || `<div class="empty">ยังไม่มีรายการ</div>`}
    </div>
    <div class="totals">
      <div class="total-row"><span>ต้นทุน</span><strong>${money(cost)}</strong></div>
      <div class="total-row grand"><span>รวม</span><strong>${money(subtotal)}</strong></div>
    </div>
    <div class="field">
      <label>วิธีชำระเงิน</label>
      <select id="paymentMethod">
        <option value="">รอชำระ</option>
        <option>เงินสด</option>
        <option>โอนเงิน</option>
        <option>บัตรเครดิต</option>
      </select>
    </div>
    <div class="toolbar">
      <button class="primary-btn" data-create-order="paid" ${cart.length ? "" : "disabled"} type="button">${editingPendingOrderId ? "บันทึกและชำระเงิน" : "ชำระเงินทันที"}</button>
      <button class="blue-btn" data-create-order="pending" ${cart.length ? "" : "disabled"} type="button">${editingPendingOrderId ? "บันทึกบิลรอชำระ" : "พักบิลรอชำระ"}</button>
    </div>
  `;
}

function renderCartItem(item) {
  return `
    <div class="cart-item">
      <div><strong>${item.name}</strong><p class="muted">${money(item.price)} x ${item.qty}</p></div>
      <div class="qty-controls">
        <button class="icon-btn" data-cart-dec="${item.menuId}" type="button">−</button>
        <strong>${item.qty}</strong>
        <button class="icon-btn" data-cart-inc="${item.menuId}" type="button">+</button>
        <button class="danger-btn" data-cart-remove="${item.menuId}" type="button">ลบ</button>
      </div>
    </div>
  `;
}

function renderMenuManager(type) {
  const label = type === "food" ? "อาหาร" : "เครื่องดื่ม";
  const items = state.menus.filter((item) => item.type === type);
  document.getElementById(`tab-${type === "food" ? "food" : "drinks"}`).innerHTML = `
    <section class="section">
      <div class="section-header">
        <div><h2>จัดการเมนู${label}</h2><p class="muted">เพิ่ม แก้ไข ลบ และกำหนดราคาขายได้ครบ</p></div>
        <button class="primary-btn" data-menu-add="${type}" type="button">+ เพิ่มเมนู</button>
      </div>
      <table class="data-table">
        <thead><tr><th>เมนู</th><th>หมวด</th><th>ราคา</th><th>ต้นทุน SOP</th><th>สถานะ</th><th>จัดการ</th></tr></thead>
        <tbody>
          ${items.map((item) => `
            <tr>
              <td><strong>${item.name}</strong></td>
              <td>${item.category}</td>
              <td>${money(item.price)}</td>
              <td>${money(recipeCost(item.id))}</td>
              <td>${item.active ? "เปิดขาย" : "ปิดขาย"}</td>
              <td>
                <button class="warn-btn" data-menu-edit="${item.id}" type="button">แก้ไข</button>
                <button class="danger-btn" data-menu-delete="${item.id}" type="button">ลบ</button>
              </td>
            </tr>
          `).join("") || `<tr><td colspan="6"><div class="empty">ยังไม่มีข้อมูล</div></td></tr>`}
        </tbody>
      </table>
    </section>
  `;
}

function renderIngredients() {
  document.getElementById("tab-ingredients").innerHTML = `
    <section class="section">
      <div class="section-header">
        <div><h2>วัตถุดิบ</h2><p class="muted">แก้ไขต้นทุน หน่วย และจำนวนคงเหลือของอาหาร/เครื่องดื่ม</p></div>
        <button class="primary-btn" data-ingredient-add type="button">+ เพิ่มวัตถุดิบ</button>
      </div>
      <table class="data-table">
        <thead><tr><th>วัตถุดิบ</th><th>ประเภท</th><th>ต้นทุนต่อหน่วย</th><th>สต็อก</th><th>ขั้นต่ำ</th><th>จัดการ</th></tr></thead>
        <tbody>
          ${state.ingredients.map((item) => `
            <tr>
              <td><strong>${item.name}</strong><p class="muted">หน่วย: ${item.unit}</p></td>
              <td>${item.type === "food" ? "อาหาร" : "เครื่องดื่ม"}</td>
              <td>${money(item.costPerUnit)}</td>
              <td>${number(item.stock).toLocaleString("th-TH")} ${item.unit}</td>
              <td>${number(item.minStock).toLocaleString("th-TH")} ${item.unit}</td>
              <td>
                <button class="warn-btn" data-ingredient-edit="${item.id}" type="button">แก้ไข</button>
                <button class="danger-btn" data-ingredient-delete="${item.id}" type="button">ลบ</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>
  `;
}

function renderPending() {
  const pending = dailyOrders().filter((order) => order.status === "pending");
  const total = pending.reduce((sum, order) => sum + orderTotal(order), 0);
  document.getElementById("tab-pending").innerHTML = `
    <section class="section">
      <div class="section-header">
        <div><h2>ออเดอร์รอชำระ</h2><p class="muted">เลือกบิลเพื่อชำระเงิน สั่งเพิ่ม หรือยกเลิก</p></div>
        <div class="pending-total"><span>มูลค่ารอชำระ</span><strong>${money(total)}</strong></div>
      </div>
      <div class="pending-help">
        <strong>วิธีใช้งาน</strong>
        <span>กด “+ สั่งเพิ่ม” เพื่อกลับไปหน้าเมนูพร้อมรายการเดิมในตะกร้า หรือกด “ชำระเงิน” เพื่อปิดบิลทันที</span>
      </div>
      <div class="order-list pending-grid">
        ${pending.map(renderPendingOrder).join("") || `<div class="empty">ไม่มีออเดอร์รอชำระในวันที่เลือก</div>`}
      </div>
    </section>
  `;
}

function renderPendingOrder(order) {
  return `
    <article class="order-row pending-order-card">
      <div>
        <div class="order-meta">
          <span class="pill">รอชำระ</span>
          <span>#${order.id.slice(-5)}</span>
        </div>
        <h3>${order.tableName || "ไม่ระบุโต๊ะ/ลูกค้า"}</h3>
        <p class="muted">${order.orderType}</p>
        <ul class="compact-list">
          ${order.items.map((item) => `<li><span>${item.name} x${item.qty}</span><strong>${money(item.price * item.qty)}</strong></li>`).join("")}
        </ul>
        <p class="order-total"><strong>${money(orderTotal(order))}</strong><span>ต้นทุน ${money(orderCost(order))}</span></p>
      </div>
      <div class="toolbar">
        <button class="blue-btn" data-order-add-more="${order.id}" type="button">+ สั่งเพิ่ม</button>
        <button class="primary-btn" data-order-pay="${order.id}" type="button">ชำระเงิน</button>
        <button class="danger-btn" data-order-cancel="${order.id}" type="button">ยกเลิก</button>
      </div>
    </article>
  `;
}

function renderReports() {
  const views = [
    ["daily", "ยอดขายรายวัน"],
    ["monthly", "รายเดือน"],
    ["yearly", "รายปี"],
    ["drinks", "ยอดขายเครื่องดื่ม"],
    ["abc", "ABC Analysis"],
    ["comparison", "Comparison"],
    ["gross", "กำไรขั้นต้น"],
    ["stock", "วัตถุดิบคงเหลือ"],
  ];
  const content = {
    daily: renderSalesReport("day"),
    monthly: renderSalesReport("month"),
    yearly: renderSalesReport("year"),
    drinks: renderDrinkReport(),
    abc: renderABCReport(),
    comparison: renderComparisonReport(),
    gross: renderGrossProfitReport(),
    stock: renderStockReport(),
  }[reportView];
  document.getElementById("tab-reports").innerHTML = `
    <section class="section">
      <div class="section-header">
        <div><h2>รายงานวิเคราะห์ร้าน</h2><p class="muted">เลือกมุมมองรายงานจากยอดขาย ต้นทุน กำไร และวัตถุดิบ</p></div>
      </div>
      <div class="subtabs report-tabs">
        ${views.map(([id, label]) => `<button class="subtab ${reportView === id ? "active" : ""}" data-report-view="${id}" type="button">${label}</button>`).join("")}
      </div>
      ${content}
    </section>
  `;
}

function renderSalesReport(granularity) {
  const orders = ordersForPeriod(granularity);
  const summary = summarizeOrders(orders);
  const rows = menuSalesRows(orders);
  const label = granularity === "day" ? "วันที่เลือก" : granularity === "month" ? "เดือนที่เลือก" : "ปีที่เลือก";
  return `
    ${renderReportCards(summary)}
    <h3 class="report-title">ยอดขายตามเมนูใน${label}</h3>
    ${renderMenuSalesTable(rows)}
  `;
}

function renderDrinkReport() {
  const orders = ordersForPeriod("day");
  const drinkOrders = orders.map((order) => ({ ...order, items: order.items.filter((item) => menuById(item.menuId)?.type === "drink") })).filter((order) => order.items.length);
  const rows = menuSalesRows(drinkOrders);
  return `
    ${renderReportCards(summarizeOrders(drinkOrders))}
    <h3 class="report-title">ยอดขายรายเครื่องดื่ม</h3>
    ${renderMenuSalesTable(rows)}
  `;
}

function renderABCReport() {
  const rows = abcRows(ordersForPeriod("month"));
  return `
    <div class="report-note">ABC Analysis ใช้ยอดขายเดือนที่เลือก: A = เมนูที่สร้างยอดขายสะสม 80% แรก, B = 80-95%, C = ที่เหลือ</div>
    <table class="data-table">
      <thead><tr><th>Class</th><th>เมนู</th><th>จำนวน</th><th>ยอดขาย</th><th>สะสม</th></tr></thead>
      <tbody>${rows.map((row) => `
        <tr>
          <td><span class="abc abc-${row.abc.toLowerCase()}">${row.abc}</span></td>
          <td><strong>${row.name}</strong></td>
          <td>${row.qty.toLocaleString("th-TH")}</td>
          <td>${money(row.sales)}</td>
          <td>${row.cumulativePct.toFixed(1)}%</td>
        </tr>
      `).join("") || `<tr><td colspan="5"><div class="empty">ยังไม่มีข้อมูลสำหรับ ABC Analysis</div></td></tr>`}</tbody>
    </table>
  `;
}

function renderComparisonReport() {
  const current = summarizeOrders(ordersForPeriod("day"));
  const previous = summarizeOrders(ordersForPeriod("day", previousPeriodDate("day")));
  const diff = current.sales - previous.sales;
  const pct = previous.sales ? (diff / previous.sales) * 100 : 0;
  return `
    <div class="report-grid">
      <article class="report-card"><span>ยอดขายวันที่เลือก</span><strong>${money(current.sales)}</strong></article>
      <article class="report-card"><span>ยอดขายวันก่อนหน้า</span><strong>${money(previous.sales)}</strong></article>
      <article class="report-card"><span>เปลี่ยนแปลง</span><strong>${money(diff)}</strong><small>${pct.toFixed(1)}%</small></article>
    </div>
    <table class="data-table">
      <thead><tr><th>ตัวชี้วัด</th><th>วันที่เลือก</th><th>วันก่อนหน้า</th><th>ส่วนต่าง</th></tr></thead>
      <tbody>
        ${comparisonRow("จำนวนออเดอร์", current.orderCount, previous.orderCount, false)}
        ${comparisonRow("จำนวนสินค้า", current.itemCount, previous.itemCount, false)}
        ${comparisonRow("ยอดขาย", current.sales, previous.sales, true)}
        ${comparisonRow("กำไรขั้นต้น", current.grossProfit, previous.grossProfit, true)}
      </tbody>
    </table>
  `;
}

function renderGrossProfitReport() {
  const orders = ordersForPeriod("month");
  const summary = summarizeOrders(orders);
  const margin = summary.sales ? (summary.grossProfit / summary.sales) * 100 : 0;
  return `
    <div class="report-grid">
      <article class="report-card"><span>ยอดขายเดือนนี้</span><strong>${money(summary.sales)}</strong></article>
      <article class="report-card"><span>ต้นทุน SOP</span><strong>${money(summary.cost)}</strong></article>
      <article class="report-card"><span>กำไรขั้นต้น</span><strong>${money(summary.grossProfit)}</strong><small>Margin ${margin.toFixed(1)}%</small></article>
    </div>
    ${renderMenuSalesTable(menuSalesRows(orders))}
  `;
}

function renderStockReport() {
  const rows = [...state.ingredients].sort((a, b) => (a.stock - a.minStock) - (b.stock - b.minStock));
  return `
    <table class="data-table">
      <thead><tr><th>สถานะ</th><th>วัตถุดิบ</th><th>ประเภท</th><th>คงเหลือ</th><th>ขั้นต่ำ</th><th>มูลค่า</th></tr></thead>
      <tbody>${rows.map((item) => {
        const status = number(item.stock) <= number(item.minStock) ? "ต้องเติม" : "ปกติ";
        return `<tr>
          <td><span class="stock-status ${status === "ต้องเติม" ? "danger" : ""}">${status}</span></td>
          <td><strong>${item.name}</strong><p class="muted">${money(item.costPerUnit)} / ${item.unit}</p></td>
          <td>${item.type === "food" ? "อาหาร" : "เครื่องดื่ม"}</td>
          <td>${number(item.stock).toLocaleString("th-TH")} ${item.unit}</td>
          <td>${number(item.minStock).toLocaleString("th-TH")} ${item.unit}</td>
          <td>${money(number(item.stock) * number(item.costPerUnit))}</td>
        </tr>`;
      }).join("")}</tbody>
    </table>
  `;
}

function renderReportCards(summary) {
  return `
    <div class="report-grid">
      <article class="report-card"><span>ยอดขายรวม</span><strong>${money(summary.sales)}</strong></article>
      <article class="report-card"><span>ต้นทุนรวม</span><strong>${money(summary.cost)}</strong></article>
      <article class="report-card"><span>กำไรขั้นต้น</span><strong>${money(summary.grossProfit)}</strong></article>
    </div>
  `;
}

function renderMenuSalesTable(rows) {
  return `
    <table class="data-table">
      <thead><tr><th>เมนู</th><th>จำนวน</th><th>ยอดขาย</th><th>ต้นทุน</th><th>กำไร</th></tr></thead>
      <tbody>${rows.map((row) => `
        <tr>
          <td><strong>${row.name}</strong></td>
          <td>${row.qty.toLocaleString("th-TH")}</td>
          <td>${money(row.sales)}</td>
          <td>${money(row.cost)}</td>
          <td>${money(row.sales - row.cost)}</td>
        </tr>
      `).join("") || `<tr><td colspan="5"><div class="empty">ยังไม่มีออเดอร์ที่ชำระแล้ว</div></td></tr>`}</tbody>
    </table>
  `;
}

function comparisonRow(label, current, previous, isMoney) {
  const diff = current - previous;
  const format = (value) => isMoney ? money(value) : value.toLocaleString("th-TH");
  return `<tr><td><strong>${label}</strong></td><td>${format(current)}</td><td>${format(previous)}</td><td>${format(diff)}</td></tr>`;
}

function renderSOP() {
  document.getElementById("tab-sop").innerHTML = `
    <section class="section">
      <div class="section-header">
        <div><h2>SOP สูตรและต้นทุน</h2><p class="muted">กำหนดวัตถุดิบที่ใช้ต่อเมนูเพื่อคำนวณต้นทุนอัตโนมัติ</p></div>
        <button class="primary-btn" data-recipe-add type="button">+ เพิ่มสูตร</button>
      </div>
      <table class="data-table">
        <thead><tr><th>เมนู</th><th>วัตถุดิบ</th><th>ปริมาณ</th><th>ต้นทุนบรรทัด</th><th>จัดการ</th></tr></thead>
        <tbody>
          ${state.recipes.map((row, index) => {
            const ingredient = ingredientById(row.ingredientId);
            return `
              <tr>
                <td><strong>${menuById(row.menuId)?.name || "เมนูที่ถูกลบ"}</strong></td>
                <td>${ingredient?.name || "วัตถุดิบที่ถูกลบ"}</td>
                <td>${row.qty} ${ingredient?.unit || ""}</td>
                <td>${money(number(row.qty) * number(ingredient?.costPerUnit))}</td>
                <td>
                  <button class="warn-btn" data-recipe-edit="${index}" type="button">แก้ไข</button>
                  <button class="danger-btn" data-recipe-delete="${index}" type="button">ลบ</button>
                </td>
              </tr>
            `;
          }).join("") || `<tr><td colspan="5"><div class="empty">ยังไม่มีสูตร</div></td></tr>`}
        </tbody>
      </table>
    </section>
  `;
}

function addToCart(menuId) {
  const menu = menuById(menuId);
  const existing = cart.find((item) => item.menuId === menuId);
  if (existing) existing.qty += 1;
  else cart.push({ menuId, name: menu.name, price: number(menu.price), qty: 1 });
  render();
}

function createOrder(status) {
  if (!cart.length) return;
  const paymentMethod = document.getElementById("paymentMethod")?.value || "";
  const existingOrder = editingPendingOrderId ? dailyOrders().find((order) => order.id === editingPendingOrderId) : null;
  const order = existingOrder || {
    id: uid(),
    createdAt: new Date().toISOString(),
    date: selectedDate,
    status: "pending",
    orderType: document.getElementById("orderType")?.value || "นั่งรับประทาน",
    tableName: document.getElementById("tableName")?.value || "",
  };
  order.status = status;
  order.orderType = document.getElementById("orderType")?.value || order.orderType;
  order.tableName = document.getElementById("tableName")?.value || order.tableName;
  order.paymentMethod = status === "paid" ? paymentMethod || "เงินสด" : "";
  order.items = structuredClone(cart);
  if (!existingOrder) dailyOrders().push(order);
  if (status === "paid") consumeStock(order);
  cart = [];
  editingPendingOrderId = null;
  saveState();
  render();
}

function consumeStock(order) {
  order.items.forEach((item) => {
    state.recipes.filter((row) => row.menuId === item.menuId).forEach((row) => {
      const ingredient = ingredientById(row.ingredientId);
      if (ingredient) ingredient.stock = Math.max(0, number(ingredient.stock) - number(row.qty) * item.qty);
    });
  });
}

function openMenuModal(type, item = null) {
  openModal(`${item ? "แก้ไข" : "เพิ่ม"}เมนู${type === "food" ? "อาหาร" : "เครื่องดื่ม"}`, [
    field("name", "ชื่อเมนู", item?.name || "", "text"),
    field("category", "หมวด", item?.category || (type === "food" ? "อาหาร" : "กาแฟเย็น"), "text"),
    ...(type === "drink" ? [selectField("drinkKind", "ประเภทเครื่องดื่ม", item?.drinkKind || "cold", [["hot", "ร้อน"], ["cold", "เย็น"]])] : []),
    field("price", "ราคาขาย", item?.price || 0, "number"),
    selectField("active", "สถานะ", String(item?.active ?? true), [
      ["true", "เปิดขาย"],
      ["false", "ปิดขาย"],
    ]),
  ], (values) => {
    const next = { name: values.name, category: values.category, drinkKind: values.drinkKind || "", price: number(values.price), active: values.active === "true" };
    if (item) Object.assign(item, next);
    else state.menus.push({ id: uid(), type, ...next });
    saveState();
    render();
  });
}

function openIngredientModal(item = null) {
  openModal(`${item ? "แก้ไข" : "เพิ่ม"}วัตถุดิบ`, [
    field("name", "ชื่อวัตถุดิบ", item?.name || "", "text"),
    selectField("type", "ประเภท", item?.type || "drink", [
      ["drink", "เครื่องดื่ม"],
      ["food", "อาหาร"],
    ]),
    field("unit", "หน่วย", item?.unit || "", "text"),
    field("packageSize", "ขนาดแพ็ก", item?.packageSize || 0, "number"),
    field("packagePrice", "ราคาแพ็ก", item?.packagePrice || 0, "number"),
    field("costPerUnit", "ต้นทุนต่อหน่วย", item?.costPerUnit || 0, "number"),
    field("stock", "จำนวนคงเหลือ", item?.stock || 0, "number"),
    field("minStock", "ขั้นต่ำแจ้งเตือน", item?.minStock || 0, "number"),
  ], (values) => {
    const next = {
      name: values.name,
      type: values.type,
      unit: values.unit,
      packageSize: number(values.packageSize),
      packagePrice: number(values.packagePrice),
      costPerUnit: number(values.costPerUnit),
      stock: number(values.stock),
      minStock: number(values.minStock),
    };
    if (item) Object.assign(item, next);
    else state.ingredients.push({ id: uid(), ...next });
    saveState();
    render();
  });
}

function openRecipeModal(index = null) {
  const row = index === null ? null : state.recipes[index];
  openModal(`${row ? "แก้ไข" : "เพิ่ม"}สูตร SOP`, [
    selectField("menuId", "เมนู", row?.menuId || state.menus[0]?.id, state.menus.map((item) => [item.id, `${item.name} (${item.type === "food" ? "อาหาร" : "เครื่องดื่ม"})`])),
    selectField("ingredientId", "วัตถุดิบ", row?.ingredientId || state.ingredients[0]?.id, state.ingredients.map((item) => [item.id, `${item.name} / ${item.unit}`])),
    field("qty", "ปริมาณที่ใช้ต่อ 1 เมนู", row?.qty || 1, "number"),
  ], (values) => {
    const next = { menuId: values.menuId, ingredientId: values.ingredientId, qty: number(values.qty) };
    if (row) state.recipes[index] = next;
    else state.recipes.push(next);
    saveState();
    render();
  });
}

function field(name, label, value, type) {
  return `<div class="field"><label for="${name}">${label}</label><input id="${name}" name="${name}" type="${type}" step="0.001" value="${String(value).replaceAll('"', "&quot;")}" required /></div>`;
}

function selectField(name, label, value, options) {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <select id="${name}" name="${name}">
        ${options.map(([optionValue, optionLabel]) => `<option value="${optionValue}" ${String(optionValue) === String(value) ? "selected" : ""}>${optionLabel}</option>`).join("")}
      </select>
    </div>
  `;
}

function openModal(title, fields, onSubmit) {
  const backdrop = document.getElementById("modalBackdrop");
  const form = document.getElementById("modalForm");
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalFields").innerHTML = `<div class="form-grid">${fields.join("")}</div>`;
  backdrop.classList.remove("hidden");
  form.onsubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    onSubmit(values);
    closeModal();
  };
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}

document.addEventListener("click", (event) => {
  const openTabTarget = event.target.closest("[data-open-tab]");
  if (openTabTarget) {
    activeTab = openTabTarget.dataset.openTab;
    render();
    return;
  }
  const target = event.target.closest("button");
  if (!target) return;
  const tab = target.dataset.tab;
  if (tab) {
    activeTab = tab;
    render();
  }
  if (target.dataset.reportView) {
    reportView = target.dataset.reportView;
    render();
  }
  if (target.dataset.posCategory) {
    posCategory = target.dataset.posCategory;
    render();
  }
  if (target.dataset.addCart) addToCart(target.dataset.addCart);
  if (target.dataset.cartInc) addToCart(target.dataset.cartInc);
  if (target.dataset.cartDec) {
    const item = cart.find((row) => row.menuId === target.dataset.cartDec);
    if (item) item.qty -= 1;
    cart = cart.filter((row) => row.qty > 0);
    render();
  }
  if (target.dataset.cartRemove) {
    cart = cart.filter((row) => row.menuId !== target.dataset.cartRemove);
    render();
  }
  if (target.dataset.clearCart !== undefined) {
    cart = [];
    editingPendingOrderId = null;
    render();
  }
  if (target.dataset.createOrder) createOrder(target.dataset.createOrder);
  if (target.dataset.menuAdd) openMenuModal(target.dataset.menuAdd);
  if (target.dataset.menuEdit) openMenuModal(menuById(target.dataset.menuEdit).type, menuById(target.dataset.menuEdit));
  if (target.dataset.menuDelete && confirm("ลบเมนูนี้? สูตร SOP ที่เกี่ยวข้องจะถูกลบด้วย")) {
    state.menus = state.menus.filter((item) => item.id !== target.dataset.menuDelete);
    state.recipes = state.recipes.filter((row) => row.menuId !== target.dataset.menuDelete);
    saveState();
    render();
  }
  if (target.dataset.ingredientAdd !== undefined) openIngredientModal();
  if (target.dataset.ingredientEdit) openIngredientModal(ingredientById(target.dataset.ingredientEdit));
  if (target.dataset.ingredientDelete && confirm("ลบวัตถุดิบนี้? สูตร SOP ที่เกี่ยวข้องจะถูกลบด้วย")) {
    state.ingredients = state.ingredients.filter((item) => item.id !== target.dataset.ingredientDelete);
    state.recipes = state.recipes.filter((row) => row.ingredientId !== target.dataset.ingredientDelete);
    saveState();
    render();
  }
  if (target.dataset.orderAddMore) {
    const order = dailyOrders().find((item) => item.id === target.dataset.orderAddMore);
    cart = structuredClone(order.items);
    editingPendingOrderId = order.id;
    activeTab = "pos";
    render();
  }
  if (target.dataset.orderPay) {
    const order = dailyOrders().find((item) => item.id === target.dataset.orderPay);
    order.status = "paid";
    order.paymentMethod = "เงินสด";
    consumeStock(order);
    saveState();
    render();
  }
  if (target.dataset.orderCancel) {
    state.ordersByDate[selectedDate] = dailyOrders().filter((item) => item.id !== target.dataset.orderCancel);
    saveState();
    render();
  }
  if (target.dataset.recipeAdd !== undefined) openRecipeModal();
  if (target.dataset.recipeEdit) openRecipeModal(Number(target.dataset.recipeEdit));
  if (target.dataset.recipeDelete && confirm("ลบสูตรบรรทัดนี้?")) {
    state.recipes.splice(Number(target.dataset.recipeDelete), 1);
    saveState();
    render();
  }
  if (target.id === "modalClose" || target.id === "modalCancel") closeModal();
  if (target.id === "todayBtn") {
    selectedDate = todayISO();
    cart = [];
    editingPendingOrderId = null;
    render();
  }
});

document.getElementById("workDate").addEventListener("change", (event) => {
  selectedDate = event.target.value || todayISO();
  cart = [];
  editingPendingOrderId = null;
  render();
});

document.getElementById("modalBackdrop").addEventListener("click", (event) => {
  if (event.target.id === "modalBackdrop") closeModal();
});

render();
