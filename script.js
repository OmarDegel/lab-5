document.getElementsByClassName("action")[0].onclick = function () {
  console.log("Button clicked!");
};
setTimeout(() => {
  alert("welcome");
}, 2000);
setInterval(() => {
  console.log("hello");
}, 1000);
var btn = document.getElementById("change-color");
var nav = document.querySelector("nav");
var video = document.getElementsByClassName("video")[0];
var content = document.getElementsByClassName("content")[0];

btn.onclick = function () {
  nav.classList.toggle("dark");
  video.classList.toggle("dark");
  content.classList.toggle("dark");
};
