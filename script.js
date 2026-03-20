/* Simple i18n helper (default: English). */

const I18N = {
  en: {
    navHome: "Home Page",
    navProducts: "The Products",
    navContact: "Contact Us",
    tagline:
      "Global sourcing, trading, and supply—connecting reliable manufacturers with buyers worldwide.",
    aboutTitle: "About Us",
    aboutBody:
      "Sean Sourcing Trading Firm is a procurement and trading partner focused on quality, cost-efficiency, and dependable delivery. We help businesses source the right goods with clear communication from inquiry to shipment.",
    servicesTitle: "Services",
    advantagesTitle: "Advantages",
    contactTitle: "Contact Us",
    contactBody:
      "Send us your requirements and we will respond promptly with availability, pricing, and next steps.",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    wechatLabel: "WeChat",
    contactCta: "Jump to products we do",
    productInquire: "Inquire",
    placeholderLang: "Language",
    contactFormTitle: "Quick Inquiry",
    formName: "Your Name",
    formEmail: "Your Email",
    formMessage: "What do you need?",
    formSend: "Send Message",
    noteReplace:
      "Tip: Replace the placeholder contact details with your real ones (phone, WeChat ID, email).",
  },
  zh: {
    // Keep the site in English by default; this is provided as an example translation.
    navHome: "主页",
    navProducts: "产品",
    navContact: "联系我们",
    tagline:
      "全球采购、贸易与供货——连接可靠制造商与全球买家。",
    aboutTitle: "关于我们",
    aboutBody:
      "Sean Sourcing Trading Firm 是一家专注于质量、成本效率与准时交付的采购与贸易合作伙伴。我们帮助企业从询价到出货全程保持清晰沟通，找到合适的产品。",
    servicesTitle: "服务",
    advantagesTitle: "优势",
    contactTitle: "联系我们",
    contactBody:
      "请发送您的需求，我们将及时回复产品信息、价格与下一步安排。",
    emailLabel: "邮箱",
    whatsappLabel: "WhatsApp",
    wechatLabel: "微信",
    contactCta: "查看我们做的产品",
    productInquire: "咨询",
    placeholderLang: "语言",
    contactFormTitle: "快速咨询",
    formName: "您的称呼",
    formEmail: "您的邮箱",
    formMessage: "您需要什么？",
    formSend: "发送信息",
    noteReplace: "提示：把占位联系方式替换为您的真实信息（电话、微信号、邮箱）。",
  },
};

// Per-subcategory product configuration.
// Key 对应 products.html 里每个 subItem 的 data-subcat 值。
// 以后你只需要改这里的 label / price / image 文本即可。
const PRODUCT_CONFIG = {
  "industrial-metals-alloy-steel": [
    { label: "Alloy steel bar",   price: "USD 600 - 800 / MT", image: "images/eggs.jpg" },
    { label: "Alloy steel plate", price: "USD 650 - 900 / MT", image: "images/industrial-metals-alloy-steel-2.jpg" },
    { label: "Alloy steel billet",price: "USD 550 - 750 / MT", image: "images/industrial-metals-alloy-steel-3.jpg" },
  ],
  "industrial-metals-carbon-steel": [
    { label: "Hot rolled coil",   price: "USD 480 - 620 / MT", image: "images/industrial-metals-carbon-steel-1.jpg" },
    { label: "Cold rolled coil",  price: "USD 520 - 680 / MT", image: "images/industrial-metals-carbon-steel-2.jpg" },
    { label: "Wire rod / rebar",  price: "USD 460 - 610 / MT", image: "images/industrial-metals-carbon-steel-3.jpg" },
  ],
  "industrial-metals-stainless": [
    { label: "Stainless coil",  price: "USD 1,600 - 1,950 / MT", image: "images/industrial-metals-stainless-1.jpg" },
    { label: "Stainless sheet", price: "USD 1,550 - 1,900 / MT", image: "images/industrial-metals-stainless-2.jpg" },
    { label: "Stainless pipe",  price: "USD 1,650 - 2,050 / MT", image: "images/industrial-metals-stainless-3.jpg" },
  ],
  "industrial-metals-aluminum": [
    { label: "Aluminum coil",     price: "USD 2,000 - 2,400 / MT", image: "images/industrial-metals-aluminum-1.jpg" },
    { label: "Aluminum sheet",    price: "USD 2,050 - 2,450 / MT", image: "images/industrial-metals-aluminum-2.jpg" },
    { label: "Aluminum profiles", price: "USD 2,100 - 2,600 / MT", image: "images/industrial-metals-aluminum-3.jpg" },
  ],
  "industrial-metals-copper": [
    { label: "Copper cathode", price: "On LME basis",          image: "images/industrial-metals-copper-1.jpg" },
    { label: "Copper rod",     price: "On LME basis",          image: "images/industrial-metals-copper-2.jpg" },
    { label: "Copper scrap",   price: "Negotiable by grade",   image: "images/industrial-metals-copper-3.jpg" },
  ],
  "industrial-metals-brass": [
    { label: "Brass bar",     price: "USD 3,500 - 4,200 / MT", image: "images/industrial-metals-brass-1.jpg" },
    { label: "Brass sheet",   price: "USD 3,600 - 4,300 / MT", image: "images/industrial-metals-brass-2.jpg" },
    { label: "Brass fittings",price: "To be quoted",           image: "images/industrial-metals-brass-3.jpg" },
  ],
  "industrial-metals-zinc": [
    { label: "Zinc ingot",        price: "On LME basis",        image: "images/industrial-metals-zinc-1.jpg" },
    { label: "Galvanized coil",   price: "USD 750 - 1,050 / MT",image: "images/industrial-metals-zinc-2.jpg" },
    { label: "Galvanized sheet",  price: "USD 720 - 980 / MT",  image: "images/industrial-metals-zinc-3.jpg" },
  ],
  "industrial-metals-nickel": [
    { label: "Nickel plate", price: "On LME basis",       image: "images/industrial-metals-nickel-1.jpg" },
    { label: "Nickel alloy", price: "Negotiable",         image: "images/industrial-metals-nickel-2.jpg" },
    { label: "Nickel scrap", price: "By grade / assay",   image: "images/industrial-metals-nickel-3.jpg" },
  ],
  "industrial-metals-titanium": [
    { label: "Titanium plate", price: "To be quoted", image: "images/industrial-metals-titanium-1.jpg" },
    { label: "Titanium tube",  price: "To be quoted", image: "images/industrial-metals-titanium-2.jpg" },
    { label: "Titanium bar",   price: "To be quoted", image: "images/industrial-metals-titanium-3.jpg" },
  ],
  "industrial-metals-metal-scrap": [
    { label: "Mixed metal scrap",  price: "By container / MT", image: "images/industrial-metals-metal-scrap-1.jpg" },
    { label: "Non‑ferrous scrap",  price: "On LME basis",      image: "images/industrial-metals-metal-scrap-2.jpg" },
    { label: "Customized mix",     price: "Negotiable",        image: "images/industrial-metals-metal-scrap-3.jpg" },
  ],
  // 其它子类目如暂时不想填，可以不写，会自动用默认价格模板。
};

function getPageType() {
  const page = (document.body.dataset.page || "").toLowerCase();
  return page;
}

function setActiveNav(pageType) {
  const map = {
    home: "navHome",
    products: "navProducts",
    contact: "navContact",
  };
  const activeKey = map[pageType] || "navHome";
  document.querySelectorAll("nav a[data-i18n-key]").forEach((a) => {
    const key = a.getAttribute("data-i18n-key");
    a.classList.toggle("active", key === activeKey);
  });
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;

  document.querySelectorAll("[data-i18n-key]").forEach((el) => {
    const key = el.getAttribute("data-i18n-key");
    if (dict[key]) el.textContent = dict[key];
  });
}

function initLanguageSwitcher() {
  const select = document.getElementById("langSelect");
  if (!select) return;

  const saved = localStorage.getItem("lang");
  const lang = saved || select.value || "en";
  select.value = lang;
  applyLanguage(lang);

  select.addEventListener("change", () => {
    const next = select.value;
    localStorage.setItem("lang", next);
    applyLanguage(next);
  });
}

function initProductGalleries() {
  if (getPageType() !== "products") return;

  const items = document.querySelectorAll(".subItem");
  items.forEach((item) => {
    const subcat = item.getAttribute("data-subcat") || "";
    const gallery = item.querySelector(".subGallery");
    if (!gallery) return;

    const config = PRODUCT_CONFIG[subcat] || [
      { label: "Sample A", price: "USD 10 - 50", image: "images/default-1.jpg" },
      { label: "Sample B", price: "USD 60 - 120", image: "images/default-2.jpg" },
      { label: "Sample C", price: "USD 150 - 300", image: "images/default-3.jpg" },
    ];

    const row = document.createElement("div");
    row.className = "imgRow";

    config.forEach((itemCfg, i) => {
      const card = document.createElement("div");
      card.className = "productImgCard";

      const link = document.createElement("a");
      link.href = `contact.html?subcat=${encodeURIComponent(
        subcat
      )}&offer=${i + 1}#contact`;

      const frame = document.createElement("div");
      frame.className = "imgFrame";

      const img = document.createElement("img");
      img.src = itemCfg.image || "images/default.jpg";
      img.alt = itemCfg.label || "Product image";
      frame.appendChild(img);

      const bar = document.createElement("div");
      bar.className = "priceBar";

      const left = document.createElement("div");
      const priceEl = document.createElement("div");
      priceEl.className = "price";
      priceEl.textContent = itemCfg.price;
      const tiny = document.createElement("div");
      tiny.className = "tiny";
      tiny.textContent = itemCfg.label;
      left.appendChild(priceEl);
      left.appendChild(tiny);

      const right = document.createElement("div");
      right.className = "tiny";
      right.textContent = "Click to contact";

      bar.appendChild(left);
      bar.appendChild(right);

      link.appendChild(frame);
      link.appendChild(bar);
      card.appendChild(link);
      row.appendChild(card);
    });

    gallery.appendChild(row);

    // Click behavior: show only this subcategory's gallery.
    const titleEl = item.querySelector(".subTitle");
    if (titleEl) {
      titleEl.addEventListener("click", () => {
        const allGalleries = document.querySelectorAll(".subItem .subGallery");
        allGalleries.forEach((g) => {
          if (g !== gallery) g.style.display = "none";
        });
        const isVisible = gallery.style.display === "block";
        gallery.style.display = isVisible ? "none" : "block";
      });
    }
  });
}

function init() {
  initLanguageSwitcher();
  setActiveNav(getPageType());

  initProductGalleries();

  // Default action for form (no backend): show a friendly message.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thanks! Your message is ready to be sent. (This demo has no backend—please contact via WhatsApp/WeChat/Email.)");
    });
  }
}

document.addEventListener("DOMContentLoaded", init);

