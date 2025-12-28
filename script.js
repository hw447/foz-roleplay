// PRELOADER
window.addEventListener("load", () => {
  document.getElementById("preloader").style.display = "none";
});

// AUDIO
const audio = document.getElementById("ambient");
document.body.addEventListener("click", () => {
  audio.volume = 0.3;
  audio.play();
}, { once: true });

// PLAYERS ROBLOX REAIS
async function atualizarPlayers() {
  try {
    const universeId = "SEU_UNIVERSE_ID";
    const res = await fetch(
      `https://games.roblox.com/v1/games?universeIds=${universeId}`
    );
    const data = await res.json();
    document.getElementById("playersOnline").textContent =
      data.data[0].playing;
  } catch {
    document.getElementById("playersOnline").textContent = "offline";
  }
}

atualizarPlayers();
setInterval(atualizarPlayers, 30000);

// PARTÍCULAS INTERATIVAS
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let particles = [];
for (let i = 0; i < 150; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1.5
  });
}

canvas.addEventListener("mousemove", e => {
  particles.forEach(p => {
    const dx = p.x - e.clientX;
    const dy = p.y - e.clientY;
    if (Math.hypot(dx, dy) < 120) {
      p.x += dx * 0.04;
      p.y += dy * 0.04;
    }
  });
});

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "white";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();
