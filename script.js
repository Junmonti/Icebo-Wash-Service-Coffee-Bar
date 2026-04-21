// Mobile menu
const navBtn = document.getElementById("navBtn");
const nav = document.getElementById("nav");

if (navBtn && nav) {
  navBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Close menu when link clicked
  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

// Footer year
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}


// EmailJS init
(function() {
  emailjs.init("bABH2F-dmyZ-qhBs5");
})();

// Form handling
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
      "service_ycq43j6",
      "template_1hzhseb",
      this
    )
    .then(() => {
      alert("Message sent successfully! ✅");
      form.reset();
    })
    .catch((error) => {
      alert("Failed to send message ❌");
      console.log(error);
    });
  });
}