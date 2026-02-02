const gameContainer = document.getElementById("game-grid");

for (let i = 0; i < 64; i++) {
  let row = Math.floor(i / 8);
  let col = i % 8;
  const child = document.createElement("div");
  child.classList.add("child");
  if ((row + col) % 2 != 0) child.style.backgroundColor = "black";
  gameContainer.appendChild(child);
}
