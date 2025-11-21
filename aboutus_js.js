// About Us Page JavaScript

// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Scroll-based animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe stat items
document.querySelectorAll(".stat-item").forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(30px)";
  item.style.transition = "all 0.6s ease";
  observer.observe(item);
});

// Observe MV cards
document.querySelectorAll(".mv-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease";
  observer.observe(card);
});

// Observe goal cards
document.querySelectorAll(".goal-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease";
  observer.observe(card);
});

// Observe award cards
document.querySelectorAll(".award-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "scale(0.9)";
  card.style.transition = "all 0.5s ease";
  observer.observe(card);
});

// Observe team members
document.querySelectorAll(".team-member").forEach((member) => {
  member.style.opacity = "0";
  member.style.transform = "translateY(30px)";
  member.style.transition = "all 0.6s ease";
  observer.observe(member);
});

// Overview image animation
const overviewImage = document.querySelector(".overview-image");
if (overviewImage) {
  overviewImage.style.opacity = "0";
  overviewImage.style.transform = "translateX(50px)";
  overviewImage.style.transition = "all 0.8s ease";
  observer.observe(overviewImage);
}

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start) + "+";
    }
  }, 16);
}

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumber = entry.target.querySelector(".stat-number");
        const target = parseInt(statNumber.textContent);
        animateCounter(statNumber, target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-item").forEach((item) => {
  statsObserver.observe(item);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Button click handler
document.querySelector(".enquire-btn").addEventListener("click", function () {
  alert("Thank you for your interest! Our team will contact you shortly.");
});

// Parallax effect for hero
window.addEventListener("scroll", function () {
  const hero = document.querySelector(".page-hero");
  if (hero) {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    hero.style.backgroundPositionY = parallax + "px";
  }
});

// Section title animations
const titleObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.3 }
);

document
  .querySelectorAll(".section-title, .section-subtitle")
  .forEach((title) => {
    title.style.opacity = "0";
    title.style.transform = "translateY(20px)";
    title.style.transition = "all 0.8s ease";
    titleObserver.observe(title);
  });

// Add hover effect for team members
document.querySelectorAll(".team-member").forEach((member) => {
  member.addEventListener("mouseenter", function () {
    const image = this.querySelector(".member-image");
    image.style.transform = "scale(1.1)";
    image.style.transition = "transform 0.5s ease";
  });

  member.addEventListener("mouseleave", function () {
    const image = this.querySelector(".member-image");
    image.style.transform = "scale(1)";
  });
});

// Scroll to top button
let scrollTopBtn = null;
window.addEventListener("scroll", function () {
  if (window.pageYOffset > 500) {
    if (!scrollTopBtn) {
      scrollTopBtn = document.createElement("button");
      scrollTopBtn.innerHTML = "↑";
      scrollTopBtn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: var(--color-primary-brown);
                color: white;
                border: none;
                border-radius: 50%;
                font-size: 1.5rem;
                cursor: pointer;
                box-shadow: 0 4px 15px var(--shadow-brown);
                z-index: 999;
                transition: all 0.3s ease;
            `;
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      scrollTopBtn.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-5px)";
      });
      scrollTopBtn.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
      });
      document.body.appendChild(scrollTopBtn);
    }
    scrollTopBtn.style.opacity = "1";
  } else if (scrollTopBtn) {
    scrollTopBtn.style.opacity = "0";
  }
});

// Page load animation
window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Console branding
console.log(
  "%c Premium Estates - About Us ",
  "background: #5d4037; color: #fff; font-size: 20px; padding: 10px;"
);
console.log(
  "%c Learn more about our journey ",
  "background: #d4a574; color: #fff; font-size: 12px; padding: 5px;"
);
