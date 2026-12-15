const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

const contactForm = document.getElementById("contact-form");
const feedbackEl = document.getElementById("form-feedback");

function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

if (contactForm && feedbackEl) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("client-name").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const phone = document.getElementById("client-phone").value.trim();
    const message = document.getElementById("client-message").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;

    if (name.length < 2) {
      showFieldError("err-name", "Please enter your name.");
      valid = false;
    } else {
      showFieldError("err-name", "");
    }

    if (!emailRegex.test(email)) {
      showFieldError("err-email", "Please enter a valid email address.");
      valid = false;
    } else {
      showFieldError("err-email", "");
    }

    if (phone.length < 4) {
      showFieldError("err-phone", "Please enter a phone number or business name.");
      valid = false;
    } else {
      showFieldError("err-phone", "");
    }

    if (message.length < 8) {
      showFieldError("err-message", "Please share a short message about your project.");
      valid = false;
    } else {
      showFieldError("err-message", "");
    }

    if (!valid) {
      feedbackEl.textContent = "";
      return;
    }

    feedbackEl.textContent = `Thanks, ${name}! Your inquiry for Persona has been validated.`;
    contactForm.reset();
  });
}

const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}