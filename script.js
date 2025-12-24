const btn = document.getElementById("surpriseBtn");
const giftArea = document.getElementById("giftArea");
const layer = document.getElementById("petal-layer");

let alreadyOpened = false;

function rand(min, max){
  return Math.random() * (max - min) + min;
}

function createPetal(){
  const p = document.createElement("div");
  p.className = "petal";

  // position
  const startX = rand(0, window.innerWidth);
  p.style.left = `${startX}px`;

  // size
  const size = rand(10, 18);
  p.style.width = `${size}px`;
  p.style.height = `${size}px`;

  // color (pink/purple/white vibes)
  const colors = ["#fb7185", "#f472b6", "#a855f7", "#fda4af", "#f5d0fe", "#ffffff"];
  p.style.background = colors[Math.floor(Math.random() * colors.length)];

  // animation duration
  const fallDur = rand(2.8, 5.2);
  const swayDur = rand(1.6, 2.8);
  const spinDur = rand(1.8, 3.4);

  p.style.animationDuration = `${fallDur}s, ${swayDur}s, ${spinDur}s`;
  p.style.animationDelay = `${rand(0, 0.6)}s, 0s, 0s`;

  // random rotate
  p.style.rotate = `${rand(0, 360)}deg`;

  layer.appendChild(p);

  // cleanup
  setTimeout(() => p.remove(), (fallDur + 1) * 1000);
}

function showerPetals(seconds = 4){
  const endAt = Date.now() + seconds * 1000;

  const interval = setInterval(() => {
    // create multiple petals per tick for "coklu" effect
    for(let i=0; i<8; i++) createPetal();

    if(Date.now() > endAt){
      clearInterval(interval);
    }
  }, 120);
}

btn.addEventListener("click", () => {
  if (alreadyOpened) {
    // repeat effect if wants
    showerPetals(3);
    return;
  }

  alreadyOpened = true;

  // petal rain
  showerPetals(5);

  // show gifts after a short delay
  setTimeout(() => {
    giftArea.classList.remove("hidden");
    // small extra petals when content appears
    showerPetals(2.5);
  }, 900);

  btn.textContent = " 🌸🌸🌸🌸🌸🌸🌸";
});
