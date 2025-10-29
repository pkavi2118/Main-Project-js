let index = 0;
const slides = document.querySelectorAll(".slide");
document.querySelector(".next").onclick = nextSlide;
document.querySelector(".prev").onclick = prevSlide;
function showSlide(n) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[n].classList.add("active");
}
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}
function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}
setInterval(nextSlide, 3000);