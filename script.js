"use strict";

const tontonGifs = [
  "https://i.pinimg.com/736x/74/be/eb/74beeb2acc07041cc19adbea1c69660a.jpg",
  "https://i.pinimg.com/736x/8b/36/b8/8b36b86f53492a623e49442fff5465b8.jpg",
  "https://i.pinimg.com/736x/34/e1/1d/34e11d5e9bdccbde6e7324791ece7934.jpg",
  "https://i.pinimg.com/736x/36/c3/b0/36c3b08a84d23a065b9ed7fff2ad718d.jpg",
  "https://i.pinimg.com/736x/50/1e/01/501e018847826b2a13cbf585b11b7185.jpg",
  "https://i.pinimg.com/736x/e1/62/99/e1629972464d143bf9216a962e6f2e36.jpg",
];

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

const MAX_IMAGES = 5;
let play = true;
let noCount = 0;
let noButtonSize = 1;
let yesButtonSize = 1;

yesBtn.addEventListener("click", () => {
  title.innerHTML = "YAYYYYYYYY!!! 💗";
  btnContainer.classList.add("hidden");
  changeImage("yes");
});

noBtn.addEventListener("click", () => {
  if (play) {
    noCount++;
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex);
    resizeYesButton();
    shrinkNoButton();
    updateNoButtonText();
    if (noCount === MAX_IMAGES) play = false;
  }
});

function resizeYesButton() {
  yesButtonSize *= 1.2;
  yesBtn.style.transform = `scale(${yesButtonSize})`;
}

function shrinkNoButton() {
  noButtonSize *= 0.9;
  noBtn.style.transform = `scale(${noButtonSize})`;
}

function generateMessage(noCount) {
  const messages = [
    "No 😔",
    "Hueeeeeee",
    "tee min pit te",
    "Kom jeng ey hei 😭",
    "dueeeee pdoy 💔",
    "tor yu no ban",
  ];
  return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
  img.src =
    image === "yes"
      ? "https://i.pinimg.com/736x/ac/af/ac/acafac2e4a889ef47148eca3a80b99fa.jpg"
      : tontonGifs[image];
}

function updateNoButtonText() {
  noBtn.innerHTML = generateMessage(noCount);
}
