const EMAIL = "satriyakusumaw38@gmail.com";
const WA_NUMBER = "6281238251817";
const WA_DISPLAY = "0812 3825 1817";

// Toggle ikon Mode Malam / Mode Siang
const themeBtn = document.getElementById("theme-toggle-btn");
const rootEl = document.documentElement;

function setTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("cv-theme", theme);
  } catch {
    // Abaikan jika storage diblokir
  }
  if (themeBtn) {
    const isDark = theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute("title", isDark ? "Ganti ke Mode Siang" : "Ganti ke Mode Malam");
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("cv-theme");
} catch {
  savedTheme = null;
}
const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
setTheme(savedTheme || (prefersLight ? "light" : "dark"));

themeBtn?.addEventListener("click", () => {
  const current = rootEl.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
});

// Copy email di Hero
const copyBtn = document.getElementById("copy-email-btn");
const feedback = document.getElementById("copy-feedback");

copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    feedback.textContent = `Email tersalin: ${EMAIL}`;
  } catch {
    feedback.textContent = `Salin manual: ${EMAIL}`;
  }
});

// Filter proyek
const items = document.querySelectorAll("#project-grid .item");
document.querySelectorAll(".section-head .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    document.querySelectorAll(".section-head .chip").forEach((c) => c.classList.toggle("active", c === chip));
    items.forEach((item) => {
      item.hidden = !(filter === "all" || item.dataset.category === filter);
    });
  });
});

// Fallback foto profil jika assets/profile.jpg belum ada
const avatar = document.querySelector(".avatar");
avatar?.addEventListener("error", () => {
  const fallback = document.createElement("div");
  fallback.className = "avatar-fallback";
  fallback.textContent = avatar.dataset.fallback || "SW";
  avatar.replaceWith(fallback);
});

// Fallback logo pengalaman & pendidikan jika file belum ada
document.querySelectorAll(".exp-logo").forEach((img) => {
  img.addEventListener("error", () => {
    const fallback = document.createElement("div");
    fallback.className = "exp-logo-fallback";
    fallback.textContent = img.dataset.fallback || "EXP";
    img.replaceWith(fallback);
  });
});

document.querySelectorAll(".edu-logo").forEach((img) => {
  img.addEventListener("error", () => {
    const fallback = document.createElement("div");
    fallback.className = "edu-logo-fallback";
    fallback.textContent = img.dataset.fallback || "EDU";
    img.replaceWith(fallback);
  });
});

// Form Hubungi Saya (Gmail & WhatsApp)
const nameInput = document.getElementById("sender-name");
const roleInput = document.getElementById("sender-role");
const msgInput = document.getElementById("sender-message");
const formFeedback = document.getElementById("form-feedback");

function getMessagePayload() {
  const sender = nameInput?.value.trim() || "";
  const role = roleInput?.value.trim() || "";
  const message = msgInput?.value.trim() || "";

  if (!sender || !message) {
    if (formFeedback) formFeedback.textContent = "Mohon isi Nama/Perusahaan dan Pesan terlebih dahulu.";
    return null;
  }

  const subject = role
    ? `Kontak Portofolio — ${role} (${sender})`
    : `Kontak Portofolio — ${sender}`;

  const body = [
    "Halo Satriya,",
    "",
    message,
    "",
    `Dari: ${sender}${role ? ` (${role})` : ""}`,
  ].join("\n");

  return { subject, body };
}

document.getElementById("send-gmail-btn")?.addEventListener("click", () => {
  const payload = getMessagePayload();
  if (!payload) return;

  const url =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(EMAIL)}` +
    `&su=${encodeURIComponent(payload.subject)}` +
    `&body=${encodeURIComponent(payload.body)}`;

  window.open(url, "_blank", "noopener,noreferrer");
  if (formFeedback) formFeedback.textContent = "Membuka Gmail...";
});

document.getElementById("send-wa-btn")?.addEventListener("click", () => {
  const payload = getMessagePayload();
  if (!payload) return;

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(payload.body)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  if (formFeedback) formFeedback.textContent = "Membuka WhatsApp...";
});

document.getElementById("copy-email-contact-btn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    if (formFeedback) formFeedback.textContent = `Email tersalin: ${EMAIL}`;
  } catch {
    if (formFeedback) formFeedback.textContent = `Salin manual: ${EMAIL}`;
  }
});

document.getElementById("copy-wa-contact-btn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(WA_DISPLAY);
    if (formFeedback) formFeedback.textContent = `Nomor WA tersalin: ${WA_DISPLAY}`;
  } catch {
    if (formFeedback) formFeedback.textContent = `Salin manual: ${WA_DISPLAY}`;
  }
});

// Tahun otomatis
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());