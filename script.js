let redCircle = document.getElementById("red");
let greenCircle = document.getElementById("green");

let result = document.getElementById("result");

function isGreen() {
  if (greenCircle.style.backgroundColor === "green") {
    greenCircle.style.backgroundColor = "gray";
    result.textContent = "";
  } else {
    greenCircle.style.backgroundColor = "green";
    redCircle.style.backgroundColor = "gray";
    result.textContent = "Можно идти";
  }
}


function isRed() {
  if (redCircle.style.backgroundColor === "red") {
    redCircle.style.backgroundColor = "gray";
    result.textContent = "";
  } else {
    redCircle.style.backgroundColor = "red";
    greenCircle.style.backgroundColor = "gray";
    result.textContent = "Идти нельзя";
  }
}


greenCircle.addEventListener("click", isGreen);
redCircle.addEventListener("click", isRed);
