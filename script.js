// Mobile friendly menu toggle (optional)
const nav = document.querySelector("nav");
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "☰";
toggleBtn.style.background = "none";
toggleBtn.style.border = "none";
toggleBtn.style.color = "#7dd3fc";
toggleBtn.style.fontSize = "22px";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.display = "none";

document.querySelector("header").prepend(toggleBtn);

toggleBtn.addEventListener("click", () => {
  nav.style.display =
    nav.style.display === "flex" || nav.style.display === "" ? "none" : "flex";
});

// Responsive show/hide nav
function handleResize() {
  if (window.innerWidth < 640) {
    nav.style.display = "none";
    nav.style.flexDirection = "column";
    toggleBtn.style.display = "block";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "row";
    toggleBtn.style.display = "none";
  }
}
window.addEventListener("resize", handleResize);
handleResize();