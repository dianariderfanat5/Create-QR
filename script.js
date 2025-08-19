// Кыска күлкү тизмеси
const JOKES = [
  "instagram: https://www.instagram.com/_nehuya_sebe_/?utm_source=ig_web_button_share_sheet",
  "phone number: +996 220 55 79 82",
  "tiktok: NOT 404 ERROR ",
];

const $ = (sel) => document.querySelector(sel);

window.addEventListener("DOMContentLoaded", () => {
  const jokeEl = $("#joke");
  $("#jokeBtn").addEventListener("click", () => {
    const j = JOKES[Math.floor(Math.random() * JOKES.length)];
    jokeEl.textContent = j;
  });

  // Теманы алмаштыруу
  const themeBtn = $("#themeToggle");
  const saved = localStorage.getItem("kulku-theme");
  if (saved === "light") document.body.classList.add("light");
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("kulku-theme", document.body.classList.contains("light") ? "light" : "dark");
  });

  // QR генератор
  let qr; // QRCode инстансы
  const qrBox = $("#qrcode");
  const input = $("#qrText");
  const btn = $("#makeQR");
  const clearBtn = $("#clearQR");
  const dl = $("#downloadQR");

  function makeQR() {
    const text = input.value.trim();
    if (!text) {
      qrBox.innerHTML = '<span class="muted">Текст киргиз…</span>';
      dl.classList.add("hidden");
      return;
    }
    qrBox.innerHTML = ""; // тазалоо
    qr = new QRCode(qrBox, {
      text,
      width: 256,
      height: 256,
      correctLevel: QRCode.CorrectLevel.H
    });

    // Кичине убакыт күтөбүз, анткени китепкана SVG/Canvas кошот
    setTimeout(() => {
      // Canvas болсо – PNGге айлантып жүктөп берүү
      const canvas = qrBox.querySelector("canvas");
      const img = qrBox.querySelector("img");
      let url = null;
      if (canvas) url = canvas.toDataURL("image/png");
      else if (img) url = img.src;
      if (url) {
        dl.href = url;
        dl.classList.remove("hidden");
      } else {
        dl.classList.add("hidden");
      }
    }, 150);
  }

  btn.addEventListener("click", makeQR);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") makeQR();
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    qrBox.innerHTML = '<span class="muted">Текст киргиз…</span>';
    dl.classList.add("hidden");
  });
});
