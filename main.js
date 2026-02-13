let numberInput = document.querySelector(".number-input");
let send = document.querySelector(".send");
let plusButton = document.querySelector(".plus");
let text = document.querySelector(".text");
let minusButton = document.querySelector(".minus");
let colorInput = document.querySelector(".color-input");
let body = document.querySelector("body");

send.addEventListener("click", function () {
  text.innerHTML = numberInput.value;
  numberInput.value = "";
});

plusButton.addEventListener("click", function () {
  let son = document.querySelector(".text").textContent;
  let numberSon = Number(son);
  let resault = numberSon + 1;
  document.querySelector(".text").textContent = resault;
});

minusButton.addEventListener("click", function () {
  let son = document.querySelector(".text").textContent;
  let numberSon = Number(son);
  let resault = numberSon - 1;
  document.querySelector(".text").textContent = resault;
});

colorInput.addEventListener("input", function () {
  text.style.color = colorInput.value;
});

function randomColor() {
  let son1 = Math.round(Math.random() * 256);
  let son2 = Math.round(Math.random() * 256);
  let son3 = Math.round(Math.random() * 256);
  body.style.backgroundColor = `rgb(${son1}, ${son2}, ${son3})`;
}

setInterval(() => {
  randomColor();
}, 1000);
