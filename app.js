// Write the Javascript Code for:
// When the user clicks the “Show Image” button, the image will become visible and the
// “Show Image” button will be hidden

// Solution:
let img = document.getElementById("house-img");
let showBtn = document.getElementById("show-btn");
let hideBtn = document.getElementById("hide-btn");

img.style.display = "none";
hideBtn.style.display = "none";


showBtn.addEventListener("click", function () {
  img.style.display = "block";
  showBtn.style.display = "none"
  hideBtn.style.display = "block";
})

hideBtn.addEventListener("click", function () {
  img.style.display = "none";
  showBtn.style.display = "block";
  hideBtn.style.display = "none";
})