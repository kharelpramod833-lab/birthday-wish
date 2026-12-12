const body = document.body;
const nameInput = document.getElementById("nameInput");
const nameLabel = document.querySelector(".name-field span");
const birthdayName = document.getElementById("birthdayName");
const birthdayMessage = document.getElementById("birthdayMessage");
const celebrateButton = document.getElementById("celebrateButton");
const genderButtons = document.querySelectorAll(".gender-button");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

const themes = {
  female: {
    label: "Her name",
    fallback: "Beautiful!",
    message: "May your day bloom with joy, laughter, and all the lovely surprises you deserve."
  },
  male: {
    label: "His name",
    fallback: "Champion!",
    message: "May this year bring you bigger dreams, great adventures, and countless reasons to celebrate."
  }
};

let activeTheme = "female";
let particles = [];

function setTheme(theme) {
  activeTheme = theme;
  body.classList.toggle("male", theme === "male");
  nameLabel.textContent = themes[theme].label;
  birthdayMessage.textContent = themes[theme].message;
  birthdayName.textContent = nameInput.value.trim()
    ? `${nameInput.value.trim()}!`
    : themes[theme].fallback;

  genderButtons.forEach((button) => {
    const selected = button.dataset.theme === theme;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-checked", String(selected));
  });
}

nameInput.addEventListener("input", () => {
  const name = nameInput.value.trim();
  birthdayName.textContent = name ? `${name}!` : themes[activeTheme].fallback;
});

genderButtons.forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.theme));
});

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function launchConfetti() {
  resizeCanvas();
  const colors = activeTheme === "male"
    ? ["#3e7d82", "#82aaa7", "#c8d6bd", "#e7c897", "#ffffff"]
    : ["#bd6d82", "#e2aebc", "#d8b69d", "#f2d98d", "#ffffff"];

  particles = Array.from({ length: 160 }, () => ({
    x: window.innerWidth * (.15 + Math.random() * .7),
    y: window.innerHeight * (.25 + Math.random() * .15),
    vx: (Math.random() - .5) * 12,
    vy: -5 - Math.random() * 9,
    gravity: .16 + Math.random() * .12,
    width: 5 + Math.random() * 7,
    height: 3 + Math.random() * 5,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - .5) * .25,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 0
  }));

  celebrateButton.querySelector("svg").animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }],
    { duration: 450 }
  );
  requestAnimationFrame(drawConfetti);
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((particle) => particle.life < 180);

  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.gravity;
    particle.vx *= .995;
    particle.rotation += particle.rotationSpeed;
    particle.life++;

    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);
    ctx.globalAlpha = Math.min(1, (180 - particle.life) / 35);
    ctx.fillStyle = particle.color;
    ctx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
    ctx.restore();
  });

  if (particles.length) requestAnimationFrame(drawConfetti);
  else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
}

celebrateButton.addEventListener("click", launchConfetti);
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
