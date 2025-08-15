let countB1 = 0;
let countB2 = 0;
let countB3 = 0;

const b1 = document.getElementById("b1");
const b2 = document.getElementById("b2");
const b3 = document.getElementById("b3");
const modeBlack = document.getElementById("mode-black");

const c1 = document.querySelector("#counterB1 .count");
const c2 = document.querySelector("#counterB2 .count");
const c3 = document.querySelector("#counterB3 .count");

b1.addEventListener("mouseenter", () => {
  if (modeBlack.checked) {
    c1.textContent = ++countB1;
  }
});

b2.addEventListener("mouseenter", () => {
  if (modeBlack.checked) {
    c2.textContent = ++countB2;
  }
});

b3.addEventListener("mouseenter", () => {
  if (modeBlack.checked) {
    c3.textContent = ++countB3;
  }
});

function resetCounters() {

  countB1 = 0;
  countB2 = 0;
  countB3 = 0;

  document.querySelector("#counterB1 .count").textContent = 0;
  document.querySelector("#counterB2 .count").textContent = 0;
  document.querySelector("#counterB3 .count").textContent = 0;
}

document.getElementById("resetBtn").addEventListener("click", resetCounters);
