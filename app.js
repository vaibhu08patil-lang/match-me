const time = document.querySelector("#time");
const move_count = document.querySelector("#count");
const box = document.querySelectorAll(".box");
const reset = document.querySelector("#playAgainWin");
const resetBtn = document.querySelector("#playAgainLose");
const winPopup = document.querySelector("#winPopup");
const winText = document.querySelector(".win-text");
const losePopup = document.querySelector("#losePopup");
const loseText = document.querySelector(".lose-text");

const cards = [
  "assets/action kamen.JPG",
  "assets/action kamen.JPG",

  "assets/doremon.JPG",
  "assets/doremon.JPG",

  "assets/helloy kittyy.JPG",
  "assets/helloy kittyy.JPG",

  "assets/micky mouse.JPG",
  "assets/micky mouse.JPG",

  "assets/pokemon.JPG",
  "assets/pokemon.JPG",

  "assets/schinchan.JPG",
  "assets/schinchan.JPG",

  "assets/spong bob.JPG",
  "assets/spong bob.JPG",

  "assets/tom and jerry.JPG",
  "assets/tom and jerry.JPG",

  "assets/powerpuff-girls.jpg",
  "assets/powerpuff-girls.jpg",

  "assets/rollno21.JPG",
  "assets/rollno21.JPG",

  "assets/power rangers.jfif",
  "assets/power rangers.jfif",

  "assets/ben10.jpg",
  "assets/ben10.jpg",
];

cards.sort(() => Math.random() - 0.5);

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let timer;
let timeStarted = false;
let timeUp = 90;

let moves = 0;
let matchPair = 0;

reset.addEventListener("click", resetFun);
resetBtn.addEventListener("click", resetFun);

// reset function

function resetFun() {
  clearInterval(timer);

  firstCard = null;
  secondCard = null;
  lockBoard = false;

  moves = 0;
  matchPair = 0;

  move_count.textContent = "0";

  timeUp = 90;
  time.textContent = "01:30";
  timeStarted = false;

  winPopup.classList.add("hide");
  winText.classList.add("hide");

  losePopup.classList.add("hide");
  loseText.classList.add("hide");

  cards.sort(() => Math.random() - 0.5);

  box.forEach((card) => {
    card.innerHTML = "";
    card.style.pointerEvents = "auto";
    delete card.dataset.image;
  });
}

// timer
function startTimer() {
  timer = setInterval(() => {
    timeUp--;

    let min = Math.floor(timeUp / 60);
    let sec = timeUp % 60;

    time.textContent = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

    if (timeUp <= 0) {
      clearInterval(timer);
      lockBoard = true;

      losePopup.classList.remove("hide");
      loseText.classList.remove("hide");
    }
  }, 1000);
}

// cards

box.forEach((element, index) => {
  element.addEventListener("click", () => {
    if (element.innerHTML != "") {
      return;
    }

    if (lockBoard) return;

    element.innerHTML = `<img src="${cards[index]}">`;
    element.dataset.image = cards[index];

    if (!timeStarted) {
      startTimer();
      timeStarted = true;
    }

    if (firstCard === null) {
      firstCard = element;
      return;
    }

    secondCard = element;

    moves++;
    move_count.textContent = moves;

    lockBoard = true;

    if (firstCard.dataset.image === secondCard.dataset.image) {
      matchPair++;

      firstCard.style.pointerEvents = "none";
      secondCard.style.pointerEvents = "none";

      firstCard = null;
      secondCard = null;
      lockBoard = false;

      if (matchPair === cards.length / 2) {
        clearInterval(timer);

        winPopup.classList.remove("hide");
        winText.classList.remove("hide");
      }
    } else {
      setTimeout(() => {
        firstCard.innerHTML = "";
        secondCard.innerHTML = "";

        delete firstCard.dataset.image;
        delete secondCard.dataset.image;

        firstCard = null;
        secondCard = null;

        lockBoard = false;
      }, 1000);
    }
  });
});
