var randomNumber1 = 0;
var randomNumber2 = 0;

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

randomNumber1 = rollDice();
imgDice1 = "img/dice" + randomNumber1 + ".png";
randomNumber2 = rollDice();
imgDice2 = "img/dice" + randomNumber2 + ".png";

document.querySelector(".img1").setAttribute("src", imgDice1);
document.querySelector(".img2").setAttribute("src", imgDice2);

if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").textContent = "Miku Wins!";
  document.querySelector("h1").style.color = "teal";
} else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").textContent = "Teto Wins!";
  document.querySelector("h1").style.color = "darkred";
} else {
  document.querySelector("h1").textContent = "Draw!";
}
