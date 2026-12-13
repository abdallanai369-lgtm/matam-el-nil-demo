let count = 0;

const btn = document.getElementById("orderBtn");
const counter = document.getElementById("count");

btn.addEventListener("click", function () {
  count = count + 1;
  counter.textContent = count;
});
