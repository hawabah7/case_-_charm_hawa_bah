/**
 * main.js
 * Case & Charm — Interactions, form handling, UI behaviours
 * Designed to degrade gracefully: all essential content is in HTML.
 */

document.addEventListener("DOMContentLoaded", () => {

  /* ─────────────────────────────────────────
     1. Mobile navigation toggle
  ───────────────────────────────────────── */
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      primaryNav.classList.toggle("open", !isOpen);
      document.body.style.overflow = isOpen ? "" : "hidden";
    });

    // Close nav when a link is clicked
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
        document.body.style.overflow = "";
      });
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && primaryNav.classList.contains("open")) {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
        document.body.style.overflow = "";
        navToggle.focus();
      }
    });
  }

  /* ─────────────────────────────────────────
     2. Active nav link on scroll (highlight)
  ───────────────────────────────────────── */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".primary-nav a[href^='#']");

  const activateLink = () => {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active-nav", a.getAttribute("href") === `#${current}`);
    });
  };
  window.addEventListener("scroll", activateLink, { passive: true });

  /* ─────────────────────────────────────────
     3. Product category filter
  ───────────────────────────────────────── */
  const tabBtns   = document.querySelectorAll(".tab-btn");
  const productCards = document.querySelectorAll(".product-card");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      // Update tab state
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      // Show / hide cards
      productCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* ─────────────────────────────────────────
     4. Add to Cart (interaction requirement)
  ───────────────────────────────────────── */
  let cartCount = 0;
  const cartCountEl = document.getElementById("cart-count");
  const clearCartBtn = document.getElementById("clear-cart");

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      cartCount++;
      if (cartCountEl) cartCountEl.textContent = cartCount;
      showToast("Added to cart 🛍️");
      btn.textContent = "Added ✓";
      btn.style.background = "var(--clr-success, #4caf82)";
      setTimeout(() => {
        btn.textContent = "Add to Cart";
        btn.style.background = "";
      }, 1500);
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cartCount = 0;
      if (cartCountEl) cartCountEl.textContent = 0;
      showToast("Cart cleared");
    });
  }

  /* ─────────────────────────────────────────
     5. Toast helper
  ───────────────────────────────────────── */
  function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  /* ─────────────────────────────────────────
     6. Testimonials slider
  ───────────────────────────────────────── */
  const track    = document.getElementById("testimonials-track");
  const prevBtn  = document.getElementById("prev-btn");
  const nextBtn  = document.getElementById("next-btn");
  const dotsWrap = document.getElementById("slider-dots");

  if (track && prevBtn && nextBtn) {
    const slides = track.querySelectorAll(".testimonial-card");
    let current = 0;

    // Build dots
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotsWrap.querySelectorAll(".dot").forEach((d, i) => {
        d.classList.toggle("active", i === current);
      });
    }

    prevBtn.addEventListener("click", () => goTo(current - 1));
    nextBtn.addEventListener("click", () => goTo(current + 1));

    // Auto-advance every 5 seconds
    let autoPlay = setInterval(() => goTo(current + 1), 5000);
    track.parentElement.addEventListener("mouseenter", () => clearInterval(autoPlay));
    track.parentElement.addEventListener("mouseleave", () => {
      autoPlay = setInterval(() => goTo(current + 1), 5000);
    });

    // Swipe support
    let startX = 0;
    track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    });
  }

  /* ─────────────────────────────────────────
     7. Animated counters (About section)
  ───────────────────────────────────────── */
  const counterEls = document.querySelectorAll(".stat-number[data-target]");

  if (counterEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1600;
        const step = Math.ceil(target / (duration / 16));
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current.toLocaleString();
          if (current >= target) clearInterval(timer);
        }, 16);
        observer.unobserve(el);
      });
    }, { threshold: 0.4 });

    counterEls.forEach((el) => observer.observe(el));
  }

  /* ─────────────────────────────────────────
     8. Newsletter form handling (form behaviour requirement)
  ───────────────────────────────────────── */
  const newsletterForm    = document.getElementById("newsletter-form");
  const newsletterSuccess = document.getElementById("newsletter-success");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const errorEl    = document.getElementById("newsletter-error");

      // Clear previous state
      errorEl.textContent = "";
      emailInput.classList.remove("invalid");

      // Validate
      if (!emailInput.value.trim() || !emailInput.checkValidity()) {
        emailInput.classList.add("invalid");
        errorEl.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      // Attempt Supabase save (defined in supabase-client.js)
      // Falls back gracefully if Supabase is not configured
      let saved = false;
      if (typeof saveNewsletterEmail === "function") {
        saved = await saveNewsletterEmail(emailInput.value.trim());
      } else {
        // No Supabase — still show success for demonstration
        saved = true;
        console.log("Newsletter signup (no Supabase):", emailInput.value.trim());
      }

      if (saved) {
        newsletterForm.hidden = true;
        newsletterSuccess.hidden = false;
      } else {
        errorEl.textContent = "Could not subscribe right now. Please try again.";
      }
    });
  }

  /* ─────────────────────────────────────────
     9. Contact form handling (form behaviour requirement)
  ───────────────────────────────────────── */
  const contactForm        = document.getElementById("contact-form");
  const contactSuccess     = document.getElementById("contact-success");
  const contactErrorGeneral = document.getElementById("contact-error-general");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Reset state
      contactSuccess.hidden = true;
      contactErrorGeneral.hidden = true;
      let valid = true;

      // Validation helper
      function validate(inputId, errorId, msg) {
        const input = document.getElementById(inputId);
        const err   = document.getElementById(errorId);
        if (!input || !err) return;
        input.classList.remove("invalid");
        err.textContent = "";
        if (!input.value.trim() || (input.type === "email" && !input.checkValidity())) {
          input.classList.add("invalid");
          err.textContent = msg;
          if (valid) { input.focus(); valid = false; }
        }
      }

      validate("contact-name",    "name-error",    "Please enter your name.");
      validate("contact-email",   "email-error",   "Please enter a valid email.");
      validate("contact-message", "message-error", "Please enter a message.");

      if (!valid) return;

      // Collect data
      const payload = {
        name:    document.getElementById("contact-name").value.trim(),
        email:   document.getElementById("contact-email").value.trim(),
        subject: document.getElementById("contact-subject").value,
        message: document.getElementById("contact-message").value.trim(),
      };

      // Attempt Supabase save
      let saved = false;
      if (typeof saveContactMessage === "function") {
        saved = await saveContactMessage(payload);
      } else {
        saved = true;
        console.log("Contact form submission (no Supabase):", payload);
      }

      if (saved) {
        contactForm.reset();
        contactSuccess.hidden = false;
        contactSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        contactErrorGeneral.hidden = false;
      }
    });

    // Live validation feedback on blur
    ["contact-name", "contact-email", "contact-message"].forEach((id) => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener("blur", () => {
          const errorId = id.replace("contact-", "") + "-error";
          const err = document.getElementById(errorId);
          if (!err) return;
          if (!input.value.trim()) {
            input.classList.add("invalid");
          } else {
            input.classList.remove("invalid");
            err.textContent = "";
          }
        });
      }
    });
  }

  /* ─────────────────────────────────────────
     10. Back to top button
  ───────────────────────────────────────── */
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      backToTopBtn.classList.toggle("visible", window.scrollY > 400);
    }, { passive: true });
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ─────────────────────────────────────────
     11. Footer year
  ───────────────────────────────────────── */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ─────────────────────────────────────────
     12. Keyboard-accessible header on scroll
  ───────────────────────────────────────── */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });
  }

});
