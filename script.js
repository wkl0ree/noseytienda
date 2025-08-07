// Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtnIcon.className = navLinks.classList.contains("open")
    ? "ri-close-line"
    : "ri-menu-3-line";
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.className = "ri-menu-3-line";
});

// ScrollReveal Options
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

// Helper: Reveal multiple selectors with optional delays and origins
const reveal = (selectors, options = {}) => {
  selectors.forEach((selector) => {
    ScrollReveal().reveal(selector, { ...scrollRevealOption, ...options });
  });
};

// Header section
reveal([".header__image img"], { duration: 1000 });
reveal([".header__content h1"], { delay: 500 });
reveal([".header__content .section__description"], { delay: 1000 });
reveal([".header__btn"], { delay: 1500 });
reveal([".header__content .socials"], { delay: 2000 });

// Header repeated elements (h4, h2, p)
reveal([".header__content h4"]);
reveal([".header__content h2"], { delay: 1000 });
reveal([".header__content p"], { delay: 1500 });

// Popular & Discover sections
reveal([".popular__card", ".intro__card", ".product__card"], { interval: 500 });

reveal([".discover__card img"], { origin: "left" });
reveal([".discover__card:nth-child(2) img"], { origin: "right" });
reveal([".discover__card__content h4"], { delay: 500 });
reveal([".discover__card__content .section__description"], { delay: 1000 });
reveal([".discover__card__content h3"], { delay: 1500 });
reveal([".discover__card__btn"], { delay: 2000 });

// Banner section
reveal([".banner__content .section__header"]);
reveal([".banner__content .section__description"], { delay: 500 });
reveal([".banner__card"], { delay: 1000, interval: 500 });

// Subscribe section
reveal([".subscribe__content .section__header"]);
reveal([".subscribe__content .section__description"], { delay: 500 });
reveal([".subscribe__content form"], { delay: 1000 });

// About section
reveal([
  ".about__row:nth-child(3) .about__image img",
  ".about__row:nth-child(5) .about__image img"
], { origin: "left" });

reveal([".about__row:nth-child(4) .about__image img"], { origin: "right" });
reveal([".about__content span"], { delay: 500 });
reveal([".about__content h4"], { delay: 1000 });
reveal([".about__content p"], { delay: 1500 });

// Service section
ScrollReveal().reveal(".service__card", {
  duration: 1000,
  interval: 500,
});

// Swiper
const swiper = new Swiper(".swiper", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
});

// Instagram
ScrollReveal().reveal(".instagram__grid img", {
  duration: 1000,
  interval: 500,
});
