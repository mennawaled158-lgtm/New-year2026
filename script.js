/* 💌 الرسائل */
const messages = [
  "2026 سنة أهدى وأقرب لنفسي 🤍",
  "سنة أسيب فيها اللي وجعني وأتمسك باللي يستاهل ✨",
  "يارب 2026 تكون مليانة راحة ونجاح وطمأنينة 🌿",
  "سنة أحقق فيها أحلامي واحدة واحدة 💫",
  "وأهم حاجة: قلبي يفضل سليم 💖"
  
];

let index = 0;
const letter = document.getElementById("letter");

function showMessage() {
  letter.innerText = messages[index];
}

function nextMessage() {
  index = (index + 1) % messages.length;
  showMessage();
}

function prevMessage() {
  index = (index - 1 + messages.length) % messages.length;
  showMessage();
}

showMessage();

/* ⏳ عدّاد من أول 2025 */
const start2025 = new Date("2026-01-01");

setInterval(() => {
  const now = new Date();
  const diff = now - start2025;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("counter").innerText =
    `اول يوم من 2026 ✨ `;
}, 1000);

/* 🎇 ألعاب نارية */
setInterval(() => {
  const firework = document.createElement("span");
  firework.innerHTML = "🎆";
  firework.style.left = Math.random() * 100 + "vw";
  firework.style.top = Math.random() * 100 + "vh";
  document.querySelector(".fireworks").appendChild(firework);

  setTimeout(() => {
    firework.remove();
  }, 2000);
}, 300);