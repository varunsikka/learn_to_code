const title = document.querySelector("#title");
const counter = document.querySelector("#counter");
const button = document.querySelector("#counter-button");
const nameInput = document.querySelector("#name");
const welcome = document.querySelector("#welcome");
const studentName = document.querySelector("#student-name");

// title.innerText = "JavaScript";
let count = 0;

button.addEventListener("click", () => {
  count++;
  counter.innerText = count;
});

nameInput.addEventListener("input", () => {
  welcome.classList.add("show");

  studentName.innerHTML = nameInput.value;
});
