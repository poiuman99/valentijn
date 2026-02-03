const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const buttonsContainer = document.getElementById("buttons");

// Neen-knop springt weg
noButton.addEventListener("mouseover", () => {
    const containerRect = buttonsContainer.getBoundingClientRect();
    const buttonRect = noButton.getBoundingClientRect();

    const maxX = Math.max(0, containerRect.width - buttonRect.width);
    const maxY = Math.max(0, containerRect.height - buttonRect.height);

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
});

// Ja-knop toont vuurwerk op dezelfde pagina
yesButton.addEventListener("click", () => {
    if (document.querySelector(".celebration")) {
        return;
    }

    const celebration = document.createElement("div");
    celebration.className = "celebration";

    const heading = document.createElement("h1");
    heading.textContent = "JOEPIEEE 🎉💖🎆";

    celebration.appendChild(heading);
    document.body.appendChild(celebration);

    const intervalId = setInterval(() => {
        const f = document.createElement("div");
        f.className = "firework";
        f.style.left = Math.random() * window.innerWidth + "px";
        f.style.top = Math.random() * window.innerHeight + "px";
        f.style.background = "hsl(" + Math.random() * 360 + ",100%,50%)";
        celebration.appendChild(f);
        setTimeout(() => f.remove(), 1000);
    }, 80);

    setTimeout(() => clearInterval(intervalId), 10000);
});
