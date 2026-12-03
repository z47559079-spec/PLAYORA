
const introScreen = document.getElementById("introScreen");
const mainSite = document.getElementById("mainSite");
const enterButton = document.getElementById("enterButton");
const countdownElement = document.getElementById("countdown");
const loadingProgress = document.getElementById("loadingProgress");

let remainingSeconds = 5;
let hasEntered = false;
let currentLanguage = "fa";
let wheelRotation = 0;

function enterStore() {
  if (hasEntered) return;

  hasEntered = true;
  clearInterval(countdownTimer);

  introScreen.classList.add("hide");
  mainSite.classList.add("show");

  document.body.style.overflow = "auto";

  setTimeout(() => {
    introScreen.style.display = "none";
  }, 1100);
}

const countdownTimer = setInterval(() => {
  remainingSeconds--;

  countdownElement.textContent = remainingSeconds;
  loadingProgress.style.width =
    ((5 - remainingSeconds) / 5 * 100) + "%";

  if (remainingSeconds <= 0) {
    enterStore();
  }
}, 1000);

enterButton.addEventListener("click", enterStore);

document.body.style.overflow = "hidden";

/* PRODUCTS */

const products = [
  { nameFa: "هدفون بی‌سیم", nameEn: "Wireless Headphones", price: "۱,۸۵۰,۰۰۰ تومان", priceEn: "$59", icon: "🎧" },
  { nameFa: "ساعت هوشمند", nameEn: "Smart Watch", price: "۲,۴۵۰,۰۰۰ تومان", priceEn: "$79", icon: "⌚" },
  { nameFa: "کنسول بازی", nameEn: "Gaming Console", price: "۵,۹۰۰,۰۰۰ تومان", priceEn: "$189", icon: "🎮" },
  { nameFa: "اسپیکر بلوتوثی", nameEn: "Bluetooth Speaker", price: "۱,۲۰۰,۰۰۰ تومان", priceEn: "$39", icon: "🔊" },
  { nameFa: "عینک هوشمند", nameEn: "Smart Glasses", price: "۳,۴۰۰,۰۰۰ تومان", priceEn: "$109", icon: "🕶️" },
  { nameFa: "پاوربانک", nameEn: "Power Bank", price: "۹۵۰,۰۰۰ تومان", priceEn: "$29", icon: "🔋" }
];

let cartCount = 0;

function renderProducts() {
  const productGrid = document.getElementById("productGrid");

  productGrid.innerHTML = products.map((product, index) => `
    <article class="product-card">
      <div class="product-image">${product.icon}</div>
      <h3>${currentLanguage === "fa" ? product.nameFa : product.nameEn}</h3>
      <p class="product-price">
        ${currentLanguage === "fa" ? product.price : product.priceEn}
      </p>
      <button onclick="addToCart(${index})">
        ${currentLanguage === "fa" ? "افزودن به سبد خرید" : "Add to Cart"}
      </button>
    </article>
  `).join("");
}

function addToCart(index) {
  cartCount++;
  showToast(
    currentLanguage === "fa"
      ? "محصول به سبد خرید اضافه شد!"
      : "Product added to cart!"
  );
}

function showToast(message) {
  let toast = document.getElementById("playoraToast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "playoraToast";
    toast.style.cssText = `
      position: fixed;
      bottom: 25px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2000;
      padding: 14px 25px;
      border-radius: 30px;
      background: linear-gradient(100deg,#8144ed,#ef3d9b);
      color: white;
      box-shadow: 0 0 25px #a344ff55;
      font-size: 13px;
    `;
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(toast.hideTimer);
  toast.hideTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 2200);
}

/* LANGUAGE */

const languageButton = document.getElementById("languageButton");

function changeLanguage() {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";
  document.body.classList.toggle("lang-en", currentLanguage === "en");

  document.querySelectorAll("[data-fa][data-en]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });

  languageButton.textContent = currentLanguage === "fa" ? "EN" : "FA";

  renderProducts();
}

languageButton.addEventListener("click", changeLanguage);

/* SPIN WHEEL */

const spinButton = document.getElementById("spinButton");
const wheel = document.getElementById("wheel");
const prizeResult = document.getElementById("prizeResult");

const prizes = [
  "۱۰٪ تخفیف",
  "۲۰٪ تخفیف",
  "شانس دوباره",
  "۵٪ تخفیف",
  "ارسال رایگان",
  "جایزه ویژه",
  "۱۵٪ تخفیف",
  "شانس دوباره"
];

let spinning = false;

spinButton.addEventListener("click", () => {
  if (spinning) return;

  spinning = true;
  spinButton.disabled = true;

  const prizeIndex = Math.floor(Math.random() * prizes.length);
  const segmentAngle = 360 / prizes.length;

  const targetAngle = 360 - (prizeIndex * segmentAngle + segmentAngle / 2);

  wheelRotation += 360 * 5 + targetAngle;

  wheel.style.transform = `rotate(${wheelRotation}deg)`;

  prizeResult.textContent =
    currentLanguage === "fa" ? "در حال چرخش..." : "Spinning...";

  setTimeout(() => {
    prizeResult.textContent =
      currentLanguage === "fa"
        ? "🎉 جایزه تو: " + prizes[prizeIndex]
        : "🎉 Your prize: " + prizes[prizeIndex];

    spinning = false;
    spinButton.disabled = false;
  }, 4000);
});

renderProducts();
