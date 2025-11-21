// Gallery Data
const galleryData = {
  images: [
    {
      src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      title: "Godson Home City",
      description: "Modern architecture with stunning city views",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      title: "Godson Green City",
      description: "Luxury villa surrounded by nature",
    },
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      title: "Godson Ratan City",
      description: "Spacious and elegant living spaces",
    },
    {
      src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
      title: "Godson Grand City",
      description: "Comfortable and luxurious bedrooms",
    },
    {
      src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
      title: "Godson Market Square",
      description: "State-of-the-art kitchen facilities",
    },
    {
      src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      title: "Gym & Fitness Center",
      description: "Modern fitness facilities",
    },
    {
      src: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&h=600&fit=crop",
      title: "Garden Landscaping",
      description: "Beautiful green spaces",
    },
    {
      src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop",
      title: "Community Hall",
      description: "Spacious gathering areas",
    },
    {
      src: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&h=600&fit=crop",
      title: "Children Play Area",
      description: "Safe and fun play zones",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      title: "Rooftop Terrace",
      description: "Panoramic city views",
    },
    {
      src: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&h=600&fit=crop",
      title: "Parking Facility",
      description: "Secure covered parking",
    },
  ],
  videos: [
    {
      src: "./Assets/Godson-Row-Houses-Video.mp4",
      title: "Project Walkthrough",
      description: "Complete tour of Skyline Heights",
    },
    {
      src: "https://player.vimeo.com/external/455837241.sd.mp4?s=f0c0a9a6b9b3d6c2c9b9c9c9c9c9c9c9&profile_id=164",
      title: "Amenities Showcase",
      description: "Explore our world-class facilities",
    },
    {
      src: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=164&oauth2_token_id=57447761",
      title: "Drone View",
      description: "Aerial view of the complete project",
    },
    {
      src: "https://player.vimeo.com/external/455837241.sd.mp4?s=f0c0a9a6b9b3d6c2c9b9c9c9c9c9c9c9&profile_id=164",
      title: "Interior Design",
      description: "Modern and elegant interiors",
    },
    {
      src: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=164&oauth2_token_id=57447761",
      title: "Construction Progress",
      description: "Time-lapse of construction",
    },
    {
      src: "https://player.vimeo.com/external/455837241.sd.mp4?s=f0c0a9a6b9b3d6c2c9b9c9c9c9c9c9c9&profile_id=164",
      title: "Customer Testimonials",
      description: "Hear from our happy residents",
    },
  ],
};

let currentGalleryType = "images";
let currentIndex = 0;
let currentItems = [];

// Initialize Gallery
function initGallery() {
  loadImages();
  loadVideos();
}

// Call initGallery when the document is loaded
document.addEventListener("DOMContentLoaded", function () {
  initGallery();
});

// Load Images
function loadImages() {
  const grid = document.getElementById("images-grid");
  grid.innerHTML = "";

  galleryData.images.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.onclick = () => openLightbox("images", index);
    div.innerHTML = `
                    <img src="${item.src}" alt="${item.title}">
                    <div class="item-caption">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                `;
    grid.appendChild(div);
  });
}

// Load Videos
function loadVideos() {
  const grid = document.getElementById("videos-grid");
  grid.innerHTML = "";

  galleryData.videos.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.onclick = () => openLightbox("videos", index);
    div.innerHTML = `
                    <video src="${item.src}" muted></video>
                    <div class="play-icon">▶</div>
                    <div class="item-caption">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                `;
    grid.appendChild(div);
  });
}

// Switch Tab
function switchTab(type) {
  // Update tabs
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Update content
  document
    .querySelectorAll(".gallery-content")
    .forEach((content) => content.classList.remove("active"));
  document.getElementById(`${type}-content`).classList.add("active");

  currentGalleryType = type;
}

// Open Lightbox
function openLightbox(type, index) {
  currentGalleryType = type;
  currentIndex = index;
  currentItems = galleryData[type];

  updateLightboxContent();

  const lightbox = document.getElementById("lightbox");
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Update Lightbox Content
function updateLightboxContent() {
  const item = currentItems[currentIndex];
  const content = document.getElementById("lightbox-content");
  const caption = document.getElementById("lightbox-caption");
  const counter = document.getElementById("lightbox-counter");

  // Update counter
  counter.textContent = `${currentIndex + 1} / ${currentItems.length}`;

  // Update caption
  caption.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            `;

  // Update content
  if (currentGalleryType === "images") {
    content.innerHTML = `<img src="${item.src}" alt="${item.title}">`;
  } else {
    content.innerHTML = `
                    <video src="${item.src}" controls autoplay style="max-width: 100%; max-height: 85vh; border-radius: 8px;">
                        Your browser does not support the video tag.
                    </video>
                `;
  }
}

// Navigate Lightbox
function navigateLightbox(direction) {
  currentIndex += direction;

  // Loop around
  if (currentIndex < 0) {
    currentIndex = currentItems.length - 1;
  } else if (currentIndex >= currentItems.length) {
    currentIndex = 0;
  }

  updateLightboxContent();
}

// Close Lightbox
function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";

  // Stop videos
  const video = lightbox.querySelector("video");
  if (video) {
    video.pause();
  }
}

// Keyboard Navigation
document.addEventListener("keydown", function (e) {
  const lightbox = document.getElementById("lightbox");
  if (lightbox.classList.contains("active")) {
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      navigateLightbox(-1);
    } else if (e.key === "ArrowRight") {
      navigateLightbox(1);
    }
  }
});

// Close on background click
document.getElementById("lightbox").addEventListener("click", function (e) {
  if (e.target === this) {
    closeLightbox();
  }
});

// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Scroll animations
const galleryObserverOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const galleryItemsObserver = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe gallery items
function observeGalleryItems() {
  document.querySelectorAll(".gallery-item").forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = `all 0.5s ease ${index * 0.05}s`;
    observer.observe(item);
  });
}

// Parallax hero effect
window.addEventListener("scroll", function () {
  const hero = document.querySelector(".page-hero");
  if (hero) {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    hero.style.backgroundPositionY = parallax + "px";
  }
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

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document
  .getElementById("lightbox")
  .addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].screenX;
  });

document.getElementById("lightbox").addEventListener("touchend", function (e) {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  if (touchEndX < touchStartX - swipeThreshold) {
    // Swipe left - next
    navigateLightbox(1);
  } else if (touchEndX > touchStartX + swipeThreshold) {
    // Swipe right - previous
    navigateLightbox(-1);
  }
}

// Lazy loading for images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target.querySelector("img, video");
        if (img) {
          img.style.opacity = "1";
        }
        observer.unobserve(entry.target);
      }
    });
  });

  setTimeout(() => {
    document.querySelectorAll(".gallery-item").forEach((item) => {
      imageObserver.observe(item);
    });
  }, 100);
}

// Prevent context menu on images (optional - for protection)
document.addEventListener("contextmenu", function (e) {
  if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") {
    // Uncomment to disable right-click on images
    // e.preventDefault();
  }
});

// Add loading indicator for videos
document.addEventListener("DOMContentLoaded", function () {
  const videoElements = document.querySelectorAll("video");
  videoElements.forEach((video) => {
    video.addEventListener("loadstart", function () {
      this.style.opacity = "0.5";
    });
    video.addEventListener("canplay", function () {
      this.style.opacity = "1";
    });
  });
});

// Preload adjacent images in lightbox
function preloadAdjacentImages() {
  const nextIndex = (currentIndex + 1) % currentItems.length;
  const prevIndex =
    (currentIndex - 1 + currentItems.length) % currentItems.length;

  if (currentGalleryType === "images") {
    // Preload next and previous images
    [nextIndex, prevIndex].forEach((idx) => {
      const img = new Image();
      img.src = currentItems[idx].src;
    });
  }
}

// Call preload when lightbox opens or navigates
function openLightboxWithPreload(type, index) {
  openLightbox(type, index);
  preloadAdjacentImages();
}

// Filter gallery (future enhancement)
function filterGallery(category) {
  // Implementation for filtering by project, room type, etc.
  console.log("Filtering by:", category);
}

// Download image (optional feature)
function downloadImage(src, filename) {
  fetch(src)
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "image.jpg";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    })
    .catch((error) => console.error("Download failed:", error));
}

// Share functionality (future enhancement)
function shareGalleryItem(item) {
  if (navigator.share) {
    navigator
      .share({
        title: item.title,
        text: item.description,
        url: window.location.href,
      })
      .catch((error) => console.log("Error sharing:", error));
  } else {
    // Fallback - copy to clipboard
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => alert("Link copied to clipboard!"))
      .catch((error) => console.error("Copy failed:", error));
  }
}

// Auto-play video preview on hover (optional)
function enableVideoPreview() {
  document
    .querySelectorAll("#videos-grid .gallery-item video")
    .forEach((video) => {
      const parent = video.parentElement;

      parent.addEventListener("mouseenter", function () {
        video.play();
      });

      parent.addEventListener("mouseleave", function () {
        video.pause();
        video.currentTime = 0;
      });
    });
}

// Initialize gallery on page load
window.addEventListener("load", function () {
  initGallery();
  observeGalleryItems();
  enableVideoPreview();

  // Page load animation
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Enquire button handler
document.querySelector(".enquire-btn").addEventListener("click", function () {
  alert("Thank you for your interest! Our team will contact you shortly.");
});

// Performance monitoring
window.addEventListener("load", function () {
  const perfData = window.performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
  console.log(`Gallery page load time: ${pageLoadTime}ms`);
});

// Console branding
console.log(
  "%c Premium Estates - Gallery ",
  "background: #5d4037; color: #fff; font-size: 20px; padding: 10px;"
);
console.log(
  "%c Explore our stunning projects ",
  "background: #d4a574; color: #fff; font-size: 12px; padding: 5px;"
);

// Error handling for media loading
document.addEventListener(
  "error",
  function (e) {
    if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") {
      console.error("Media failed to load:", e.target.src);
      e.target.style.background = "linear-gradient(135deg, #e0e0e0, #f5f5f5)";
    }
  },
  true
);

// Accessibility - Focus management
const lightbox = document.getElementById("lightbox");
lightbox.addEventListener("keydown", function (e) {
  if (e.key === "Tab") {
    // Keep focus within lightbox when it's open
    const focusableElements = lightbox.querySelectorAll("button, video");
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  }
});

// Add fullscreen toggle for videos
function toggleFullscreen(videoElement) {
  if (!document.fullscreenElement) {
    videoElement.requestFullscreen().catch((err) => {
      console.log(`Error attempting to enable fullscreen: ${err.message}`);
    });
  } else {
    document.exitFullscreen();
  }
}

// Volume control for videos in lightbox
document.addEventListener(
  "wheel",
  function (e) {
    const lightbox = document.getElementById("lightbox");
    if (lightbox.classList.contains("active")) {
      const video = lightbox.querySelector("video");
      if (video) {
        e.preventDefault();
        const delta = Math.sign(e.deltaY) * -0.1;
        video.volume = Math.max(0, Math.min(1, video.volume + delta));
      }
    }
  },
  { passive: false }
);
