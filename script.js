const nav = document.querySelector(".navbar-menu");
const bar = document.querySelector(".icon");

bar.addEventListener("click", () => {
  if (nav.style.display === "block") {
    nav.style.display = "none";
  } else {
    nav.style.display = "block";
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    nav.style.display = "";
  }
});
