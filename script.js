


const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();

  const user = tg.initDataUnsafe?.user;

  if (user) {
    document.getElementById("userName").textContent =
      user.first_name || "Friend";
  }
}

// AUTOMATIC DAY AND NIGHT THEME
const savedTheme = localStorage.getItem("merry_theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const button = document.getElementById("themeButton");

  if (button) {
    button.textContent =
      theme === "dark" ? "☀ Day" : "☾ Night";
  }
}

applyTheme(savedTheme || (systemTheme.matches ? "dark" : "light"));

function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme");

  const next = current === "dark" ? "light" : "dark";

  localStorage.setItem("merry_theme", next);
  applyTheme(next);
}

// Follow phone theme until user manually chooses
systemTheme.addEventListener("change", function(event) {
  if (!localStorage.getItem("merry_theme")) {
    applyTheme(event.matches ? "dark" : "light");
  }
});

// SANTA POPUP
function closePopup() {
  document.getElementById("welcomePopup").style.display = "none";
}

window.addEventListener("load", function() {
  document.getElementById("welcomePopup").style.display = "flex";
});

// PAGE NAVIGATION
function showPage(page) {
  const content = document.getElementById("page");

  const pages = {
    home: `
      <h3>Welcome to MERRY EARN</h3>
      <p>Your earning journey starts here.</p>
    `,
    tasks: `
      <h3>Available Tasks</h3>
      <p>New earning opportunities will appear here.</p>
    `,
    referrals: `
      <h3>Referral Centre</h3>
      <p>Invite friends and earn rewards.</p>
      <button onclick="shareApp()">Invite Friends</button>
    `,
    wallet: `
      <h3>My Wallet</h3>
      <p>Your available balance is ₦0.00.</p>
    `,
    withdraw: `
      <h3>Withdrawals</h3>
      <p>Request your earnings when eligible.</p>
    `,
    history: `
      <h3>Transaction History</h3>
      <p>Your transactions will appear here.</p>
    `,
    support: `
      <h3>Customer Support</h3>
      <p>Contact our support team for assistance.</p>
    `
  };

  content.innerHTML = pages[page] || pages.home;

  if (tg) {
    tg.HapticFeedback.impactOccurred("light");
  }
}

// TELEGRAM SHARING
function shareApp() {
  if (tg) {
    tg.openTelegramLink(
      "https://t.me/share/url?url=" +
      encodeURIComponent("https://t.me/YOUR_BOT_USERNAME") +
      "&text=" +
      encodeURIComponent("Join MERRY EARN!")
    );
  } else {
    showNotification("Open the app inside Telegram to invite friends.");
  }
}

// NOTIFICATIONS
function showNotification(message) {
  const box = document.getElementById("notification");

  box.textContent = message;
  box.style.display = "block";

  setTimeout(function() {
    box.style.display = "none";
  }, 3500);
}
