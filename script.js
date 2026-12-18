document.addEventListener("DOMContentLoaded", () => {
  // 1. Remove Opening Intro Splash after fade-out completes
  const introSplash = document.getElementById("intro-splash");
  if (introSplash) {
    setTimeout(() => {
      introSplash.remove();
    }, 1500);
  }

  // 2. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Safe Scroll Reveal for Services & Project Samples
  const animatedElements = document.querySelectorAll(".animate-service, .animate-sample");

  if ("IntersectionObserver" in window && animatedElements.length > 0) {
    animatedElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top >= window.innerHeight) {
        el.classList.add("will-animate");
      } else {
        el.classList.add("is-visible");
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = Array.from(entry.target.parentElement.children);
            const index = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = `${(index % 4) * 90}ms`;
            entry.target.classList.remove("will-animate");
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    animatedElements.forEach((el) => {
      if (el.classList.contains("will-animate")) {
        revealObserver.observe(el);
      }
    });
  } else {
    animatedElements.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Styled Image Placeholders when src="" is empty
  const portfolioImages = document.querySelectorAll(".portfolio-img");
  portfolioImages.forEach((img) => {
    const rawSrc = img.getAttribute("src");
    if (!rawSrc || rawSrc.trim() === "") {
      const label = img.dataset.placeholder || "Image Slot";
      const placeholder = document.createElement("div");
      placeholder.className = "img-placeholder";
      placeholder.innerHTML = `
        <span class="img-placeholder-icon">&#128247;</span>
        <span class="img-placeholder-title">${label}</span>
        <span class="img-placeholder-hint">Add image file path in HTML src=""</span>
      `;
      img.style.display = "none";
      img.parentNode.insertBefore(placeholder, img);
    }
  });

  // 5. About Me Background Auto-Sliding Slots (5 Slots — Add your image paths below)
  const aboutSection = document.getElementById("about");
  const aboutBackgroundImages = [
    "MyVACoverPhoto.png", // SLOT 1: e.g., "images/about-1.jpg"
    "Gemini_Generated_Image_qsw1h1qsw1h1qsw1.jpg", // SLOT 2: e.g., "images/about-2.jpg"
    "Gemini_Generated_Image_rpeqmerpeqmerpeq.jpg", // SLOT 3: e.g., "images/about-3.jpg"
    "VEGA_1795900454915.jpg", // SLOT 4: e.g., "images/about-4.jpg"
    "file_00000000727081f484eaaa0b696d9d7c.png"  // SLOT 5: e.g., "images/about-5.jpg"
  ];

  const activeAboutImages = aboutBackgroundImages.filter((src) => src && src.trim() !== "");

  if (aboutSection && activeAboutImages.length > 0) {
    const stage = document.createElement("div");
    stage.className = "about-slide-stage";
    stage.setAttribute("aria-hidden", "true");

    const layers = activeAboutImages.map((src, index) => {
      const layer = document.createElement("div");
      layer.className = "about-slide-layer";
      layer.style.backgroundImage = `url("${src}")`;
      if (index === 0) {
        layer.classList.add("is-active");
      }
      stage.appendChild(layer);
      return layer;
    });

    aboutSection.prepend(stage);

    if (layers.length > 1) {
      let activeIndex = 0;

      setInterval(() => {
        const currentLayer = layers[activeIndex];
        const nextIndex = (activeIndex + 1) % layers.length;
        const nextLayer = layers[nextIndex];

        nextLayer.style.transition = "none";
        nextLayer.classList.remove("is-exit");
        nextLayer.classList.remove("is-active");
        nextLayer.style.transform = "translateX(100%)";

        void nextLayer.offsetWidth;

        nextLayer.style.transition = "";
        currentLayer.classList.remove("is-active");
        currentLayer.classList.add("is-exit");
        currentLayer.style.transform = "";

        nextLayer.classList.add("is-active");
        nextLayer.style.transform = "";

        setTimeout(() => {
          currentLayer.classList.remove("is-exit");
          currentLayer.style.transition = "none";
          currentLayer.style.transform = "translateX(100%)";
          void currentLayer.offsetWidth;
          currentLayer.style.transition = "";
        }, 950);

        activeIndex = nextIndex;
      }, 4500);
    }
  }

  // 6. Interactive "How I Work" Tabs
  const processTabs = document.querySelectorAll(".process-tab");
  const processPanels = document.querySelectorAll(".process-panel");

  processTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      processTabs.forEach((t) => t.classList.remove("active"));
      processPanels.forEach((p) => p.classList.remove("active"));

      tab.classList.add("active");
      const targetPanel = document.getElementById(tab.dataset.target);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  // 7. Work Samples Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const sampleCards = document.querySelectorAll(".sample-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      sampleCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.classList.remove("is-hidden");
          card.classList.add("is-visible");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // 8. Lightbox Preview for Zoomable Work Sample Images
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".portfolio-img.zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      if (!img.getAttribute("src")) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      // lightboxCaption.textContent = img.alt || img.dataset.placeholder || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightbox && lightboxClose) {
    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // 9. Copy Phone Number Button
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      } catch {
        btn.textContent = "Copied";
      }
    });
  });

  // 10. Dynamic Copyright Year
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});