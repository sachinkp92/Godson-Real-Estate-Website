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

        projectTabs.forEach((t) => t.classList.remove("active"));
        projectContents.forEach((c) => c.classList.remove("active"));

        tab.classList.add("active");
        const content = document.querySelector(
          `.project-content[data-project="${projectId}"]`
        );
        if (content) {
          content.classList.add("active");
          content.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  // Space type tabs within each project
  const spaceTabBtns = document.querySelectorAll(".space-tab-btn");
  if (spaceTabBtns.length) {
    spaceTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const spaceType = btn.dataset.space;
        const parentSection = btn.closest(".space-types-section");
        if (!parentSection) return;

        parentSection
          .querySelectorAll(".space-tab-btn")
          .forEach((b) => b.classList.remove("active"));
        parentSection
          .querySelectorAll(".space-content")
          .forEach((c) => c.classList.remove("active"));

        btn.classList.add("active");
        const spaceContent = parentSection.querySelector(
          `.space-content[data-space="${spaceType}"]`
        );
        if (spaceContent) spaceContent.classList.add("active");
      });
    });
  }

  // Download button functionality
  const downloadBtns = document.querySelectorAll(".download-btn");
  if (downloadBtns.length) {
    downloadBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        alert(
          "Brochure download feature will be integrated with your backend."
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

  // Enquire button
  const enquireBtn = document.querySelector(".enquire-btn");
  if (enquireBtn) {
    enquireBtn.addEventListener("click", () => {
      alert(
        "Enquiry form can be implemented here. Redirect to contact page or open modal form."
      );
    });
  }
});
