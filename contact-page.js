// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Form submission
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const successMessage = document.getElementById("successMessage");
  successMessage.classList.add("show");

  // Reset form
  this.reset();

  // Hide success message after 5 seconds
  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 5000);

  // Scroll to success message
  successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Animate on scroll
const contactObserverOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const contactObserver = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, contactObserverOptions);

// Observe info cards
document.querySelectorAll(".info-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease";
  contactObserver.observe(card);
});

// Observe form section
const formSection = document.querySelector(".contact-form-section");
if (formSection) {
  formSection.style.opacity = "0";
  formSection.style.transform = "translateY(30px)";
  formSection.style.transition = "all 0.8s ease";
  contactObserver.observe(formSection);
}

// Parallax hero
window.addEventListener("scroll", function () {
  const hero = document.querySelector(".page-hero");
  if (hero) {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    hero.style.backgroundPositionY = parallax + "px";
  }
});
