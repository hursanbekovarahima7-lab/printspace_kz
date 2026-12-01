/* ============================================================
   PRINTSPACE.KZ — сайт логикасы
   Бағаны өзгерту: PRODUCTS тізімінде "price" (теңге) өзгертіңіз.
   price: 0  -> "Келісім бойынша"
   from: true -> "бастап" деп көрсетіледі
   unit: "pc" (дана) немесе "m" (метр)
   note -> бағаның астындағы ескертпе
   ============================================================ */

const WHATSAPP = "77775413011";

const T = {
  kk: {
    nav_catalog: "Қызметтер", nav_about: "Біз туралы", nav_contacts: "Байланыс",
    hero_title: "Идеяңызды сапалы баспа өніміне айналдырамыз!",
    hero_text: "Түркістан облысы: фото басып шығару, құжат, түптеу, стикерлер және жеке дизайн.",
    hero_btn1: "Қызметтерді көру", hero_btn2: "Байланысу",
    f1: "Әр тапсырысқа жеке көзқарас", f2: "Сапалы баспа, ұқыпты өңдеу",
    f3: "Заманауи дизайн", f4: "Талапқа сай дайындаймыз",
    catalog_title: "Қызметтер мен өнімдер",
    about_title: "Біз туралы",
    about_text: "PRINTSPACE.KZ — Түркістан облысында орналасқан басып шығару және дизайн қызметтерін ұсынатын жеке бизнес. Біздің негізгі бағытымыз — сапалы полиграфиялық өнімдер, фото басып шығару және жеке тапсырыспен дизайн жасау.",
    contacts_title: "Байланыс", city_label: "Орналасқан жері", city: "Түркістан облысы, Қазақстан",
    slogan: "идеяңызды сапалы баспа өніміне айналдырамыз!",
    cart_title: "Себет", cart_empty: "Себет бос",
    ph_name: "Атыңыз", ph_phone: "Телефон нөміріңіз", ph_comment: "Тапсырыс туралы ескерту (өлшем, мәтін, мерзім...)",
    order_btn: "WhatsApp арқылы тапсырыс беру",
    order_hint: "Тапсырыс WhatsApp-қа дайын мәтінмен ашылады — жіберу батырмасын басыңыз.",
    add: "Себетке қосу", price_ask: "Келісім бойынша", cur: "₸",
    unit_pc: "дана", unit_m: "метр",
    all: "Барлығы",
    msg_head: "Сәлем! PRINTSPACE.KZ сайтынан тапсырыс:", msg_name: "Аты", msg_phone: "Телефон", msg_comment: "Ескертпе",
    msg_total: "Шамамен жалпы (бағасы белгілілері бойынша)"
  },
  ru: {
    nav_catalog: "Услуги", nav_about: "О нас", nav_contacts: "Контакты",
    hero_title: "Превращаем вашу идею в качественную печатную продукцию!",
    hero_text: "Туркестанская область: печать фото, документов, переплёт, стикеры и индивидуальный дизайн.",
    hero_btn1: "Смотреть услуги", hero_btn2: "Связаться",
    f1: "Индивидуальный подход к каждому заказу", f2: "Качественная печать, аккуратная обработка",
    f3: "Современный дизайн", f4: "Делаем строго по вашим требованиям",
    catalog_title: "Услуги и продукция",
    about_title: "О нас",
    about_text: "PRINTSPACE.KZ — частный бизнес в Туркестанской области, предлагающий услуги печати и дизайна. Наше основное направление — качественная полиграфия, печать фото и индивидуальный дизайн под заказ.",
    contacts_title: "Контакты", city_label: "Расположение", city: "Туркестанская область, Казахстан",
    slogan: "превращаем вашу идею в качественную печатную продукцию!",
    cart_title: "Корзина", cart_empty: "Корзина пуста",
    ph_name: "Ваше имя", ph_phone: "Ваш телефон", ph_comment: "Комментарий к заказу (размер, текст, сроки...)",
    order_btn: "Заказать через WhatsApp",
    order_hint: "Откроется WhatsApp с готовым текстом заказа — нажмите «Отправить».",
    add: "В корзину", price_ask: "По договорённости", cur: "₸",
    unit_pc: "шт", unit_m: "м",
    all: "Все",
    msg_head: "Здравствуйте! Заказ с сайта PRINTSPACE.KZ:", msg_name: "Имя", msg_phone: "Телефон", msg_comment: "Комментарий",
    msg_total: "Примерный итог (по позициям с ценой)"
  }
};

const CATEGORIES = [
  { id: "photo",  kk: "Фото", ru: "Фото" },
  { id: "print",  kk: "Құжаттар", ru: "Документы" },
  { id: "bind",   kk: "Түптеу", ru: "Переплёт" },
  { id: "design", kk: "Дизайн", ru: "Дизайн" },
  { id: "gift",   kk: "Сыйлық", ru: "Подарки" }
];

const PRODUCTS = [
  { id: 1,  cat: "photo",  icon: "📸", price: 50,  unit: "pc",
    kk: ["Фото 10×15", "Глянц немесе мат қағаз, сапалы түс."],
    ru: ["Фото 10×15", "Глянцевая или матовая бумага, насыщенные цвета."] },
  { id: 2,  cat: "photo",  icon: "🖼️", price: 150, unit: "pc",
    kk: ["Фото A5", "Үлкен форматты фото басып шығару."],
    ru: ["Фото A5", "Печать фото формата A5."] },
  { id: 3,  cat: "photo",  icon: "🌄", price: 200, unit: "pc", from: true,
    note: { kk: "Бағасы қағаз түріне байланысты", ru: "Цена зависит от типа бумаги" },
    kk: ["Фото A4", "A4 форматындағы фото, жақсы сапа."],
    ru: ["Фото A4", "Фото формата A4 высокого качества."] },
  { id: 4,  cat: "photo",  icon: "✨", price: 250, unit: "pc",
    kk: ["Екіжақты глянц фото", "Екі жағы да глянц, альбомдар мен жинақтарға."],
    ru: ["Двусторонние глянцевые фото", "Глянец с обеих сторон — для альбомов и фотокниг."] },
  { id: 5,  cat: "photo",  icon: "🏷️", price: 200, unit: "pc",
    kk: ["Самоклейка фото", "Жабысқақ негіздегі фото және стикерлер."],
    ru: ["Фото на самоклейке", "Фото на клейкой основе и стикеры."] },
  { id: 6,  cat: "photo",  icon: "🛡️", price: 200, unit: "pc", from: true,
    note: { kk: "Бағасы парақ өлшеміне байланысты", ru: "Цена зависит от размера листа" },
    kk: ["Ламинатталған фото", "Ылғалдан және сызаттан қорғалған."],
    ru: ["Ламинированные фото", "Защита от влаги и царапин."] },
  { id: 7,  cat: "print",  icon: "📄", price: 20,  unit: "pc", from: true,
    note: { kk: "Көлемге қарай келісіледі", ru: "Обсуждается в зависимости от объёма" },
    kk: ["Ақ-қара басып шығару", "Құжаттар, рефераттар, конспектілер (1 бет)."],
    ru: ["Ч/б печать", "Документы, рефераты, конспекты (1 страница)."] },
  { id: 8,  cat: "print",  icon: "🎨", price: 0,
    kk: ["Түрлі түсті басып шығару", "Түрлі түсті құжаттар мен презентациялар."],
    ru: ["Цветная печать", "Цветные документы и презентации."] },
  { id: 9,  cat: "bind",   icon: "📚", price: 0,
    kk: ["Кітап, журнал, құжат түптеу", "Ұқыпты және берік түптеу."],
    ru: ["Переплёт книг, журналов, документов", "Аккуратный и прочный переплёт."] },
  { id: 10, cat: "gift",   icon: "🎀", price: 100, unit: "m",
    kk: ["Люкс сатин лента", "Жеке жазулы сатин ленталар."],
    ru: ["Люкс сатиновые ленты", "Атласные ленты с индивидуальной надписью."] },
  { id: 12, cat: "design", icon: "🔖", price: 50,  unit: "pc",
    kk: ["Жапсырмалар мен стикерлер", "Брендке, өнімге, сыйлыққа."],
    ru: ["Наклейки и стикеры", "Для бренда, товара, подарка."] },
  { id: 13, cat: "gift",   icon: "🎁", price: 1350, unit: "pc",
    kk: ["Kinder стиліндегі қаптама — үлкен", "Жеке тапсырыспен жасалатын сыйлық қаптамасы."],
    ru: ["Упаковка в стиле Kinder — большая", "Подарочная упаковка на заказ."] },
  { id: 15, cat: "gift",   icon: "🎁", price: 950, unit: "pc",
    kk: ["Kinder стиліндегі қаптама — кіші", "Жеке тапсырыспен жасалатын сыйлық қаптамасы."],
    ru: ["Упаковка в стиле Kinder — маленькая", "Подарочная упаковка на заказ."] },
  { id: 14, cat: "design", icon: "📖", price: 0,
    kk: ["Жеке журнал және фотожинақ", "Жеке дизайндағы журналдар мен фотожинақтар."],
    ru: ["Журналы и фотокниги на заказ", "Журналы и фотокниги в индивидуальном дизайне."] }
];

let lang = localStorage.getItem("ps_lang") || "kk";
let filter = "all";
let cart = JSON.parse(localStorage.getItem("ps_cart") || "[]");
// Жойылған өнімдер себетте қалып қойса, тазалау
cart = cart.filter(r => PRODUCTS.some(p => p.id === r.id));

const $ = (s) => document.querySelector(s);
const t = (k) => T[lang][k];

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  renderFilters(); renderProducts(); renderCart();
}

function priceText(p) {
  if (!(p.price > 0)) return t("price_ask");
  const n = p.price.toLocaleString("ru-RU") + " " + t("cur");
  const unit = p.unit === "m" ? t("unit_m") : t("unit_pc");
  let s;
  if (p.from) s = lang === "ru" ? `от ${n}` : `${n} бастап`;
  else s = n;
  return `${s} / ${unit}`;
}

function renderFilters() {
  const items = [{ id: "all", kk: T.kk.all, ru: T.ru.all }, ...CATEGORIES];
  $("#filters").innerHTML = items.map(c =>
    `<button data-cat="${c.id}" class="${filter === c.id ? "active" : ""}">${c[lang]}</button>`).join("");
  document.querySelectorAll("#filters button").forEach(b =>
    b.onclick = () => { filter = b.dataset.cat; renderFilters(); renderProducts(); });
}

function renderProducts() {
  const list = PRODUCTS.filter(p => filter === "all" || p.cat === filter);
  $("#products").innerHTML = list.map(p => `
    <div class="card">
      <div class="icon">${p.icon}</div>
      <h3>${p[lang][0]}</h3>
      <p>${p[lang][1]}</p>
      <div class="price">${priceText(p)}</div>
      ${p.note ? `<div class="note">${p.note[lang]}</div>` : ""}
      <button class="btn" data-add="${p.id}">${t("add")}</button>
    </div>`).join("");
  document.querySelectorAll("[data-add]").forEach(b => b.onclick = () => addToCart(+b.dataset.add));
}

function saveCart() { localStorage.setItem("ps_cart", JSON.stringify(cart)); }

function addToCart(id) {
  const row = cart.find(r => r.id === id);
  row ? row.qty++ : cart.push({ id, qty: 1 });
  saveCart(); renderCart(); openCart();
}

function renderCart() {
  const count = cart.reduce((s, r) => s + r.qty, 0);
  $("#cartCount").textContent = count;
  const box = $("#cartItems");
  if (!cart.length) { box.innerHTML = `<p class="cart-empty">${t("cart_empty")}</p>`; return; }
  box.innerHTML = cart.map(r => {
    const p = PRODUCTS.find(x => x.id === r.id);
    return `<div class="cart-row">
      <div class="t">${p.icon} ${p[lang][0]}</div>
      <div class="qty">
        <button data-dec="${r.id}">−</button><span>${r.qty}</span><button data-inc="${r.id}">+</button>
      </div>
      <button class="rm" data-rm="${r.id}">✕</button>
    </div>`;
  }).join("");
  box.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => changeQty(+b.dataset.inc, 1));
  box.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => changeQty(+b.dataset.dec, -1));
  box.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { cart = cart.filter(r => r.id !== +b.dataset.rm); saveCart(); renderCart(); });
}

function changeQty(id, d) {
  const row = cart.find(r => r.id === id);
  if (!row) return;
  row.qty += d;
  if (row.qty <= 0) cart = cart.filter(r => r.id !== id);
  saveCart(); renderCart();
}

function openCart()  { $("#cart").classList.add("show"); $("#overlay").classList.add("show"); }
function closeCart() { $("#cart").classList.remove("show"); $("#overlay").classList.remove("show"); }

$("#openCart").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#overlay").onclick = closeCart;
$("#burger").onclick = () => $("#nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a => a.onclick = () => $("#nav").classList.remove("open"));
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => {
  lang = b.dataset.lang; localStorage.setItem("ps_lang", lang); applyLang();
});

$("#orderForm").onsubmit = (e) => {
  e.preventDefault();
  if (!cart.length) { alert(t("cart_empty")); return; }
  let total = 0;
  const lines = cart.map((r, i) => {
    const p = PRODUCTS.find(x => x.id === r.id);
    if (p.price > 0) total += p.price * r.qty;
    return `${i + 1}. ${p[lang][0]} × ${r.qty}`;
  });
  let msg = `${t("msg_head")}\n\n${lines.join("\n")}\n`;
  if (total > 0) msg += `\n${t("msg_total")}: ${total.toLocaleString("ru-RU")} ${t("cur")}\n`;
  msg += `\n${t("msg_name")}: ${$("#cName").value}\n${t("msg_phone")}: ${$("#cPhone").value}`;
  const c = $("#cComment").value.trim();
  if (c) msg += `\n${t("msg_comment")}: ${c}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
};

applyLang();
