// Small progressive enhancements. Everything works without this file.
document.documentElement.classList.remove("no-js");

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("is-open")) {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
}

// Copy email
const copyBtn = document.querySelector("[data-copy]");
const status = document.querySelector(".copy-status");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const value = copyBtn.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(value);
      if (status) status.textContent = "Email copied to clipboard.";
    } catch {
      if (status) status.textContent = "Couldn't copy. Select the address instead.";
    }
    setTimeout(() => { if (status) status.textContent = ""; }, 3000);
  });
}

// Reveal on scroll (skipped when the user prefers reduced motion)
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");
if (!reduce && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -60px 0px" });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
