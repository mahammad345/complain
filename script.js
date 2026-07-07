const rain = document.querySelector(".rain");

for (let i = 0; i < 300; i++) {
    const drop = document.createElement("span");

    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = (0.3 + Math.random() * 0.5) + "s";
    drop.style.animationDelay = Math.random() * 2 + "s";
    drop.style.height = (20 + Math.random() * 40) + "px";

    rain.appendChild(drop);
}