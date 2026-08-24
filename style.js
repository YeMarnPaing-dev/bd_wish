function createHeart() {
  const heart = document.createElement("div");

  heart.classList.add("floating-heart");

  const hearts = ["❤️", "💕", "💖", "💗", "💓", "💘", "🥰"];
  heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 15 + Math.random() * 30 + "px";
  heart.style.animationDuration = 4 + Math.random() * 5 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(createHeart, 400);

function showSurprise() {
  const surprise = document.getElementById("surprise");
  const button = document.querySelector("button");

  if (surprise.style.display === "block") {
    surprise.style.display = "none";
    button.innerHTML = "💝 Click For A Surprise 💝";
  } else {
    surprise.style.display = "block";

    for (let i = 0; i < 30; i++) {
      setTimeout(createHeart, i * 80);
    }

    button.innerHTML = "💖 Close Surprise 💖";
  }
}
