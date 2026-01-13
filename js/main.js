// Accordion functionality with icon change
document.addEventListener("DOMContentLoaded", function () {
  const accordions = document.querySelectorAll(".collection-left .accordion");

  accordions.forEach(acc => {
    const header = acc.querySelector(".acc-header");
    const icon = header.querySelector(".icon");

    // Set initial icon based on active class
    if (acc.classList.contains("active")) {
      icon.textContent = "−";
    } else {
      icon.textContent = "+";
    }

    header.addEventListener("click", () => {
      // Toggle active class
      acc.classList.toggle("active");

      // Update icon
      if (acc.classList.contains("active")) {
        icon.textContent = "−";
      } else {
        icon.textContent = "+";
      }
    });
  });
});
