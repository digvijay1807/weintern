// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("show");
  });
}

// Dark / Light mode toggle
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  if (themeBtn) themeBtn.textContent = "Light Mode";
}

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// Project filter buttons on projects.html
const filterBtns = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    const selectedType = btn.getAttribute("data-type");

    projectItems.forEach(function (item) {
      const itemType = item.getAttribute("data-type");
      if (selectedType === "all" || selectedType === itemType) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Simple contact form submit message
const contactForm = document.getElementById("contact-form");
const formMsg = document.getElementById("form-msg");

if (contactForm && formMsg) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      formMsg.textContent = "Please fill in all fields.";
      return;
    }

    formMsg.textContent = "Thanks, " + name + "! Your message has been noted.";
    contactForm.reset();
  });
}

// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}