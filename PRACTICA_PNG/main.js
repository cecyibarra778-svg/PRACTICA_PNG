const galleries = document.querySelectorAll(".product-gallery");

galleries.forEach((gallery) => {
  const mainImage = gallery.querySelector(".product-gallery__main-image");
  const thumbnailButtons = Array.from(
    gallery.querySelectorAll(".product-gallery__thumbnails button")
  );
  const previousButton = gallery.querySelector(".gallery-control--previous");
  const nextButton = gallery.querySelector(".gallery-control--next");

  if (!mainImage || thumbnailButtons.length === 0) {
    return;
  }

  let activeIndex = thumbnailButtons.findIndex(
    (button) => button.getAttribute("aria-pressed") === "true"
  );

  if (activeIndex < 0) {
    activeIndex = 0;
  }

  const showImage = (index) => {
    activeIndex = (index + thumbnailButtons.length) % thumbnailButtons.length;
    const activeButton = thumbnailButtons[activeIndex];
    const thumbnail = activeButton.querySelector("img");

    if (!thumbnail) {
      return;
    }

    mainImage.src = thumbnail.src;
    mainImage.alt = activeButton.dataset.imageAlt || thumbnail.alt;

    thumbnailButtons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === activeIndex));
    });
  };

  thumbnailButtons.forEach((button, index) => {
    button.addEventListener("click", () => showImage(index));
  });

  previousButton?.addEventListener("click", () => {
    showImage(activeIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    showImage(activeIndex + 1);
  });
});

const reducedMotionPreference = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if (!reducedMotionPreference.matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js");

  const revealElements = document.querySelectorAll(
    ".collection-card, .product-gallery, .product-information, .site-footer"
  );

  revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}
