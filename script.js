const container = document.getElementById("container");

const total = 100;
const words = [];
const phrase = "I love you";

function heart(t) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y:
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t),
  };
}

for (let i = 0; i < total; i++) {
  const el = document.createElement("div");
  el.className = "word";
  el.innerText = phrase;

  container.appendChild(el);

  words.push({
    el: el,
    t: (i / total) * Math.PI * 2
  });
}

let offset = 0;

function animate() {
  offset += 0.0012;

  words.forEach((w) => {
    let pos = heart(w.t + offset);

    let x = window.innerWidth / 2 + pos.x * 15;
    let y = window.innerHeight / 2 - pos.y * 15;

    w.el.style.left = x + "px";
    w.el.style.top = y + "px";
  });

  requestAnimationFrame(animate);
}

animate();