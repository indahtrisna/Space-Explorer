// Garis penghubung + efek sorot lapisan bumi
(function createBumiLines() {
  const svg = document.getElementById("bumi-lines");
  const image = document.querySelector(".bumi_image");
  const layers = document.querySelectorAll(".layer");
  if (!svg || !image || layers.length === 0) return;

  // Titik awal tiap garis di gambar bumi 
  const anchors = [
    { x: 80, y: 28 },   
    { x: 81, y: 45 },   
    { x: 76, y: 59 },   
    { x: 63, y: 61 }    
  ];

  // namescape untuk membuat elemen svg
  const NS = "http://www.w3.org/2000/svg";
  svg.style.overflow = "visible";

  function draw() {
    svg.innerHTML = "";
    const base = svg.getBoundingClientRect();
    const img = image.getBoundingClientRect();

    layers.forEach((layer, i) => {
      const a = anchors[i];
      const box = layer.getBoundingClientRect();
      if (!a || box.left <= img.right) return;   
    
      const x1 = img.left - base.left + (img.width * a.x) / 100;
      const y1 = img.top - base.top + (img.height * a.y) / 100;
      const x2 = box.left - base.left;
      const y2 = box.top - base.top + box.height / 2;

      const group = document.createElementNS(NS, "g");
      group.setAttribute("class", "bumi_line");

      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", x1);
      line.setAttribute("y1", y1);
      line.setAttribute("x2", x2);
      line.setAttribute("y2", y2);

      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("cx", x1);
      dot.setAttribute("cy", y1);
      dot.setAttribute("r", 4);

      group.append(line, dot);
      svg.appendChild(group);
    });
  }

  layers.forEach((layer, i) => {
    const toggle = (on) => {
      layer.classList.toggle("is-active", on);
      const group = svg.querySelectorAll(".bumi_line")[i];
      if (group) group.classList.toggle("is-active", on);
    };
    layer.addEventListener("mouseenter", () => toggle(true));
    layer.addEventListener("mouseleave", () => toggle(false));
    layer.addEventListener("click", () => toggle(!layer.classList.contains("is-active")));
  });

  if (image.complete) draw();
  else image.addEventListener("load", draw);
  if (document.fonts) document.fonts.ready.then(draw);
  window.addEventListener("resize", draw);
})();