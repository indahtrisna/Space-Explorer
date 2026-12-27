//  bintang dekorasi secara acak 
(function createStars() {
  const container = document.getElementById("stars");
  if (!container) return;

  const total = 14;

  for (let i = 0; i < total; i++) {
    const star = document.createElement("span");
    star.className = "star";

    const size = 8 + Math.random() * 10; 
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    container.appendChild(star);
  }
})();

// Tombol "Mulai Jelajahi" 
const btnStart = document.getElementById("btn-start");
const menu = document.getElementById("tata surya");

if (btnStart && menu) {
  btnStart.addEventListener("click", (e) => {
    e.preventDefault();
    menu.scrollIntoView({ behavior: "smooth", block: "end" });
  });
}


