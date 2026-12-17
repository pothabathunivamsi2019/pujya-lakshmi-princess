
const stars = document.getElementById("stars");
const dust = document.getElementById("magicDust");
const butterflies = document.getElementById("butterflies");
const princessName = document.getElementById("princessName");
const replayButton = document.getElementById("replay");

function createStars() {
  stars.innerHTML = "";

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "✦" : "·";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--duration", `${2 + Math.random() * 4}s`);
    star.style.setProperty("--delay", `${Math.random() * 4}s`);
    stars.appendChild(star);
  }
}

function createMagicDust() {
  dust.innerHTML = "";

  for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");
    particle.className = "dust-particle";
    particle.textContent = Math.random() > 0.5 ? "✧" : "·";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--duration", `${2 + Math.random() * 3}s`);
    particle.style.setProperty("--delay", `${Math.random() * 3}s`);
    dust.appendChild(particle);
  }
}

function createButterflies() {
  butterflies.innerHTML = "";

  const symbols = ["🦋", "✧", "🦋", "✦"];

  for (let i = 0; i < 7; i++) {
    const butterfly = document.createElement("span");
    butterfly.className = "butterfly";
    butterfly.textContent = symbols[i % symbols.length];
    butterfly.style.left = `${10 + Math.random() * 80}%`;
    butterfly.style.top = `${25 + Math.random() * 55}%`;
    butterfly.style.setProperty("--duration", `${3 + Math.random() * 4}s`);
    butterfly.style.setProperty("--delay", `${Math.random() * 3}s`);
    butterflies.appendChild(butterfly);
  }
}

function revealPrincessName() {
  princessName.innerHTML = "";

  const name = "Pujya Lakshmi";

  [...name].forEach((character, index) => {
    const letter = document.createElement("span");
    letter.textContent = character === " " ? "\u00A0" : character;
    letter.style.animationDelay = `${7.2 + index * 0.12}s`;
    princessName.appendChild(letter);
  });
}

function replay() {
  const elements = document.querySelectorAll(
    ".intro, .castle, .princess-scene, .greeting"
  );

  elements.forEach((element) => {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  });

  createStars();
  createMagicDust();
  createButterflies();
  revealPrincessName();
}

createStars();
createMagicDust();
createButterflies();
revealPrincessName();

replayButton.addEventListener("click", replay);
