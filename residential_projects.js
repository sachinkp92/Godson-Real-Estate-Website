document.addEventListener("DOMContentLoaded", () => {
  // Header scroll effect (safe)
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  // Project tab switching
  const projectTabs = document.querySelectorAll(".project-tab");
  const projectContents = document.querySelectorAll(".project-content");

  if (projectTabs.length && projectContents.length) {
    projectTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const projectId = tab.dataset.project;

        // Remove active class from all tabs and contents
        projectTabs.forEach((t) => t.classList.remove("active"));
        projectContents.forEach((c) => c.classList.remove("active"));

        // Add active class to clicked tab and corresponding content
        tab.classList.add("active");
        const content = document.querySelector(
          `.project-content[data-project="${projectId}"]`
        );
        if (content) {
          content.classList.add("active");
          // Scroll to content safely
          content.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  // Unit type tabs within each project
  const unitTabBtns = document.querySelectorAll(".unit-tab-btn");
  if (unitTabBtns.length) {
    unitTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const unitType = btn.dataset.unit;

        // Find parent floor-plans-section
        const parentSection = btn.closest(".floor-plans-section");
        if (!parentSection) return;

        // Remove active class from all buttons and contents in this section
        parentSection
          .querySelectorAll(".unit-tab-btn")
          .forEach((b) => b.classList.remove("active"));
        parentSection
          .querySelectorAll(".unit-content")
          .forEach((c) => c.classList.remove("active"));

        // Add active class
        btn.classList.add("active");
        const unitContent = parentSection.querySelector(
          `.unit-content[data-unit="${unitType}"]`
        );
        if (unitContent) unitContent.classList.add("active");
      });
    });
  }

  // Download button functionality
  const downloadBtns = document.querySelectorAll(".download-btn");
  if (downloadBtns.length) {
    downloadBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        alert(
          "Floor plan download feature will be integrated with your backend."
        );
      });
    });
  }

  // Attach lightbox handlers to gallery items (use global lightbox from script.js if available)
  const galleryItems = document.querySelectorAll(".gallery-item");
  if (galleryItems.length) {
    galleryItems.forEach((item) => {
      // make clickable
      item.style.cursor = "pointer";

      // avoid attaching multiple listeners
      if (item.dataset.lightboxAttached) return;
      item.dataset.lightboxAttached = "true";

      item.addEventListener("click", function () {
        const bg = this.querySelector(".gallery-item-bg");
        if (!bg) return;
        const bgImage = window.getComputedStyle(bg).backgroundImage;

        // Ensure the global lightbox exists (script.js provides createLightbox/openLightbox)
        if (
          typeof document.getElementById === "function" &&
          !document.getElementById("lightbox")
        ) {
          if (typeof createLightbox === "function") {
            createLightbox();
          }
        }

        if (typeof openLightbox === "function") {
          openLightbox(bgImage);
        } else {
          // fallback: open image URL in a new tab if openLightbox isn't available
          const urlMatch = bgImage.match(/url\((?:"|'?)(.*?)(?:"|'?)\)/);
          const url = urlMatch ? urlMatch[1] : null;
          if (url) window.open(url, "_blank");
        }
      });
    });
  }
});
