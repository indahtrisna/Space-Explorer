//garis orbit pada halaman tata surya
(function createOrbits(){
  const orbits = document.getElementById("orbits");
  if(!orbits) return;

  const radii = [175, 245, 305, 365, 450, 540, 610, 700];
  const centerX = 99;
  const centerY = 243;
  const ratio = 0.72;

  orbits.innerHTML = radii
    .map((r) => `<ellipse cx="${centerX}" cy="${centerY}" rx="${r}" ry="${r * ratio}"/>`)
    .join("");
})();

//klik objek untuk membuka page sesuai objek
(function linkObjects(){
  const bendaLangit = ["bulan", "asteroid", "komet", "meteor", "satelit", "galaksi"];
  
  function cariObjek(e) {
    return [...document.querySelectorAll(".solar .body")].find((objek) =>
      [...objek.querySelectorAll("img, figcaption")].some((el) => {
        const r = el.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right &&
               e.clientY >= r.top && e.clientY <= r.bottom;
      })
    );
  }
  // membuka halaman sesuai objek yang diklik
  document.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const objek = cariObjek(e);
    if (!objek) return;

    const nama = objek.querySelector("figcaption").textContent.trim().toLowerCase();
    const halaman = bendaLangit.includes(nama) ? "benda-langit.html" : "planet.html";
    window.location.href = `${halaman}#${nama}`;
  }, true);

  document.addEventListener("mousemove", (e) => {
    document.body.style.cursor = cariObjek(e) ? "pointer" : "";
  });
})();