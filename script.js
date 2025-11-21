// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav");
  mobileNav.classList.toggle("active");
}

function closeMobileMenu() {
  const mobileNav = document.getElementById("mobileNav");
  mobileNav.classList.remove("active");
}

function toggleMobileDropdown(event) {
  event.stopPropagation();
  const dropdown = event.target.nextElementSibling;
  dropdown.classList.toggle("active");
}

// Active Navigation State
function setActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    // navLinks.forEach((link) => {
    //   link.classList.remove("active");
    //   if (link.getAttribute("href") === `#${current}`) {
    //     link.classList.add("active");
    //   }
    // });
  });
}

setActiveNav();

// Header scroll effect with morphing
let lastScroll = 0;
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Scroll-based animations for sections
const animateOnScroll = () => {
  const elements = document.querySelectorAll(
    ".section-title, .section-subtitle"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("animate");
    }
  });
};

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

// Hero slider
let currentSlideIndex = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active");
  });

  if (index >= slides.length) {
    currentSlideIndex = 0;
  } else if (index < 0) {
    currentSlideIndex = slides.length - 1;
  } else {
    currentSlideIndex = index;
  }

  slides[currentSlideIndex].classList.add("active");
  dots[currentSlideIndex].classList.add("active");
}

function currentSlide(index) {
  showSlide(index);
}

function nextSlide() {
  showSlide(currentSlideIndex + 1);
}

function prevSlide() {
  showSlide(currentSlideIndex - 1);
}

// Auto-advance slides every 5 seconds
let autoSlide = setInterval(nextSlide, 5000);

// Reset auto-slide on manual navigation
function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextSlide, 5000);
}

document.querySelector(".slider-arrow.prev").addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

document.querySelector(".slider-arrow.next").addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

// Lightbox functionality
function createLightbox() {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.id = "lightbox";
  lightbox.innerHTML = `
                <button class="lightbox-close" onclick="closeLightbox()">✕</button>
                <div class="lightbox-content">
                    <div id="lightbox-image"></div>
                </div>
            `;
  document.body.appendChild(lightbox);
}

function openLightbox(imageSrc) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  lightboxImage.style.cssText = `
                width: 90vw;
                height: 80vh;
                background-image: ${imageSrc};
                background-size: contain;
                background-repeat: no-repeat;
                background-position: center;
            `;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close lightbox on click outside
document.addEventListener("click", function (e) {
  const lightbox = document.getElementById("lightbox");
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Lazy loading for gallery
const galleryObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const item = entry.target;
        setTimeout(() => {
          item.classList.add("loaded");
        }, Math.random() * 500);
        galleryObserver.unobserve(item);
      }
    });
  },
  { threshold: 0.1 }
);

// Smooth scroll for navigation links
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

// Animate elements on scroll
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

// Observe project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease";
  observer.observe(card);
});

// Observe feature cards
document.querySelectorAll(".feature-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease";
  observer.observe(card);
});

// Observe property type cards
document.querySelectorAll(".property-type-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.8s ease";
  observer.observe(card);
});

// Gallery items with lazy loading
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "scale(0.9)";
  item.style.transition = "all 0.5s ease";
  observer.observe(item);
  galleryObserver.observe(item);
});

// Certification items
document.querySelectorAll(".cert-item").forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(20px)";
  item.style.transition = "all 0.5s ease";
  observer.observe(item);
});

// Initialize lightbox on page load
window.addEventListener("load", () => {
  createLightbox();

  // Add click handlers to gallery items
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", function () {
      const bg = this.querySelector(".gallery-item-bg");
      if (bg) {
        const bgImage = window.getComputedStyle(bg).backgroundImage;
        openLightbox(bgImage);
      }
    });
  });
});

// Button click handlers
// document
//   .querySelectorAll(".enquire-btn, .explore-btn, .cta-btn")
//   .forEach((btn) => {
//     btn.addEventListener("click", function () {
//       alert("Thank you for your interest! Our team will contact you shortly.");
//     });
//   });

// document.querySelectorAll(".view-details-btn").forEach((btn) => {
//   btn.addEventListener("click", function () {
//     const projectName =
//       this.closest(".project-card").querySelector("h3").textContent;
//     alert(
//       `Viewing details for ${projectName}. Full project information coming soon!`
//     );
//   });
// });

// Brochure download handler
// function handleBrochureDownload() {
//   alert("Thank you! Your brochure will be sent to your email shortly.");
// }

// Property type card click
// document.querySelectorAll(".property-type-card").forEach((card) => {
//   card.addEventListener("click", function () {
//     const type = this.querySelector("h3").textContent;
//     alert(`Exploring ${type} - Full listing page coming soon!`);
//   });
// });

// ---------------------------------------------------
// Testimonials
// Testimonial Slider
let currentTestimonial = 0;
const testimonialTrack = document.querySelector(".testimonial-track");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const totalTestimonials = testimonialCards.length;

// Create testimonial dots
const testimonialDotsContainer = document.querySelector(".testimonial-dots");
for (let i = 0; i < totalTestimonials; i++) {
  const dot = document.createElement("div");
  dot.classList.add("testimonial-dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToTestimonial(i));
  testimonialDotsContainer.appendChild(dot);
}

const testimonialDots = document.querySelectorAll(".testimonial-dot");

function showTestimonial(n) {
  testimonialDots.forEach((dot) => dot.classList.remove("active"));

  currentTestimonial = (n + totalTestimonials) % totalTestimonials;

  // Calculate transform based on screen size
  const cardWidth = testimonialCards[0].offsetWidth;
  const gap = 30;
  const offset = -(currentTestimonial * (cardWidth + gap));

  testimonialTrack.style.transform = `translateX(${offset}px)`;
  testimonialDots[currentTestimonial].classList.add("active");
}

function nextTestimonial() {
  showTestimonial(currentTestimonial + 1);
}

function prevTestimonial() {
  showTestimonial(currentTestimonial - 1);
}

function goToTestimonial(n) {
  showTestimonial(n);
}

// Auto slide testimonials
let testimonialInterval = setInterval(nextTestimonial, 6000);

// Manual controls
document.querySelector(".testimonial-next").addEventListener("click", () => {
  clearInterval(testimonialInterval);
  nextTestimonial();
  testimonialInterval = setInterval(nextTestimonial, 6000);
});

document.querySelector(".testimonial-prev").addEventListener("click", () => {
  clearInterval(testimonialInterval);
  prevTestimonial();
  testimonialInterval = setInterval(nextTestimonial, 6000);
});
