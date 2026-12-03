
const translations = {
  fa: {
    navHome: "خانه",
    navShop: "فروشگاه",
    navGames: "بازی‌ها",
    navAbout: "درباره ما",
    cart: "سبد خرید",
    heroTag: "یک تجربه متفاوت از خرید",
    heroTitle: "خرید کن، بازی کن، <span>جایزه ببر!</span>",
    heroText: "به دنیای PLAYORA خوش آمدی؛ جایی که خرید کردن فقط شروع ماجراست.",
    shopNow: "شروع خرید",
    playNow: "بازی کن",
    statOne: "خرید متفاوت",
    statTwo: "بازی هیجان‌انگیز",
    statThree: "جایزه‌های جذاب",
    shopTag: "منتخب PLAYORA",
    shopTitle: "محصولات محبوب",
    shopSubtitle: "چیزهایی که حال و هوایت را عوض می‌کنند.",
    gameTag: "PLAY & WIN",
    gameTitle: "شانس خودت رو امتحان کن!",
    gameText: "گردونه را بچرخان و شانس برنده شدن تخفیف و جایزه‌های ویژه را داشته باش.",
    spinButton: "چرخاندن گردونه",
    aboutTag: "درباره PLAYORA",
    aboutTitle: "اینجا خرید، یک ماجراجویی است.",
    aboutText: "PLAYORA ترکیبی از خرید آنلاین، سرگرمی و تجربه‌های تعاملی است. ما اینجاییم تا هر بار که به ما سر می‌زنی، یک اتفاق تازه منتظرت باشد.",
    footerText: "خرید کن. بازی کن. کشف کن.",
    add: "افزودن به سبد",
    added: "به سبد خرید اضافه شد!",
    cartEmpty: "سبد خریدت هنوز خالی است.",
    spinning: "گردونه در حال چرخش است...",
    prizes: [
      "۱۰٪ تخفیف برنده شدی!",
      "۲۰ امتیاز مجازی گرفتی!",
      "ارسال رایگان برنده شدی!",
      "این بار نشد؛ دوباره تلاش کن!",
      "۱۵٪ تخفیف برنده شدی!",
      "۵۰ امتیاز مجازی گرفتی!",
      "۵٪ تخفیف برنده شدی!",
      "یک هدیه شگفت‌انگیز برنده شدی!"
    ],
    products: [
      ["هدفون بی‌سیم", "صدایی شفاف و طراحی مدرن"],
      ["ساعت هوشمند", "همراه همیشگی روزهای تو"],
      ["عینک آفتابی", "استایلی متفاوت و خاص"],
      ["اسپیکر قابل حمل", "موسیقی در هر زمان و مکان"]
    ]
  },

  en: {
    navHome: "Home",
    navShop: "Shop",
    navGames: "Games",
    navAbout: "About",
    cart: "Cart",
    heroTag: "A different shopping experience",
    heroTitle: "Shop, Play, <span>Win Prizes!</span>",
    heroText: "Welcome to PLAYORA, where shopping is only the beginning.",
    shopNow: "Start Shopping",
    playNow: "Play Now",
    statOne: "Unique Shopping",
    statTwo: "Fun Games",
    statThree: "Awesome Rewards",
    shopTag: "PLAYORA PICKS",
    shopTitle: "Popular Products",
    shopSubtitle: "Discover things that match your vibe.",
    gameTag: "PLAY & WIN",
    gameTitle: "Try Your Luck!",
    gameText: "Spin the wheel for a chance to win discounts and special rewards.",
    spinButton: "Spin the Wheel",
    aboutTag: "ABOUT PLAYORA",
    aboutTitle: "Shopping Is an Adventure Here.",
    aboutText: "PLAYORA combines online shopping, entertainment and interactive experiences. Every visit brings something new to discover.",
    footerText: "Shop. Play. Discover.",
    add: "Add to Cart",
    added: "Added to your cart!",
    cartEmpty: "Your cart is still empty.",
    spinning: "The wheel is spinning...",
    prizes: [
      "You won 10% OFF!",
      "You earned 20 virtual points!",
      "You won FREE SHIPPING!",
      "Not this time. Try again!",
      "You won 15% OFF!",
      "You earned 50 virtual points!",
      "You won 5% OFF!",
      "You won a mystery gift!"
    ],
    products: [
      ["Wireless Headphones", "Clear sound, modern design"],
      ["Smart Watch", "Your everyday companion"],
      ["Sunglasses", "A bold and unique style"],
      ["Portable Speaker", "Music wherever you go"]
    ]
  }
};

const productData = [
  { icon: "🎧", price: "$49", background: "#fce8f0" },
  { icon: "⌚", price: "$89", background: "#e8e5ff" },
  { icon: "🕶️", price: "$35", background: "#fff0d8" },
  { icon: "🔊", price: "$59", background: "#dcf8f3" }
];

let currentLanguage = "fa";
let cartCount = Number(localStorage.getItem("playoraCartCount")) || 0;
let isSpinning = false;
let currentRotation = 0;

const languageBtn = document.getElementById("languageBtn");
const productGrid = document.getElementById("productGrid");
const cartCountElement = document.getElementById("cartCount");
const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const prizeMessage = document.getElementById("prizeMessage");
const cartBtn = document.getElementById("cartBtn");
const toast = document.getElementById("toast");

function updateLanguage() {
  const words = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

  document.body.classList.toggle("lang-en", currentLanguage === "en");

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (words[key] !== undefined) {
      element.innerHTML = words[key];
    }
  });

  languageBtn.textContent = currentLanguage === "fa" ? "EN" : "FA";

  renderProducts();
}

function renderProducts() {
  const words = translations[currentLanguage];

  productGrid.innerHTML = productData.map((product, index) => `
    <article class="product-card">
      <div class="product-art" style="background:${product.background}">
        ${product.icon}
      </div>
      <h3>${words.products[index][0]}</h3>
      <p>${words.products[index][1]}</p>
      <div class="product-bottom">
        <span class="product-price">${product.price}</span>
        <button class="add-btn" data-product="${index}">
          ${words.add}
        </button>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-product]");

  if (!button) return;

  cartCount++;
  cartCountElement.textContent = cartCount;
  localStorage.setItem("playoraCartCount", cartCount);

  showToast(translations[currentLanguage].added);
});

cartCountElement.textContent = cartCount;

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";
  updateLanguage();
});

cartBtn.addEventListener("click", () => {
  if (cartCount === 0) {
    showToast(translations[currentLanguage].cartEmpty);
  } else {
    const message = currentLanguage === "fa"
      ? `تعداد ${cartCount} محصول به سبدت اضافه شده است.`
      : `${cartCount} item(s) added to your cart.`;

    showToast(message);
  }
});

spinBtn.addEventListener("click", () => {
  if (isSpinning) return;

  isSpinning = true;
  spinBtn.disabled = true;
  prizeMessage.textContent = translations[currentLanguage].spinning;

  const prizeIndex = Math.floor(Math.random() * 8);
  const segmentAngle = 360 / 8;
  const prizeCenter = prizeIndex * segmentAngle + segmentAngle / 2;

  const extraRotation =
    360 * 5 + ((360 - ((currentRotation + prizeCenter) % 360)) % 360);

  currentRotation += extraRotation;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    prizeMessage.textContent =
      translations[currentLanguage].prizes[prizeIndex];

    isSpinning = false;
    spinBtn.disabled = false;
  }, 4700);
});

updateLanguage();
