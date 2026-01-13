export function initMenu() {
  const btn = document.getElementById("F");
  const nav = document.getElementById("navMenu");

  btn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}
