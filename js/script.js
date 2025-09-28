const slider = document.querySelector(".slider");
const big = document.querySelector(".slider .big");
const btn = document.querySelectorAll(".btn");
const input = document.querySelectorAll(".radio input");
let cur = 0;

btn[0].onclick = () => {
  cur += 100;
  cur > 0 ? (cur = (input.length - 1) * -100) : "";
  big.style.left = cur + "%";
  input[cur / -100].checked = true;
};

btn[1].onclick = () => {
  cur -= 100;
  cur === input.length * -100 ? (cur = 0) : "";
  big.style.left = cur + "%";
  input[cur / -100].checked = true;
};

for (let i = 0; i < input.length; i++) {
  input[i].onchange = () => {
    cur = i * -100;
    big.style.left = cur + "%";
  };
}
