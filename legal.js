// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Document preview function
function openPreview(docType) {
  const modal = document.getElementById("previewModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  let title = "";
  let content = "";

  switch (docType) {
    case "rera":
      title = "Preview";
      content = `
                        <div style="background: #F5F5F5; padding: 3rem; border-radius: 12px; text-align: center;">
                            <div style="background: white; padding: 3rem; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                                    <img src="././Assets/Images/certificate.jpg" alt="RERA Certificate" style="width: 100%; height: auto; border-radius: 8px;">
                                </div>
                            </div>
                        </div>
                    `;
      break;
    case "iso":
      title = "Preview";
      content = `
                        <div style="background: #F5F5F5; padding: 3rem; border-radius: 12px; text-align: center;">
                            <div style="background: white; padding: 3rem; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                                    <img src="././Assets/Images/certificate.jpg" alt="RERA Certificate" style="width: 100%; height: auto; border-radius: 8px;">
                                </div>
                            </div>
                        </div>
                    `;
      break;

    case "terms":
      title = "Preview";
      content = `
                        <div style="padding: 2rem;">
                            <h3 style="color: #5D4037; font-family: 'Playfair Display', serif; margin-bottom: 2rem;">Standard Terms & Conditions</h3>
                            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                <h4 style="color: #5D4037; margin-bottom: 1rem;">1. Booking Terms</h4>
                                <p style="color: #555; line-height: 1.8; margin-bottom: 1.5rem;">The booking amount shall be 10% of the total property value and is non-refundable except under specific circumstances outlined in the agreement.</p>
                                
                                <h4 style="color: #5D4037; margin-bottom: 1rem;">2. Payment Schedule</h4>
                                <p style="color: #555; line-height: 1.8; margin-bottom: 1.5rem;">Payment shall be made as per the construction-linked payment plan or time-linked payment plan as agreed upon at the time of booking.</p>
                                
                                <h4 style="color: #5D4037; margin-bottom: 1rem;">3. Possession</h4>
                                <p style="color: #555; line-height: 1.8; margin-bottom: 1.5rem;">Possession will be offered within 36 months from the date of booking, subject to force majeure conditions and government regulations.</p>
                                
                                <h4 style="color: #5D4037; margin-bottom: 1rem;">4. Cancellation Policy</h4>
                                <p style="color: #555; line-height: 1.8; margin-bottom: 1.5rem;">In case of cancellation by the buyer, deductions as per RERA guidelines will apply. Cancellation must be made in writing.</p>
                                
                                <h4 style="color: #5D4037; margin-bottom: 1rem;">5. Modifications</h4>
                                <p style="color: #555; line-height: 1.8; margin-bottom: 1.5rem;">The developer reserves the right to make minor modifications to the project plan, subject to RERA regulations and prior notice to buyers.</p>
                            </div>
                            <div style="background: #FFF8E1; padding: 1.5rem; border-radius: 8px; border-left: 4px solid #D4A574; margin-top: 2rem;">
                                <p style="color: #424242; margin: 0;"><strong>Legal Advice:</strong> Buyers are advised to read all terms carefully and seek independent legal advice before signing any agreement.</p>
                            </div>
                        </div>
                    `;
      break;
  }

  modalTitle.textContent = title;
  modalBody.innerHTML = content;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close modal
function closeModal() {
  const modal = document.getElementById("previewModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close modal on outside click
document.getElementById("previewModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeModal();
  }
});

// Download document function
function downloadDoc(docType) {
  let filename = "";
  switch (docType) {
    case "rera":
      filename = "RERA_Certificate_Premium_Estates.pdf";
      break;
    case "iso":
      filename = "ISO_9001_Certificate_Premium_Estates.pdf";
      break;
    case "approvals":
      filename = "Project_Approvals_Premium_Estates.pdf";
      break;
    case "terms":
      filename = "Terms_and_Conditions_Premium_Estates.pdf";
      break;
  }
  alert(
    `Downloading: ${filename}\n\nThis is a demo. In production, the actual PDF would be downloaded.`
  );
}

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

// Animate cards on scroll (legal page specific observer)
const legalObserverOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const legalObserver = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, legalObserverOptions);

// Observe document cards
document.querySelectorAll(".document-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s ease";
  legalObserver.observe(card);
});

// Observe legal sections
document.querySelectorAll(".legal-section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "all 0.8s ease";
  legalObserver.observe(section);
});
