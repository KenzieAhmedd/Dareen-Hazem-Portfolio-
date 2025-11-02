// Handle navbar tab switching
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Remove active states
    navLinks.forEach((l) => l.classList.remove("active"));
    sections.forEach((s) => s.classList.remove("active"));

    // Add active class
    link.classList.add("active");
    const target = document.getElementById(link.dataset.section);
    target.classList.add("active");
  });
});

// Handle button navigation (home buttons)
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const targetSection = e.target.getAttribute("data-section");

    navLinks.forEach((l) => {
      l.classList.remove("active");
      if (l.dataset.section === targetSection) l.classList.add("active");
    });

    sections.forEach((s) => {
      s.classList.remove("active");
      if (s.id === targetSection) s.classList.add("active");
    });
  });
});
