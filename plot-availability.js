// Project data
const projectData = {
  "Godson Grand City": {
    phases: ["Phase - I", "Phase - II"],
    plots: {
      "Phase - I": 150,
      "Phase - II": 200,
    },
  },
  "Godson Ratan City": {
    phases: ["Phase - I", "Phase - II"],
    plots: {
      "Phase - I": 100,
      "Phase - II": 120,
    },
  },
};

const projectFilter = document.getElementById("projectFilter");
const phaseFilter = document.getElementById("phaseFilter");
const statusFilter = document.getElementById("statusFilter");
const resetBtn = document.querySelector(".reset-btn");
const getDetailsBtn = document.getElementById("getDetailsBtn");
const plotGrid = document.getElementById("plotGrid");
const emptyState = document.getElementById("emptyState");
const tooltip = document.getElementById("plotTooltip");

// Update phase dropdown when project is selected
projectFilter.addEventListener("change", function () {
  const selectedProject = this.value;
  phaseFilter.innerHTML = '<option value="">Select Phase</option>';

  if (selectedProject && projectData[selectedProject]) {
    phaseFilter.disabled = false;
    projectData[selectedProject].phases.forEach((phase) => {
      const option = document.createElement("option");
      option.value = phase;
      option.textContent = phase;
      phaseFilter.appendChild(option);
    });
  } else {
    phaseFilter.disabled = true;
    statusFilter.disabled = true;
    getDetailsBtn.disabled = true;
  }
});

// Enable status filter and get details button when phase is selected
phaseFilter.addEventListener("change", function () {
  if (this.value) {
    statusFilter.disabled = false;
    getDetailsBtn.disabled = false;
  } else {
    statusFilter.disabled = true;
    getDetailsBtn.disabled = true;
  }
});

// Generate plots
function generatePlots() {
  const selectedProject = projectFilter.value;
  const selectedPhase = phaseFilter.value;
  const selectedStatus = statusFilter.value;

  if (!selectedProject || !selectedPhase) {
    return;
  }

  plotGrid.innerHTML = "";
  const statuses = ["vacant", "hold", "booked", "registered"];
  const facings = ["Road Facing", "Park Facing", "Corner Plot", "Internal"];
  const areas = [418, 520, 650, 800, 1000, 1200];

  const totalPlots = projectData[selectedProject].plots[selectedPhase];

  for (let i = 1; i <= totalPlots; i++) {
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    // Filter by status if selected
    if (selectedStatus && randomStatus !== selectedStatus) {
      continue;
    }

    const plot = document.createElement("div");
    plot.className = `plot-block ${randomStatus}`;
    plot.textContent = i;

    const plotData = {
      project: selectedProject,
      phase: selectedPhase,
      plotNumber: i,
      area: areas[Math.floor(Math.random() * areas.length)],
      status: randomStatus.charAt(0).toUpperCase() + randomStatus.slice(1),
      facing: facings[Math.floor(Math.random() * facings.length)],
    };

    plot.setAttribute("data-plot-info", JSON.stringify(plotData));

    // Show tooltip on hover
    plot.addEventListener("mouseenter", function (e) {
      showTooltip(e, plotData);
    });

    plot.addEventListener("mouseleave", function () {
      hideTooltip();
    });

    plot.addEventListener("mousemove", function (e) {
      updateTooltipPosition(e);
    });

    plotGrid.appendChild(plot);
  }

  // Show grid, hide empty state
  emptyState.classList.remove("active");
  plotGrid.classList.add("active");
}

// Tooltip functions
function showTooltip(e, data) {
  document.getElementById("tooltipProject").textContent = data.project;
  document.getElementById("tooltipPhase").textContent = data.phase;
  document.getElementById("tooltipPlotNumber").textContent = data.plotNumber;
  document.getElementById("tooltipArea").textContent = `${data.area}.00 SQ. FT`;
  document.getElementById("tooltipStatus").textContent = data.status;
  document.getElementById("tooltipFacing").textContent = data.facing;

  tooltip.classList.add("active");
  updateTooltipPosition(e);
}

function hideTooltip() {
  tooltip.classList.remove("active");
}

function updateTooltipPosition(e) {
  const tooltipWidth = 280;
  const tooltipHeight = 250;
  const offset = 15;

  let left = e.clientX + offset;
  let top = e.clientY + offset;

  // Keep tooltip within viewport
  if (left + tooltipWidth > window.innerWidth) {
    left = e.clientX - tooltipWidth - offset;
  }

  if (top + tooltipHeight > window.innerHeight) {
    top = e.clientY - tooltipHeight - offset;
  }

  tooltip.style.left = left + "px";
  tooltip.style.top = top + "px";
}

// Get Details button
getDetailsBtn.addEventListener("click", generatePlots);

// Reset filters
resetBtn.addEventListener("click", () => {
  projectFilter.value = "";
  phaseFilter.innerHTML = '<option value="">Select Phase</option>';
  phaseFilter.disabled = true;
  statusFilter.value = "";
  statusFilter.disabled = true;
  getDetailsBtn.disabled = true;
  plotGrid.innerHTML = "";
  plotGrid.classList.remove("active");
  emptyState.classList.add("active");
});

// Status filter change
statusFilter.addEventListener("change", () => {
  if (projectFilter.value && phaseFilter.value) {
    generatePlots();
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

// Parallax hero
window.addEventListener("scroll", function () {
  const hero = document.querySelector(".page-hero");
  if (hero) {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    hero.style.backgroundPositionY = parallax + "px";
  }
});

// Animate on scroll for plot sections
const plotObserverOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const plotSectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, plotObserverOptions);

// Observe plot sections
const plotSections = document.querySelectorAll(
  ".plot-filters, .plot-legend, .plot-grid-container"
);
plotSections.forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "all 0.8s ease";
  plotSectionObserver.observe(section);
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
  "%c Godson Infratech - Plot Availability ",
  "background: #5d4037; color: #fff; font-size: 20px; padding: 10px;"
);
console.log(
  "%c Interactive Plot Selection System ",
  "background: #d4a574; color: #fff; font-size: 12px; padding: 5px;"
);

// Enquire button
document.querySelector(".enquire-btn").addEventListener("click", function () {
  alert(
    "Thank you for your interest! Please call us at +91-8400823560 or visit our office."
  );
});

// Hide tooltip when scrolling
window.addEventListener("scroll", hideTooltip);
